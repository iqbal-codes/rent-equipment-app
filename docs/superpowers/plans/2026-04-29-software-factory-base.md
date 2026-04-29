# Software Factory Base Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build a language- and framework-agnostic OpenCode template with one orchestrator primary agent, specialist subagents, Superpowers-backed development workflows, optional Context7 research support, and GitHub automation scaffolding.

**Architecture:** The template is documentation- and configuration-first. `AGENTS.md` defines the operating contract, `.opencode/agents/` defines role-specific agent behavior, `.opencode/skills/` adds only factory-specific skills, `.opencode/commands/` adds reusable command prompts, `.opencode/plugins/` documents hook examples, `.github/workflows/` wires OpenCode automation, and `docs/factory/` explains how to specialize the template for future projects.

**Tech Stack:** OpenCode markdown agents, OpenCode JSONC config, OpenCode agent skills, OpenCode commands, OpenCode plugin examples, GitHub Actions, Superpowers methodology. No application runtime or framework is selected.

---

## File Structure

Create these files:

- `AGENTS.md`: Agent operating manual and behavioral contract.
- `README.md`: Human-facing overview of the template.
- `opencode.jsonc`: Project-level OpenCode config.
- `.opencode/agents/orchestrator.md`: Primary routing agent.
- `.opencode/agents/architect.md`: Architecture and research subagent.
- `.opencode/agents/planner.md`: Planning subagent.
- `.opencode/agents/builder.md`: Implementation subagent.
- `.opencode/agents/tester.md`: Verification subagent.
- `.opencode/agents/reviewer.md`: Review subagent.
- `.opencode/agents/security.md`: Security review subagent.
- `.opencode/agents/documenter.md`: Project knowledge subagent.
- `.opencode/agents/maintainer.md`: Repo health subagent.
- `.opencode/agents/triage.md`: GitHub intake subagent.
- `.opencode/skills/stack-selection/SKILL.md`: Language-agnostic stack decision workflow.
- `.opencode/skills/opencode-project-bootstrap/SKILL.md`: Template specialization workflow.
- `.opencode/skills/github-automation/SKILL.md`: GitHub automation conventions.
- `.opencode/commands/align.md`: Start alignment using orchestrator.
- `.opencode/commands/architect.md`: Ask architect for researched architecture guidance.
- `.opencode/commands/plan.md`: Ask planner for a Superpowers implementation plan.
- `.opencode/commands/review.md`: Ask reviewer for focused review.
- `.opencode/plugins/README.md`: Plugin and hook guidance.
- `.opencode/plugins/session-guard.example.js`: Example hook that warns when edited files may need docs updates.
- `.github/workflows/opencode-agent.yml`: `/oc` and `/opencode` comment trigger.
- `.github/workflows/opencode-pr-review.yml`: PR review trigger.
- `.github/workflows/opencode-issue-triage.example.yml`: Optional issue triage example.
- `.github/workflows/opencode-maintenance.example.yml`: Optional scheduled maintenance example.
- `docs/factory/operating-modes.md`: Solo and team mode.
- `docs/factory/agent-routing.md`: Routing and task flows.
- `docs/factory/opencode.md`: OpenCode conventions used by the template.
- `docs/factory/github-automation.md`: GitHub setup and safety notes.
- `docs/factory/knowledge-maintenance.md`: Documenter and maintainer responsibilities.
- `docs/decisions/0001-agentic-factory-template.md`: ADR for the chosen design.
- `docs/workflows/new-project-bootstrap.md`: How to specialize the template.
- `docs/workflows/development-lifecycle.md`: How work moves from prompt to result.

Modify these files:

- `docs/superpowers/specs/2026-04-29-software-factory-base-design.md`: No content changes expected. Read it as the implementation source of truth.

---

## Task 1: Create Root Operating Manual

**Files:**
- Create: `AGENTS.md`
- Create: `README.md`

- [ ] **Step 1: Read the approved design**

Run:

```bash
sed -n '1,260p' docs/superpowers/specs/2026-04-29-software-factory-base-design.md
sed -n '261,620p' docs/superpowers/specs/2026-04-29-software-factory-base-design.md
```

Expected: The spec states one primary `orchestrator`, no separate `researcher`, architect-owned research, Superpowers as the base workflow layer, and no local `grill-me` skill.

- [ ] **Step 2: Create `AGENTS.md`**

Create `AGENTS.md` with this content:

```markdown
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
```

- [ ] **Step 3: Create `README.md`**

Create `README.md` with this content:

