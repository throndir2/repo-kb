# Working on repo-kb

Use `kb_search` for this worktree before broad searches. Read the matching sections with `kb_read_section`.

- [README](README.md): setup, CLI (`bin/repo-kb.js`), MCP (`src/mcp.js`), indexing and retrieval evaluation.
- [Local checks and task record](docs/README.md): Node.js 20 or later, `test/kb.test.js` and `scripts/check-task.js`.

## One task, one record

1. Before edits, create a local [task record](docs/README.md#task-record) outside the checkout. Resume from that file, not chat.
2. Set `goal`, `inputs`, `output`, `constraints` and `done_when`. Give each criterion a check and an expected result. Set the risk and budget. Run the `plan` check. Do not edit until it passes.
3. Use one work loop by default. For bugs, reproduce the failure first. Make the smallest change. Repeat the same check and confirm it passes. Run the relevant local checks. Never loosen criteria, skip failures or weaken tests to get a pass.
4. After each attempt, append progress, decisions, dead ends, commands, results and retry counts. Update the risk and next step. Compare each observed result with its expected result. Attach proof to each criterion.
5. Stop at success, the same failure twice, three attempts or the budget limit, whichever comes first. Respect stricter limits. For success, verify the proof and run the `done` check. Otherwise, hand off the gaps, evidence, risks and next step. Do not report success.

## Dependencies and safety

Split work only when real dependencies justify it. Give each worker isolated context, separate files or a worktree, and only its inputs and criteria. Start dependent work only after its prerequisites pass. Return a record with scope, changes, checks, proof, gaps, risk and next step. Join all required evidence before completion. Keep valid results fixed. Retry only affected work within the original budget.

Get independent local review for higher-risk changes, such as changes to index storage or repository separation. Record the review result. Obtain approval before irreversible actions. Check the actual state before repeating any action with side effects. Inspect workflow triggers before publishing. Do not start remote CI or change permissions.

Update the relevant documentation and [docs index](docs/README.md) with code changes. Keep the code references and verification date current.
