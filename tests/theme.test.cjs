/* eslint-disable @typescript-eslint/no-require-imports */
const { test } = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");
const ts = require("typescript");

// Exercise the actual theme module without a DOM dependency.
const source = fs.readFileSync(path.join(__dirname, "../lib/theme.ts"), "utf8");
const compiled = ts.transpileModule(source, {
  compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2020 },
}).outputText;

function setup(initial, blocked = false) {
  const values = new Map(initial ? [["portfolio-theme", initial]] : []);
  const window = new EventTarget();
  const document = { documentElement: { dataset: {} } };
  const storage = {
    getItem: key => values.get(key) ?? null,
    setItem: (key, value) => values.set(key, value),
    removeItem: key => values.delete(key),
  };
  const context = vm.createContext({ exports: {}, window, document, Event });
  Object.defineProperty(context, "localStorage", { get() {
    if (blocked) throw new Error("Storage unavailable");
    return storage;
  } });
  vm.runInContext(compiled, context);
  const theme = context.exports;
  const initialize = () => vm.runInContext(theme.themeInitScript, context);
  const storageEvent = (key, newValue) => {
    const event = new Event("storage");
    Object.assign(event, { key, newValue });
    window.dispatchEvent(event);
  };
  return { theme, initialize, storage, storageEvent, document };
}

test("System is the default; stored preferences restore before rendering", () => {
  for (const [stored, expected] of [[null, "system"], ["invalid", "system"], ["light", "light"], ["dark", "dark"]]) {
    const { theme, initialize } = setup(stored);
    initialize();
    assert.equal(theme.getTheme(), expected);
    assert.equal(theme.getServerTheme(), "system");
  }
});

test("Manual preferences persist and System clears the override", () => {
  const { theme, storage, document } = setup();
  let changes = 0;
  const unsubscribe = theme.subscribeTheme(() => changes++);
  for (const value of ["dark", "light"]) {
    theme.setTheme(value);
    assert.equal(storage.getItem("portfolio-theme"), value);
    assert.equal(theme.getTheme(), value);
  }
  theme.setTheme("system");
  assert.equal(storage.getItem("portfolio-theme"), null);
  assert.equal(document.documentElement.dataset.theme, undefined);
  assert.equal(changes, 3);
  unsubscribe();
  theme.setTheme("dark");
  assert.equal(changes, 3);
});

test("Storage events synchronize other tabs and ignore unrelated keys", () => {
  const { theme, storageEvent } = setup();
  const unsubscribe = theme.subscribeTheme(() => {});
  storageEvent("unrelated", "dark");
  assert.equal(theme.getTheme(), "system");
  storageEvent("portfolio-theme", "dark");
  assert.equal(theme.getTheme(), "dark");
  storageEvent("portfolio-theme", "invalid");
  assert.equal(theme.getTheme(), "system");
  storageEvent("portfolio-theme", "light");
  assert.equal(theme.getTheme(), "light");
  storageEvent(null, null);
  assert.equal(theme.getTheme(), "system");
  unsubscribe();
});

test("Blocked storage does not prevent theme switching", () => {
  const { theme, initialize } = setup(null, true);
  assert.doesNotThrow(initialize);
  theme.setTheme("dark");
  assert.equal(theme.getTheme(), "dark");
  theme.setTheme("system");
  assert.equal(theme.getTheme(), "system");
});