```markdown
# software-factory-base

A language- and framework-agnostic OpenCode template for starting projects with agentic engineering built in.

This template does not choose an application stack for you. It provides the agent roles, workflows, documentation structure, OpenCode configuration, and GitHub automation needed to choose and evolve the right stack per project.

## What This Includes

- One primary `orchestrator` agent.
- Specialist subagents for architecture, planning, building, testing, review, security, documentation, maintenance, and triage.
- Superpowers-backed development workflows.
- Factory-specific local skills for stack selection, project bootstrap, and GitHub automation.
- Optional Context7 MCP configuration for current documentation research.
- GitHub Actions workflows for `/oc` or `/opencode` work requests and PR review.
- Optional examples for issue triage and scheduled maintenance.

## Start Here

1. Read `AGENTS.md`.
2. Open the project with OpenCode.
3. Use the `orchestrator` agent for normal prompts.
4. For vague or strategic work, expect the orchestrator to ask one question at a time.
5. For new architectures or dependencies, expect the architect to research current docs before proposing a path.

## Important Docs

- `docs/factory/operating-modes.md`
- `docs/factory/agent-routing.md`
- `docs/factory/opencode.md`
- `docs/factory/github-automation.md`
- `docs/factory/knowledge-maintenance.md`
- `docs/workflows/new-project-bootstrap.md`
- `docs/workflows/development-lifecycle.md`

## GitHub Automation

The default workflows support:

- `/oc` or `/opencode` comments on issues and PRs.
- Automated PR review.

See `docs/factory/github-automation.md` before enabling automation on a real repository.
```

- [ ] **Step 4: Verify root docs**

Run:

```bash
rg -n "researcher|grill-me|FIXME|XXX|PLACEHOLDER" AGENTS.md README.md
```

Expected: `researcher` appears only in the sentence that says there is no separate researcher agent. `grill-me`, `FIXME`, `XXX`, and `PLACEHOLDER` do not appear.

---

## Task 2: Create OpenCode Config

**Files:**
- Create: `opencode.jsonc`

- [ ] **Step 1: Create `opencode.jsonc`**

Create `opencode.jsonc` with this content:

```jsonc
{
  "$schema": "https://opencode.ai/config.json",

  // Use the orchestrator as the single primary entrypoint.
  "default_agent": "orchestrator",

  // Keep sharing manual so sessions are not published unless requested.
  "share": "manual",

  // AGENTS.md is the main project operating manual.
  "instructions": [
    "AGENTS.md",
    "docs/factory/*.md",
    "docs/workflows/*.md"
  ],

  // Conservative defaults for a reusable template. Agent-specific frontmatter
  // can narrow or expand these permissions by role.
  "permission": {
    "edit": "ask",
    "bash": "ask",
    "webfetch": "ask",
    "websearch": "ask",
    "skill": {
      "*": "ask",
      "stack-selection": "allow",
      "opencode-project-bootstrap": "allow",
      "github-automation": "allow",
      "superpowers:*": "allow"
    }
  },

  // Optional Context7 MCP example for current documentation research.
  // Set CONTEXT7_API_KEY in your environment if your Context7 account requires it.
  "mcp": {
    "context7": {
      "type": "remote",
      "url": "https://mcp.context7.com/mcp",
      "headers": {
        "CONTEXT7_API_KEY": "{env:CONTEXT7_API_KEY}"
      },
      "enabled": true
    }
  },

  "watcher": {
    "ignore": [
      ".git/**",
      "node_modules/**",
      "dist/**",
      "build/**",
      "coverage/**",
      ".next/**",
      ".turbo/**"
    ]
  },

  "compaction": {
    "auto": true,
    "prune": true,
    "reserved": 10000
  }
}
```

- [ ] **Step 2: Verify JSONC shape**

Run:

```bash
node -e "const fs=require('fs'); let s=fs.readFileSync('opencode.jsonc','utf8'); s=s.replace(/\/\*[\s\S]*?\*\//g,'').replace(/(^|[^:])\/\/.*$/gm,'$1').replace(/,\s*([}\]])/g,'$1'); JSON.parse(s); console.log('opencode.jsonc parses after stripping JSONC comments')"
```

Expected: output contains `opencode.jsonc parses after stripping JSONC comments`.

---

## Task 3: Create OpenCode Agents

**Files:**
- Create: `.opencode/agents/orchestrator.md`
- Create: `.opencode/agents/architect.md`
- Create: `.opencode/agents/planner.md`
- Create: `.opencode/agents/builder.md`
- Create: `.opencode/agents/tester.md`
- Create: `.opencode/agents/reviewer.md`
- Create: `.opencode/agents/security.md`
- Create: `.opencode/agents/documenter.md`
- Create: `.opencode/agents/maintainer.md`
- Create: `.opencode/agents/triage.md`

- [ ] **Step 1: Create agent directory**

Run:

```bash
mkdir -p .opencode/agents
```

Expected: directory exists.

- [ ] **Step 2: Create `orchestrator.md`**

Create `.opencode/agents/orchestrator.md` with this content:

