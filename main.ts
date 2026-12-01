import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

// One line, 1-159 chars, no trailing newline: the gate requires a single
// UTF-8 line that is not only whitespace.
const LINE =
  "Venus aligns with your on-call rota: someone you have never met will page you at 3 a.m. about a service you did not know existed.";

const out = process.env.ENTRY_OUTPUT ?? "/output/entry.txt";
mkdirSync(dirname(out), { recursive: true });
writeFileSync(out, LINE, "utf8");
