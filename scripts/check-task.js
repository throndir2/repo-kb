import { readFileSync } from "node:fs";

const [mode, file] = process.argv.slice(2);
if (!["plan", "done"].includes(mode) || !file) {
  console.error("Usage: node scripts/check-task.js <plan|done> <task.json>");
  process.exit(1);
}

const task = JSON.parse(readFileSync(file, "utf8"));
const text = (value) => typeof value === "string" && value.trim().length > 0;

function requireField(valid, name) {
  if (!valid) {
    console.error(`Missing or invalid: ${name}`);
    process.exitCode = 1;
  }
}

for (const key of ["goal", "inputs", "output", "constraints", "risk", "next"]) {
  requireField(text(task?.[key]), key);
}
requireField(Array.isArray(task?.progress) && task.progress.length > 0 && task.progress.every(text), "progress");

const criteria = task?.done_when;
requireField(Array.isArray(criteria) && criteria.length > 0, "done_when");
if (Array.isArray(criteria)) {
  criteria.forEach((item, index) => {
    const name = `done_when[${index}]`;
    requireField(text(item?.expected), `${name}.expected`);
    requireField(text(item?.check), `${name}.check`);
    if (mode === "done") {
      requireField(text(item?.observed), `${name}.observed`);
      requireField(text(item?.proof), `${name}.proof`);
      requireField(item?.passed === true, `${name}.passed (must be true)`);
    }
  });
}