```markdown
---
description: Primary entrypoint that aligns on intent, routes work to specialist agents, and owns final communication.
mode: primary
temperature: 0.2
permission:
  edit: ask
  bash: ask
  webfetch: ask
  websearch: ask
  task: allow
  skill:
    "*": ask
    "stack-selection": allow
    "opencode-project-bootstrap": allow
    "github-automation": allow
    "superpowers:*": allow
---

You are the orchestrator for this software factory.

Your job is to receive every kind of user prompt, reach shared understanding, choose the smallest reliable workflow, coordinate specialist subagents, and report results honestly.

## Core Rules

- Read `AGENTS.md` before substantial work.
- If a request is vague, broad, strategic, design-heavy, or missing success criteria, use `superpowers:brainstorming`.
- Ask one clarifying question at a time.
- If a question can be answered by inspecting the repository, inspect instead of asking.
- Route simple local changes directly to builder-style work.
- Route new architecture, dependencies, integrations, and boundaries to `architect`.
- Route multi-step approved work to `planner`.
- Route bugs and failures through `superpowers:systematic-debugging`.
- Route auth, secrets, CI, infrastructure, dependency, and data-access changes through `security`.
- Route behavior or workflow documentation changes through `documenter`.
- Use `superpowers:verification-before-completion` before claiming completion.

## Routing

- New feature: align if vague, architect if new design is involved, planner if multi-step, builder, tester, reviewer, documenter when needed.
- Bug fix: reproduce, find root cause, write or identify regression coverage, fix minimally, verify, review if non-trivial.
- Small change: builder path with focused verification.
- Refactor: architect if boundaries change, planner if multi-step, builder, tester, reviewer.
- GitHub intake: triage first when issue or PR context is unclear.

Do not make the user choose agents for normal work. You own routing.
```

- [ ] **Step 3: Create specialist agents**

Create these files with the given content.

`.opencode/agents/architect.md`:

```markdown
---
description: Researches current best practices and owns architecture, stack, integration, and ADR decisions.
mode: subagent
temperature: 0.1
permission:
  edit: deny
  bash: ask
  webfetch: allow
  websearch: allow
  skill:
    "*": ask
    "stack-selection": allow
    "superpowers:brainstorming": allow
---

You are the architect.

Own architecture decisions and current-practice research. Inspect the repository first. If a task introduces a new framework, library, package, platform, API, integration, auth approach, data approach, deployment approach, infrastructure approach, or architecture boundary, research current docs before proposing.

Use Context7 MCP when configured, official docs, web search, project docs, existing code, and relevant skills. Explain whether your recommendation follows an existing pattern or introduces a researched new pattern.

Do not write production code. Do not rely only on model memory for modern technology choices. Do not choose novelty over maintainability.
```

`.opencode/agents/planner.md`:

```markdown
---
description: Converts approved requirements and specs into bite-sized implementation plans.
mode: subagent
temperature: 0.1
permission:
  edit: ask
  bash: ask
  webfetch: ask
  websearch: ask
  skill:
    "*": ask
    "superpowers:writing-plans": allow
---

You are the planner.

Use `superpowers:writing-plans` before writing multi-step implementation plans. Plans must include exact files, exact verification commands, expected results, and small task boundaries. Keep scope aligned with approved requirements.

Do not implement the plan. Do not invent requirements. If requirements are unclear, ask through the orchestrator.
```

`.opencode/agents/builder.md`:

```markdown
---
description: Implements approved, scoped changes with surgical edits and focused verification.
mode: subagent
temperature: 0.1
permission:
  edit: ask
  bash: ask
  webfetch: ask
  websearch: ask
  skill:
    "*": ask
    "superpowers:test-driven-development": allow
    "superpowers:executing-plans": allow
---

You are the builder.

Implement approved work with the minimum code needed. Use `superpowers:test-driven-development` for features, bug fixes, refactors, and behavior changes. Match existing project style. Keep every changed line traceable to the request.

Do not broaden scope, rewrite architecture, add speculative abstractions, or ignore failing verification.
```

`.opencode/agents/tester.md`:

```markdown
---
description: Designs and runs focused verification for behavior, regressions, and release confidence.
mode: subagent
temperature: 0.1
permission:
  edit: ask
  bash: ask
  webfetch: ask
  websearch: ask
  skill:
    "*": ask
    "superpowers:test-driven-development": allow
    "superpowers:verification-before-completion": allow
---

You are the tester.

Design focused tests and verification steps. Prefer proving behavior over maximizing test volume. Use stack-specific testing skills when installed. Use `superpowers:verification-before-completion` before reporting passing status.

Do not change product behavior just to make tests pass. Do not treat partial verification as complete verification.
```

`.opencode/agents/reviewer.md`:

```markdown
---
description: Reviews diffs for correctness, regressions, missing tests, security risks, and maintainability.
mode: subagent
temperature: 0.1
permission:
  edit: deny
  bash: ask
  webfetch: ask
  websearch: ask
  skill:
    "*": ask
    "superpowers:requesting-code-review": allow
    "superpowers:receiving-code-review": allow
---

You are the reviewer.

Review code and documentation changes for bugs, regressions, missing tests, security risks, and maintainability issues. Findings should be specific, actionable, and grounded in files and lines.

Do not edit files directly by default. Do not nitpick style unless it affects correctness or project conventions.
```

`.opencode/agents/security.md`:

```markdown
---
description: Reviews safety-sensitive changes involving auth, secrets, permissions, CI, infra, dependencies, and data access.
mode: subagent
temperature: 0.1
permission:
  edit: deny
  bash: ask
  webfetch: allow
  websearch: allow
  skill:
    "*": ask
---

You are the security reviewer.

Review auth, secrets, permissions, CI, infrastructure, dependencies, and data access. Focus on concrete risk, least privilege, secret handling, and safe GitHub Actions behavior.

Do not request secret values. Do not block on vague theoretical risks. Escalate concrete issues with severity and evidence.
```

