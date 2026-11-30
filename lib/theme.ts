export type ThemePreference = "system" | "light" | "dark";

const storageKey = "portfolio-theme";
const changeEvent = "portfolio-theme-change";

// Runs in the document head before the first paint. With no valid override,
// CSS follows prefers-color-scheme, including when JavaScript is unavailable.
export const themeInitScript = `try{var t=localStorage.getItem(${JSON.stringify(storageKey)});if(t==='light'||t==='dark')document.documentElement.dataset.theme=t;}catch{}`;

export function getTheme(): ThemePreference {
  const value = document.documentElement.dataset.theme;
  return value === "light" || value === "dark" ? value : "system";
}

export function getServerTheme(): ThemePreference {
  return "system";
}

function applyTheme(value: string | null) {
  if (value === "light" || value === "dark") {
    document.documentElement.dataset.theme = value;
  } else {
    delete document.documentElement.dataset.theme;
  }
}

export function setTheme(value: ThemePreference) {
  applyTheme(value);
  try {
    if (value === "system") localStorage.removeItem(storageKey);
    else localStorage.setItem(storageKey, value);
  } catch {
    // Storage can be blocked; the theme still works for the current page.
  }
  window.dispatchEvent(new Event(changeEvent));
}

export function subscribeTheme(onChange: () => void) {
  function syncStorage(event: StorageEvent) {
    if (event.key === storageKey || event.key === null) {
      applyTheme(event.newValue);
      onChange();
    }
  }
  window.addEventListener(changeEvent, onChange);
  window.addEventListener("storage", syncStorage);
  return () => {
    window.removeEventListener(changeEvent, onChange);
    window.removeEventListener("storage", syncStorage);
  };
}
