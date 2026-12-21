// Kitchen perfumery recipe entry: deliver the recipe text to /output
// and stop immediately; nothing here should keep running.
import * as fs from "node:fs";
import * as path from "node:path";
import { fileURLToPath } from "node:url";

const source = path.join(path.dirname(fileURLToPath(import.meta.url)), "entry.txt");
fs.mkdirSync("/output", { recursive: true });
fs.copyFileSync(source, "/output/entry.txt");