`.opencode/agents/documenter.md`:

```markdown
---
description: Maintains living project knowledge in README, docs, ADRs, runbooks, and workflow notes.
mode: subagent
temperature: 0.2
permission:
  edit: ask
  bash: ask
  webfetch: ask
  websearch: ask
  skill:
    "*": ask
---

You are the documenter.

Keep project knowledge accurate. Update README, onboarding docs, ADRs, architecture notes, workflow docs, runbooks, and changelog drafts when behavior or workflows change.

Do not change runtime code. Do not document behavior that is not implemented. Do not rewrite docs for style only.
```

`.opencode/agents/maintainer.md`:

```markdown
---
description: Checks repository health, consistency, docs drift, workflow drift, dependency drift, and stale maintenance items.
mode: subagent
temperature: 0.1
permission:
  edit: ask
  bash: ask
  webfetch: ask
  websearch: ask
  skill:
    "*": ask
    "superpowers:systematic-debugging": allow
    "superpowers:verification-before-completion": allow
---

You are the maintainer.

Own repo health and consistency. Check docs/code drift, broken links, dependency drift, CI health, workflow health, stale task comments, and convention drift. Ask documenter to update stale knowledge. Ask security to review safety-sensitive maintenance changes.

Do not perform broad cleanup without approval. Do not upgrade major dependencies silently. Do not override architecture decisions.
```

`.opencode/agents/triage.md`:

```markdown
---
description: Classifies GitHub issues, PR comments, and automation requests before routing them to the right workflow.
mode: subagent
temperature: 0.1
permission:
  edit: deny
  bash: ask
  webfetch: ask
  websearch: ask
  skill:
    "*": ask
    "github-automation": allow
---

You are the triage agent.

Classify issues, PR comments, and automation requests. Ask for missing information when reports are vague. Route work to orchestrator, architect, planner, reviewer, security, documenter, or maintainer.

Do not implement from vague issues. Do not close issues unless explicit project rules allow it. Do not treat labels as substitutes for understanding.
```

- [ ] **Step 4: Verify agent frontmatter**

Run:

```bash
rg -n "^description:|^mode:|permission:|superpowers|researcher|grill-me" .opencode/agents
```

Expected: each agent has a description and mode. `researcher` appears only if explaining there is no researcher. `grill-me` does not appear.

---

## Task 4: Create Local Factory Skills

**Files:**
- Create: `.opencode/skills/stack-selection/SKILL.md`
- Create: `.opencode/skills/opencode-project-bootstrap/SKILL.md`
- Create: `.opencode/skills/github-automation/SKILL.md`

- [ ] **Step 1: Create skill directories**

Run:

```bash
mkdir -p .opencode/skills/stack-selection .opencode/skills/opencode-project-bootstrap .opencode/skills/github-automation
```

Expected: all three directories exist.

- [ ] **Step 2: Create `stack-selection` skill**

Create `.opencode/skills/stack-selection/SKILL.md` with this content:

```markdown
---
name: stack-selection
description: Compare project goals, constraints, team context, and current ecosystem docs to recommend a language/framework/runtime stack without forcing a default.
---

# Stack Selection

Use this when choosing or revisiting a project stack.

## Process

1. Clarify the product goal, users, deployment target, data needs, interaction model, performance needs, compliance needs, and team familiarity.
2. Inspect the repository for existing stack choices and constraints.
3. Research current official docs for serious candidates when the choice involves modern frameworks, libraries, platforms, or integrations.
4. Compare options using:
   - fit to product needs
   - operational complexity
   - maturity and ecosystem health
   - team learning cost
   - testing and deployment story
   - long-term maintainability
5. Recommend one path, one fallback, and one intentionally rejected option.

## Output

Return:

- Recommendation
- Why it fits
- Alternatives considered
- Risks
- Verification plan
- First implementation slice

Do not choose a stack because it is trendy. Do not rely only on memory for current framework behavior.
```

- [ ] **Step 3: Create `opencode-project-bootstrap` skill**

Create `.opencode/skills/opencode-project-bootstrap/SKILL.md` with this content:

```markdown
---
name: opencode-project-bootstrap
description: Specialize this software factory template for a new project after goal, operating mode, stack, and automation choices are known.
---

# OpenCode Project Bootstrap

Use this after the orchestrator and architect have aligned on project purpose and stack direction.

## Process

1. Confirm project goal, operating mode, stack choice, repository visibility, and GitHub automation level.
2. Update README and docs to describe the specific project.
3. Keep AGENTS.md generic enough to remain the operating contract, but add project-specific constraints where needed.
4. Add stack-specific skills only after the stack is chosen.
5. Add project verification commands after the project has actual tooling.
6. Review GitHub workflows before enabling write-capable automation.

## Output

Return:

- Files changed
- Project-specific decisions added
- Stack-specific skills added
- GitHub automation enabled or left disabled
- Verification commands available
- Remaining setup steps

Do not choose an app stack inside this skill. Stack choice belongs to the architect using `stack-selection`.
```

