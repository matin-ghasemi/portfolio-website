import generated from "./generated.json";
import type { Content } from "./models";

// The generator validates and normalizes JSON and Markdown before Next.js runs.
export const content = generated as Content;
