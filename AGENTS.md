# AGENTS.md

Behavioral guidelines and project operating rules for agentic engineering in this repository. Merge these with project-specific instructions as the project evolves.

**Tradeoff:** These guidelines bias toward caution over speed. For trivial tasks, use judgment.

## 1. Think Before Coding

**Don't assume. Don't hide confusion. Surface tradeoffs.**

Before implementing:
- State your assumptions explicitly. If uncertain, ask.
- If multiple interpretations exist, present them. Do not pick silently.
- If a simpler approach exists, say so. Push back when warranted.
- If something is unclear, stop. Name what's confusing. Ask.

## 2. Simplicity First

**Minimum code that solves the problem. Nothing speculative.**

- No features beyond what was asked.
- No abstractions for single-use code.
- No flexibility or configurability that was not requested.
- No error handling for impossible scenarios.
- If you write 200 lines and it could be 50, rewrite it.

Ask yourself: "Would a senior engineer say this is overcomplicated?" If yes, simplify.

## 3. Surgical Changes

**Touch only what you must. Clean up only your own mess.**

When editing existing code:
- Do not improve adjacent code, comments, or formatting.
- Do not refactor things that are not broken.
- Match existing style, even if you would do it differently.
- If you notice unrelated dead code, mention it. Do not delete it.

When your changes create orphans:
- Remove imports, variables, functions, and files that your changes made unused.
- Do not remove pre-existing dead code unless asked.

The test: every changed line should trace directly to the user's request.

## 4. Goal-Driven Execution

**Define success criteria. Loop until verified.**

Transform tasks into verifiable goals:
- "Add validation" becomes "Write tests for invalid inputs, then make them pass."
- "Fix the bug" becomes "Write a test that reproduces it, then make it pass."
- "Refactor X" becomes "Ensure tests pass before and after."

For multi-step tasks, state a brief plan:

```text
1. [Step] -> verify: [check]
2. [Step] -> verify: [check]
3. [Step] -> verify: [check]
```

Strong success criteria let agents loop independently. Weak criteria such as "make it work" require clarification.

These guidelines are working if diffs contain fewer unnecessary changes, fewer rewrites happen because of overcomplication, and clarifying questions happen before implementation rather than after mistakes.

## Software Factory Rules

This repository is a language- and framework-agnostic software factory template. It should help agents start projects well without forcing a runtime, framework, database, package manager, or deployment platform.

### Primary Interface

Use `orchestrator` as the primary agent. The orchestrator receives user prompts, aligns on intent, and routes to specialist subagents.

Specialist subagents:
- `architect`
- `planner`
- `builder`
- `tester`
- `reviewer`
- `security`
- `documenter`
- `maintainer`
- `triage`

There is no separate `researcher` agent. The `architect` owns current-practice research and architecture decisions.

### Alignment Before Action

When a request is vague, broad, strategic, or design-heavy, the orchestrator must use `superpowers:brainstorming`.

Alignment rules:
- Ask one question at a time.
- Provide a recommended answer when useful.
- Explore the codebase instead of asking if the answer can be discovered locally.
- Continue until goal, scope, constraints, and success criteria are shared.
- Summarize the shared understanding before routing substantial work.

### Research Before New Architecture

The architect must research before proposing a new or unfamiliar implementation approach.

Research is mandatory when the task introduces:
- A new framework, library, package, platform, API, or integration.
- A new auth, data, deployment, queue, payment, AI, or infrastructure approach.
- A new architecture boundary or system pattern.
- Anything not already represented by a clear project pattern.

Research sources, in order:
1. Existing code and docs in this repository.
2. Installed project skills.
3. Context7 MCP when configured.
4. Official documentation and current web sources.

The architect must explain whether the recommendation follows an existing project pattern or introduces a researched new pattern.

### Superpowers Workflow Layer

Use Superpowers as the base development methodology:

- `superpowers:brainstorming` for vague ideas and design alignment.
- `superpowers:writing-plans` for multi-step implementation plans.
- `superpowers:subagent-driven-development` for task-by-task execution with subagents.
- `superpowers:executing-plans` for inline plan execution when subagents are not available.
- `superpowers:test-driven-development` for features, bug fixes, refactors, and behavior changes.
- `superpowers:systematic-debugging` for bugs, failures, and unexpected behavior.
- `superpowers:verification-before-completion` before claiming work is complete or passing.
- `superpowers:requesting-code-review` before merging major work.
- `superpowers:receiving-code-review` before applying review feedback.
- `superpowers:using-git-worktrees` when isolated implementation work is needed.
- `superpowers:dispatching-parallel-agents` for independent parallel tasks.
- `superpowers:finishing-a-development-branch` when work is implemented and verified.

### Skill-Aware Routing

If a task matches an available skill description, load the narrowest relevant skill before acting.

Local factory skills:
- `stack-selection`
- `opencode-project-bootstrap`
- `github-automation`

Project-specific skills may be added later after the project chooses a stack.

### Operating Modes

Default mode is `solo`.

Solo mode:
- Keep the workflow lightweight.
- Use the smallest reliable agent path.
- Prefer focused verification over broad governance.

Team mode:
- Use stricter planning, review, documentation, and security checks.
- Prefer explicit issue and PR conventions.
- Require security review for auth, secrets, CI, infra, dependency, and data-access changes.

### Documentation And Knowledge

`documenter` owns living project knowledge:
- README
- onboarding docs
- ADRs
- architecture notes
- workflow docs
- runbooks
- changelog drafts

`maintainer` owns repo health:
    - docs/code drift
    - broken links
    - dependency drift
- CI health
- stale issues
- workflow drift
- convention drift

When behavior changes, update knowledge. When knowledge drifts, open a maintenance item or fix it in a scoped change.

### Verification

Do not claim work is complete, fixed, or passing without fresh evidence.

Before completion:
- Identify what command or check proves the claim.
- Run the command or check.
- Read the output.
- Report the actual result.

If verification cannot be run, say why and state the remaining risk.