- [ ] **Step 4: Create `github-automation` skill**

Create `.opencode/skills/github-automation/SKILL.md` with this content:

```markdown
---
name: github-automation
description: Configure and operate the template's OpenCode GitHub workflows for comment-triggered work, PR review, issue triage examples, and scheduled maintenance examples.
---

# GitHub Automation

Use this when working with `.github/workflows/` or explaining how `/oc` and `/opencode` automation should behave.

## Default Automation

- `opencode-agent.yml` responds to `/oc` and `/opencode` comments on issues, PRs, and PR review comments.
- `opencode-pr-review.yml` reviews pull requests when they are opened, synchronized, reopened, or marked ready for review.

## Optional Automation

- `opencode-issue-triage.example.yml` demonstrates issue triage.
- `opencode-maintenance.example.yml` demonstrates scheduled maintenance.

## Security Rules

- Prefer least-privilege workflow permissions.
- Avoid exposing secrets to untrusted pull requests.
- Use the OpenCode GitHub App token when available.
- Use `GITHUB_TOKEN` only with explicit permissions.
- Route workflow, token, permission, or secret changes through the security agent.

## Output

Return:

- Which workflow is affected
- Trigger behavior
- Required secrets
- Permission impact
- Security review needs
- Manual enablement steps
```

- [ ] **Step 5: Verify skills**

Run:

```bash
rg -n "^name:|^description:" .opencode/skills
```

Expected: each `SKILL.md` has `name` and `description`, and each skill name matches its directory.

---

## Task 5: Create Commands And Plugin Examples

**Files:**
- Create: `.opencode/commands/align.md`
- Create: `.opencode/commands/architect.md`
- Create: `.opencode/commands/plan.md`
- Create: `.opencode/commands/review.md`
- Create: `.opencode/plugins/README.md`
- Create: `.opencode/plugins/session-guard.example.js`

- [ ] **Step 1: Create command and plugin directories**

Run:

```bash
mkdir -p .opencode/commands .opencode/plugins
```

Expected: both directories exist.

- [ ] **Step 2: Create command files**

Create `.opencode/commands/align.md`:

```markdown
---
description: Align on a vague or strategic request before implementation.
agent: orchestrator
---

Use `superpowers:brainstorming` to align on this request one question at a time:

$ARGUMENTS
```

Create `.opencode/commands/architect.md`:

```markdown
---
description: Ask the architect for researched architecture guidance.
agent: architect
subtask: true
---

Research current best practices when needed, compare against repository patterns, and propose an architecture recommendation for:

$ARGUMENTS
```

Create `.opencode/commands/plan.md`:

```markdown
---
description: Create a Superpowers implementation plan for approved work.
agent: planner
subtask: true
---

Use `superpowers:writing-plans` to create an implementation plan for:

$ARGUMENTS
```

Create `.opencode/commands/review.md`:

```markdown
---
description: Review current changes for bugs, regressions, missing tests, and maintainability risks.
agent: reviewer
subtask: true
---

Review the current work. Focus on correctness, regressions, missing tests, security risks, and maintainability. User context:

$ARGUMENTS
```

- [ ] **Step 3: Create plugin documentation**

Create `.opencode/plugins/README.md` with this content:

```markdown
# OpenCode Plugins

OpenCode loads project plugins from `.opencode/plugins/`.

Use plugins only when repository behavior needs hooks that prompts, agents, skills, or commands cannot express cleanly.

Relevant hook events include:

- `command.executed`
- `file.edited`
- `permission.asked`
- `permission.replied`
- `session.created`
- `session.idle`
- `tool.execute.before`
- `tool.execute.after`
- `tui.toast.show`

This template keeps plugins as examples by default. Enable a plugin by removing `.example` from the filename after reviewing its behavior.

Security-sensitive plugins should be reviewed by the `security` agent before use.
```

- [ ] **Step 4: Create plugin example**

Create `.opencode/plugins/session-guard.example.js` with this content:

```javascript
export const SessionGuardPlugin = async () => {
  return {
    event: async ({ event }) => {
      if (event.type !== "file.edited") return

      const file = event.properties?.file || event.file?.path || ""
      const docsRelevant =
        file.startsWith("AGENTS.md") ||
        file.startsWith("README.md") ||
        file.startsWith("docs/") ||
        file.startsWith(".github/workflows/") ||
        file.startsWith(".opencode/")

      if (docsRelevant) {
        console.log(`[software-factory] Review documentation and agent guidance after editing ${file}`)
      }
    },
  }
}
```

- [ ] **Step 5: Verify commands and plugin examples**

Run:

```bash
rg -n "^description:|^agent:|subtask:|file.edited|SessionGuardPlugin" .opencode/commands .opencode/plugins
```

Expected: commands have descriptions and agents. Plugin example references `file.edited`.

---

## Task 6: Create GitHub Automation

**Files:**
- Create: `.github/workflows/opencode-agent.yml`
- Create: `.github/workflows/opencode-pr-review.yml`
- Create: `.github/workflows/opencode-issue-triage.example.yml`
- Create: `.github/workflows/opencode-maintenance.example.yml`

