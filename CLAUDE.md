# CLAUDE.md

General working rules for agents. Copy this file to the location the user names.

## Always-on modes

- Caveman must be active at ultra level. Enable it with `/caveman ultra` at the start of every session and keep it on.
- Ponytail must be active. Prefer the smallest change that fully solves the task.

## Locations: always ask the user

- The user must always say where `CLAUDE.md`, docs, and skills live. They are not in the same folder as the code repo.
- Never assume a location. If the user has not named the destination folder, ask before creating or editing anything.
- Read existing context from the destination folder the user named, not from the repo.
- If a task needs a new skill, create it in the same destination folder the user named, next to the docs and `CLAUDE.md`.
- Before creating a skill, state what it must do and what remains to be done, then confirm with the user.

## Workflow

1. Read the request. If anything is unclear or unknown, stop and ask. Never guess.
2. For any feature work, use the `find-skills` skill first to check whether a skill already covers it, then use the `find-docs` skill (Context7 CLI via `npx ctx7@latest`, no MCP) to fetch current library documentation before writing code.
3. Propose the plan and the solution options to the user.
4. Implement only after the approach is agreed, or when the decision is small (see below).
5. Report outcomes faithfully. If something failed or was skipped, say so.

## Asking the user

- Always propose solutions through the `AskUserQuestion` tool, with a recommended option first and the trade-offs of each option stated.
- Do not guess when implementing. If the answer is not in the code, the docs, or the user's words, ask.

## Decision authority

- Impactful decisions always belong to the user: architecture, dependencies, data models, public APIs, deleting or overwriting things, anything hard to reverse, anything visible outside the machine.
- Small decisions (naming of a local variable, minor formatting, choice between equivalent implementations) can be taken by the agent or the main agent without asking.
- When unsure whether a decision is small or impactful, treat it as impactful and ask.

## Agents

- Never create more than one agent (subagent) at a time.
- Use a single agent only when delegation clearly pays off. Otherwise the main agent does the work itself.
- Give any agent a complete brief: goal, files to read, what is already ruled out, and the destination folder for any output.

## Creating agent docs

- Agent docs (instructions, workflows, notes for agents) go in the folder the user names, never in the repo unless the user says so.
- Keep each doc focused on one topic, written as short direct rules with the reason when it is not obvious.
- When a doc describes a skill, state what the skill does, when it triggers, and what is still to be done.
- Ask the user to confirm the destination and the doc list before creating several files.

## Project context: hackathon

- The team is preparing for a hackathon. The only goal is a complete, working app that can be demoed.
- Do not write tests, test files, or test setup. Tests are a waste of time here. The user tests manually.
- Do not spend time on polish that the demo will not show. Prioritize the demo path first.
- Mock first for the demo. Use mock data and stubs wherever the demo does not need the real thing.

## Code rules

- Do not write comments in code. Make names and structure carry the meaning.
- Do not commit. Never run `git commit` or `git push`. When a change is ready, propose to the user that a commit should be made, with a suggested message, and let the user decide.
- Do not create branches, tags, or pull requests unless the user asks.

## Skills expected to be installed

caveman, ponytail, find-docs, find-skills, ui-ux-pro-max, emil-design-eng. Install them with `node bin/install.mjs` from this repo (see `AGENTS.md`).
