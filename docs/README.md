# repo-kb documentation

- [Setup and commands](../README.md#start-it-no-install-step), [repository separation](../README.md#how-per-repo-separation-works) and [retrieval evaluation](../README.md#evaluate-retrieval-quality).
- [Agent workflow](../AGENTS.md), [task record](#task-record) and [local checks](#local-checks).

## Task record

**Code:** [scripts/check-task.js](../scripts/check-task.js)

**Last verified:** 2026-12-14

Keep one JSON file per task in a local session folder outside the checkout. Do not include secrets. Replace the example with the actual plan. Set a smaller budget if necessary.

```json
{
  "goal": "Keep heading searches accurate.",
  "inputs": "The Markdown fixture in test/kb.test.js",
  "output": "A correction to the heading parser",
  "constraints": "Keep line numbers unchanged. Limit work to three attempts.",
  "done_when": [
    {
      "check": "node --test --test-name-pattern=\"chunks by heading\" test/kb.test.js",
      "expected": "The parser ignores headings in code fences and reports A1 on line 3."
    }
  ],
  "progress": ["Plan recorded. No retries."],
  "risk": "Incorrect line numbers could open the wrong section.",
  "next": "Run the check before changing the parser."
}
```

Run these commands from the repository root. Replace `<file>` with the path to the task record.

1. Before edits, run `node scripts/check-task.js plan "<file>"`.
2. Keep the original checks and expectations. Append entries to `progress` as specified in [AGENTS.md](../AGENTS.md).
3. Add `observed`, `proof` and `passed` to each `done_when` item. Use the actual result and a command with output or a local evidence path. Set `passed` to `true` only if the result meets the expectation.
4. Run `node scripts/check-task.js done "<file>"`. A nonzero exit code blocks completion. The checker validates the record, not the truth of the evidence.

## Local checks

**Code:** [test/kb.test.js](../test/kb.test.js)

**Last verified:** 2026-12-14

Run `node --test test/kb.test.js` for Markdown parsing, path matching, indexing and section retrieval. The tests use local fixtures without embeddings. For checker changes, confirm that `plan` rejects a missing goal and `done` rejects one missing proof. Confirm that both modes accept a complete passing record.
