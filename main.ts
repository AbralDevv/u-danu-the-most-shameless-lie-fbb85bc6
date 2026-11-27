import { mkdirSync, writeFileSync } from "node:fs";

const OUTPUT_DIR: string = "/output";
const OUTPUT_FILE: string = "/output/entry.txt";
const ENTRY: string = "Your passwords were always public.";

mkdirSync(OUTPUT_DIR, { recursive: true });
writeFileSync(OUTPUT_FILE, `${ENTRY}\n`, "utf8");