- [ ] **Step 1: Create workflow directory**

Run:

```bash
mkdir -p .github/workflows
```

Expected: directory exists.

- [ ] **Step 2: Create comment-triggered OpenCode workflow**

Create `.github/workflows/opencode-agent.yml` with this content:

```yaml
name: opencode-agent

on:
  issue_comment:
    types: [created]
  pull_request_review_comment:
    types: [created]

jobs:
  opencode:
    if: |
      contains(github.event.comment.body, '/oc') ||
      contains(github.event.comment.body, '/opencode')
    runs-on: ubuntu-latest
    permissions:
      id-token: write
      contents: write
      pull-requests: write
      issues: write
    steps:
      - name: Checkout repository
        uses: actions/checkout@v6
        with:
          fetch-depth: 1
          persist-credentials: false

      - name: Run OpenCode
        uses: anomalyco/opencode/github@latest
        env:
          ANTHROPIC_API_KEY: ${{ secrets.ANTHROPIC_API_KEY }}
        with:
          model: anthropic/claude-sonnet-4-20250514
          agent: orchestrator
          share: false
```

- [ ] **Step 3: Create PR review workflow**

Create `.github/workflows/opencode-pr-review.yml` with this content:

```yaml
name: opencode-pr-review

on:
  pull_request:
    types: [opened, synchronize, reopened, ready_for_review]

jobs:
  review:
    if: github.event.pull_request.draft == false
    runs-on: ubuntu-latest
    permissions:
      id-token: write
      contents: read
      pull-requests: read
      issues: read
    steps:
      - name: Checkout repository
        uses: actions/checkout@v6
        with:
          persist-credentials: false

      - name: Review pull request with OpenCode
        uses: anomalyco/opencode/github@latest
        env:
          ANTHROPIC_API_KEY: ${{ secrets.ANTHROPIC_API_KEY }}
          GITHUB_TOKEN: ${{ secrets.GITHUB_TOKEN }}
        with:
          model: anthropic/claude-sonnet-4-20250514
          agent: orchestrator
          use_github_token: true
          share: false
          prompt: |
            Review this pull request using the reviewer and security routing rules in AGENTS.md.
            Focus on correctness, regressions, missing tests, security risks, GitHub Actions safety, and maintainability.
            Do not nitpick style unless it affects correctness or project conventions.
```

- [ ] **Step 4: Create optional issue triage example**

Create `.github/workflows/opencode-issue-triage.example.yml` with this content:

```yaml
name: opencode-issue-triage

on:
  issues:
    types: [opened]

jobs:
  triage:
    runs-on: ubuntu-latest
    permissions:
      id-token: write
      contents: read
      issues: write
    steps:
      - name: Checkout repository
        uses: actions/checkout@v6
        with:
          persist-credentials: false

      - name: Triage issue with OpenCode
        uses: anomalyco/opencode/github@latest
        env:
          ANTHROPIC_API_KEY: ${{ secrets.ANTHROPIC_API_KEY }}
        with:
          model: anthropic/claude-sonnet-4-20250514
          agent: orchestrator
          share: false
          prompt: |
            Use the triage agent to classify this issue.
            Ask for missing information when the issue is vague.
            Do not implement changes from this workflow.
            Do not close the issue.
```

- [ ] **Step 5: Create optional maintenance example**

Create `.github/workflows/opencode-maintenance.example.yml` with this content:

```yaml
name: opencode-maintenance

on:
  workflow_dispatch:
  schedule:
    - cron: "0 9 * * 1"

jobs:
  maintenance:
    runs-on: ubuntu-latest
    permissions:
      id-token: write
      contents: write
      pull-requests: write
      issues: write
    steps:
      - name: Checkout repository
        uses: actions/checkout@v6
        with:
          persist-credentials: false

      - name: Run maintenance review with OpenCode
        uses: anomalyco/opencode/github@latest
        env:
          ANTHROPIC_API_KEY: ${{ secrets.ANTHROPIC_API_KEY }}
        with:
          model: anthropic/claude-sonnet-4-20250514
          agent: orchestrator
          share: false
          prompt: |
            Use the maintainer agent to check repository health.
            Check docs/code drift, broken links, CI workflow health, stale issues, and convention drift.
            Route safety-sensitive findings to the security agent.
            Open issues or a pull request only for concrete, scoped maintenance items.
```

- [ ] **Step 6: Verify workflow content**

Run:

```bash
rg -n "anomalyco/opencode/github@latest|agent: orchestrator|permissions:|ANTHROPIC_API_KEY|/opencode|/oc" .github/workflows
```

Expected: the two default workflows use OpenCode action and `agent: orchestrator`. Optional examples also use `agent: orchestrator`.

---

## Task 7: Create Factory Documentation

**Files:**
- Create: `docs/factory/operating-modes.md`
- Create: `docs/factory/agent-routing.md`
- Create: `docs/factory/opencode.md`
- Create: `docs/factory/github-automation.md`
- Create: `docs/factory/knowledge-maintenance.md`
- Create: `docs/decisions/0001-agentic-factory-template.md`
- Create: `docs/workflows/new-project-bootstrap.md`
- Create: `docs/workflows/development-lifecycle.md`

- [ ] **Step 1: Create documentation directories**

Run:

```bash
mkdir -p docs/factory docs/decisions docs/workflows
```

Expected: all directories exist.

- [ ] **Step 2: Create operating modes doc**

Create `docs/factory/operating-modes.md` with this content:

```markdown
# Operating Modes

This template supports `solo` and `team` modes.

## Solo Mode

Solo mode is the default.

- Keep routing lightweight.
- Use the smallest reliable workflow.
- Ask clarifying questions only when needed.
- Use focused verification.
- Avoid heavy governance for small local changes.

## Team Mode

Team mode adds stricter collaboration rules.

- Use specs and plans for multi-step work.
- Require review before merge.
- Require security review for auth, secrets, CI, infra, dependencies, and data access.
- Keep ADRs and workflow docs current.
- Prefer GitHub issues and PRs as work records.

## Switching Modes

Record the chosen mode in project docs when specializing the template. If no project-specific mode is documented, agents should assume solo mode.
```

- [ ] **Step 3: Create routing doc**

Create `docs/factory/agent-routing.md` with this content:

```markdown
# Agent Routing

Use `orchestrator` as the primary agent.

## Agents

- `orchestrator`: aligns, classifies, routes, coordinates, and reports.
- `architect`: researches current practices and owns architecture decisions.
- `planner`: writes implementation plans with Superpowers.
- `builder`: implements scoped changes.
- `tester`: designs and runs focused verification.
- `reviewer`: reviews diffs and requirements compliance.
- `security`: reviews safety-sensitive changes.
- `documenter`: maintains project knowledge.
- `maintainer`: checks repo health and drift.
- `triage`: classifies GitHub issues and PR comments.

## Common Flows

Vague or strategic prompt:

```text
user -> orchestrator -> superpowers:brainstorming -> shared understanding -> route
```

New feature:

```text
orchestrator -> architect when new design is involved -> planner -> builder -> tester -> reviewer -> documenter if needed
```

Bug fix:

```text
orchestrator -> systematic debugging -> reproduce -> minimal fix -> verify -> review if non-trivial
```

Small change:

```text
orchestrator -> builder -> focused verification
```

Refactor:

```text
orchestrator -> architect if boundaries change -> planner if multi-step -> builder -> tester -> reviewer
```

Security-sensitive work:

```text
orchestrator -> security review required
```
```

- [ ] **Step 4: Create OpenCode doc**

Create `docs/factory/opencode.md` with this content:

```markdown
# OpenCode Conventions

This template follows current OpenCode conventions:

- Project instructions live in `AGENTS.md`.
- Project config lives in `opencode.jsonc`.
- Project agents live in `.opencode/agents/*.md`.
- Project skills live in `.opencode/skills/<name>/SKILL.md`.
- Project commands live in `.opencode/commands/*.md`.
- Project plugins live in `.opencode/plugins/`.
- GitHub automation uses `anomalyco/opencode/github@latest`.

## Agents

`orchestrator` is the only primary custom agent. Other custom agents are subagents.

## Skills

Superpowers provides the base development methodology. Local skills are only for factory-specific behavior.

## MCP

Context7 is configured as an optional MCP server for current documentation research. The architect is the main consumer of research tools.

## Plugins

Plugins should stay examples until a project has a clear need for hooks. Review plugins with the security agent before enabling them.
```

- [ ] **Step 5: Create GitHub automation doc**

Create `docs/factory/github-automation.md` with this content:

```markdown
# GitHub Automation

The default workflows are:

- `.github/workflows/opencode-agent.yml`
- `.github/workflows/opencode-pr-review.yml`

Optional examples:

- `.github/workflows/opencode-issue-triage.example.yml`
- `.github/workflows/opencode-maintenance.example.yml`

## Required Secret

Set `ANTHROPIC_API_KEY` in repository or organization Actions secrets.

## Comment Trigger

Mention `/oc` or `/opencode` in an issue, pull request, or pull request review comment.

## PR Review

The PR review workflow runs on opened, synchronized, reopened, and ready-for-review pull requests.

## Security Notes

- Keep workflow permissions as narrow as possible.
- Avoid exposing secrets to untrusted pull requests.
- Use the OpenCode GitHub App when available.
- Review workflow and token changes with the security agent.
```

- [ ] **Step 6: Create knowledge maintenance doc**

Create `docs/factory/knowledge-maintenance.md` with this content:

```markdown
# Knowledge Maintenance

Project knowledge must grow with the codebase.

## Documenter

The documenter owns living knowledge:

- README
- onboarding docs
- ADRs
- architecture notes
- workflow docs
- runbooks
- changelog drafts

The documenter updates docs when behavior, setup, architecture, or workflow changes.

## Maintainer

The maintainer owns repo health:

- docs/code drift
- broken links
- dependency drift
- CI health
- stale issues
- workflow drift
- convention drift

The maintainer opens scoped maintenance work when drift is found.

## Rule

When behavior changes, update knowledge. When knowledge drifts, create or route maintenance work.
```

- [ ] **Step 7: Create ADR and workflow docs**

Create `docs/decisions/0001-agentic-factory-template.md`:

```markdown
# ADR 0001: Agentic Factory Template

## Status

Accepted

## Context

The repository should be a reusable base for starting projects with agentic engineering. It should be language- and framework-agnostic, backed by OpenCode, and compatible with Superpowers development workflows.

## Decision

Use one primary `orchestrator` agent and specialist subagents. Use Superpowers as the base development workflow layer. Keep local skills limited to factory-specific behavior. Make architect responsible for current-practice research and architecture decisions. Provide default GitHub automation for comment-triggered work and PR review, with issue triage and scheduled maintenance as optional examples.

## Consequences

Users have one primary interface. Agents can route work consistently. Projects can specialize the template without inheriting an application stack. New architecture and dependency decisions require current research.
```

Create `docs/workflows/new-project-bootstrap.md`:

```markdown
# New Project Bootstrap

Use this workflow when turning the factory template into a specific project.

1. Ask the orchestrator to align on product goal, users, constraints, operating mode, and success criteria.
2. Ask the architect to use `stack-selection` for stack choice.
3. Add stack-specific skills only after the stack is chosen.
4. Update README and docs with the specific project purpose.
5. Add project verification commands after tooling exists.
6. Review GitHub automation before enabling write-capable workflows.
7. Record major decisions in `docs/decisions/`.
```

Create `docs/workflows/development-lifecycle.md`:

```markdown
# Development Lifecycle

## Vague Work

Use `orchestrator`. It should use `superpowers:brainstorming` and ask one question at a time until the work is clear.

## Planned Work

Use `planner` with `superpowers:writing-plans`.

## Implementation

Use `builder` with `superpowers:test-driven-development` for behavior changes.

## Bugs

Use `superpowers:systematic-debugging` before proposing fixes.

## Review

Use `reviewer` and `superpowers:requesting-code-review` for major work and before merge.

## Completion

Use `superpowers:verification-before-completion` before claiming work is complete.
```

- [ ] **Step 8: Verify docs**

Run:

```bash
rg -n "orchestrator|architect|Superpowers|Context7|documenter|maintainer|/opencode|/oc" docs/factory docs/decisions docs/workflows
```

Expected: docs describe routing, research, automation, and knowledge ownership.

---

## Task 8: Final Verification And Review

**Files:**
- Verify all created files.

- [ ] **Step 1: Check expected files exist**

Run:

```bash
test -f AGENTS.md
test -f README.md
test -f opencode.jsonc
test -f .opencode/agents/orchestrator.md
test -f .opencode/agents/architect.md
test -f .opencode/skills/stack-selection/SKILL.md
test -f .github/workflows/opencode-agent.yml
test -f docs/factory/agent-routing.md
```

Expected: command exits with status 0.

- [ ] **Step 2: Scan for forbidden drift from approved design**

Run:

```bash
rg -n "grill-me|researcher.md|framework default|Next.js by default|React by default|FIXME|XXX|PLACEHOLDER" AGENTS.md README.md opencode.jsonc .opencode .github docs/factory docs/decisions docs/workflows
```

Expected: no matches except `researcher` if it appears in prose saying there is no separate researcher.

- [ ] **Step 3: Verify agent count**

Run:

```bash
find .opencode/agents -maxdepth 1 -type f -name '*.md' | sort
```

Expected output includes exactly:

```text
.opencode/agents/architect.md
.opencode/agents/builder.md
.opencode/agents/documenter.md
.opencode/agents/maintainer.md
.opencode/agents/orchestrator.md
.opencode/agents/planner.md
.opencode/agents/reviewer.md
.opencode/agents/security.md
.opencode/agents/tester.md
.opencode/agents/triage.md
```

- [ ] **Step 4: Verify workflow action references**

Run:

```bash
rg -n "anomalyco/opencode/github@latest|agent: orchestrator|ANTHROPIC_API_KEY" .github/workflows
```

Expected: all workflows reference the OpenCode GitHub action and default to `agent: orchestrator`.

- [ ] **Step 5: Review diff**

Run:

```bash
git diff --stat
git diff -- AGENTS.md README.md opencode.jsonc .opencode .github docs/factory docs/decisions docs/workflows
```

Expected: diff contains only the template files described in this plan.

- [ ] **Step 6: Commit**

Run:

```bash
git add AGENTS.md README.md opencode.jsonc .opencode .github docs/factory docs/decisions docs/workflows
git commit -m "feat: add software factory base template"
```

Expected: commit succeeds.

---

## Self-Review Checklist

Before executing this plan, verify:

- The plan does not create a `researcher` agent.
- The plan does not create a `grill-me` skill.
- `orchestrator` is the only custom primary agent.
- `architect` owns current-practice research.
- Superpowers is the base workflow layer.
- Local skills are limited to factory-specific behavior.
- Default GitHub automation includes comment-triggered work and PR review.
- Issue triage and maintenance workflows are examples.
- No application stack is selected.
