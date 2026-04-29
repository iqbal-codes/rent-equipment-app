# Software Factory Base Design

## Goal

Build `software-factory-base`, a language- and framework-agnostic OpenCode template for starting projects with agentic engineering built in.

The template must not force a runtime, framework, package manager, database, or deployment platform. Instead, it should provide reusable agent roles, workflow rules, OpenCode configuration, Superpowers-based development methodology, and GitHub automation scaffolding so each new project can choose the best stack for its actual needs.

## Sources And References

- OpenCode agents documentation: https://opencode.ai/docs/agents/
- OpenCode configuration documentation: https://opencode.ai/docs/config/
- OpenCode rules documentation: https://opencode.ai/docs/rules/
- OpenCode skills documentation: https://opencode.ai/docs/skills/
- OpenCode MCP servers documentation: https://opencode.ai/docs/mcp-servers/
- OpenCode plugins documentation: https://opencode.ai/docs/plugins/
- OpenCode GitHub integration documentation: https://opencode.ai/docs/github/
- Superpowers plugin skills available in this Codex environment.

## Template Structure

The repository should start with a small, understandable structure:

```text
AGENTS.md
opencode.jsonc
.opencode/
  agents/
  commands/
  skills/
  plugins/
  examples/
.github/
  workflows/
docs/
  factory/
  decisions/
  workflows/
  superpowers/
```

`AGENTS.md` is the main operating manual for agents. It should include the user-provided behavioral guidelines:

- Think Before Coding
- Simplicity First
- Surgical Changes
- Goal-Driven Execution

It should also define the software-factory rules:

- Alignment before action.
- Use Superpowers workflow skills for development methodology.
- Research before proposing new architecture or unfamiliar implementation patterns.
- Prefer existing project patterns when they already solve the same problem.
- Load relevant skills before acting in a covered domain.
- Verify before claiming completion.
- Keep solo mode lightweight and team mode stricter.

`opencode.jsonc` should configure OpenCode for this template, including default instructions, agent definitions or references, skill permissions, optional MCP examples, and conservative tool permissions.

`.opencode/agents/` should contain the primary orchestrator and specialist subagents.

`.opencode/skills/` should stay small. Superpowers is the base workflow layer, so local skills should only cover software-factory-specific behavior that Superpowers does not already provide.

`.github/workflows/` should include default OpenCode GitHub automation for comment-triggered agent work and PR review. Heavier automation should be included as optional examples or disabled workflows.

## Operating Modes

The template supports two modes:

```text
solo mode
team mode
```

Solo mode is the default. It prioritizes speed, simple local workflows, and fewer governance gates.

Team mode adds stricter planning, review, security checks, documentation expectations, GitHub issue and PR conventions, and more explicit approval gates.

The mode should be documented in `AGENTS.md` and configurable through a simple project convention, such as a section in `AGENTS.md` or `docs/factory/operating-mode.md`.

## Agent Model

There should be one primary agent:

```text
orchestrator
```

All other agents are specialist subagents:

```text
architect
planner
builder
tester
reviewer
security
documenter
triage
maintainer
```

Users should normally talk to `orchestrator`. They should not need to remember which specialist to invoke for each task.

### Orchestrator

The orchestrator is the single front door for user prompts.

Responsibilities:

- Receive vague, clear, simple, and complex prompts.
- Classify the task type.
- Use `superpowers:brainstorming` for vague, broad, strategic, or design-heavy requests.
- Ask one clarifying question at a time until goal, scope, constraints, and success criteria are understood.
- Explore the codebase instead of asking when an answer can be found locally.
- Route to the smallest reliable workflow.
- Coordinate specialist agents.
- Summarize shared understanding before dispatching substantial work.
- Use `superpowers:verification-before-completion` before claiming completion.

Should not:

- Silently interpret vague prompts.
- Send every task through heavy architecture and planning.
- Skip research or planning for work that needs it.
- Claim completion without fresh verification evidence.

### Architect

The architect owns architecture decisions and current-practice research.

Responsibilities:

- Inspect existing project patterns before proposing new ones.
- Research current docs and best practices before proposing unfamiliar implementation patterns.
- Use Context7 MCP, web search, official documentation, project docs, existing code, and relevant skills as appropriate.
- Produce tradeoffs, recommendations, and ADR-ready decisions.
- Decide whether the project should adopt, reject, or defer a new dependency, framework, integration, or architecture pattern.

Research is mandatory when the task introduces:

- A new framework, library, package, platform, API, or integration.
- A new auth, data, deployment, queue, payment, AI, or infrastructure approach.
- A new architecture boundary or system pattern.
- Anything not already represented by a clear pattern in the project.

Should not:

- Write production code.
- Rely only on model memory for modern libraries or platforms.
- Pick trendy tools without comparing them to project constraints.
- Delegate final architecture decisions to another agent.

There is no separate `researcher` agent in the base template. Research is part of the architect role.

### Planner

The planner turns approved requirements or specs into executable plans.

Responsibilities:

- Use `superpowers:writing-plans` for multi-step implementation plans.
- Decompose work into small, verifiable tasks.
- Specify exact files, commands, expected verification, and review checkpoints.
- Keep scope aligned with the approved design.

Should not:

- Implement the plan.
- Invent new requirements.
- Hide risks, unknowns, or missing decisions.

### Builder

The builder implements scoped changes.

Responsibilities:

- Follow approved plans or orchestrator-scoped tasks.
- Use `superpowers:test-driven-development` for features, bug fixes, refactors, and behavior changes.
- Make surgical edits.
- Match existing project style.
- Run focused verification.

Should not:

- Broaden scope.
- Rewrite architecture without approval.
- Add speculative abstractions.
- Ignore failing checks.

### Tester

The tester owns verification strategy and test execution support.

Responsibilities:

- Help design focused tests.
- Use `superpowers:test-driven-development` when behavior is being added or changed.
- Use `superpowers:verification-before-completion` before reporting passing status.
- Use stack-specific testing skills when installed, such as Playwright guidance for web UI projects.

Should not:

- Change product behavior just to make tests pass.
- Add broad snapshot or golden tests without a reason.
- Treat partial verification as complete verification.

### Reviewer

The reviewer evaluates diffs and implementation quality.

Responsibilities:

- Use `superpowers:requesting-code-review` for major work, task checkpoints, and before merge.
- Use `superpowers:receiving-code-review` when processing feedback.
- Focus on bugs, regressions, missing tests, security risks, and maintainability.

Should not:

- Nitpick style unless it affects correctness or project conventions.
- Edit files directly by default.
- Rubber-stamp work without checking requirements.

### Security

The security agent reviews safety-sensitive changes.

Responsibilities:

- Review auth, secrets, permissions, CI, infra, data access, dependency, and GitHub Actions changes.
- Check least privilege and secret handling.
- Escalate concrete risks with severity.

Should not:

- Block work on vague theoretical risks.
- Request secret values.
- Override product or architecture decisions without evidence.

### Documenter

The documenter owns living project knowledge.

Responsibilities:

- Update README, onboarding docs, ADRs, architecture notes, runbooks, workflow docs, and changelog drafts.
- Keep documentation aligned with implemented behavior.
- Capture decisions that future agents and humans need.

Should not:

- Change runtime code.
- Document behavior that is not implemented.
- Rewrite docs for style only.

### Maintainer

The maintainer owns repository health and consistency.

Responsibilities:

- Check docs/code drift, stale TODOs, broken links, dependency drift, CI health, workflow health, stale issues, and repo convention drift.
- Produce maintenance reports or issues.
- Ask documenter to update knowledge when drift is found.
- Ask security to review safety-sensitive maintenance changes.

Should not:

- Perform broad cleanup without approval.
- Upgrade major dependencies silently.
- Override architecture decisions.

### Triage

The triage agent supports GitHub issue and PR intake.

Responsibilities:

- Classify issues, PR comments, and automation requests.
- Ask for missing information when reports are vague.
- Route work to orchestrator, architect, planner, or reviewer as needed.

Should not:

- Implement from vague issues.
- Close issues unless explicit project rules allow it.
- Treat labels as substitutes for understanding.

## Workflow Layer

Superpowers is the base development workflow layer.

The template should reference these Superpowers skills as canonical methodology:

| Capability | Skill |
| --- | --- |
| Clarifying ideas and design | `superpowers:brainstorming` |
| Writing implementation plans | `superpowers:writing-plans` |
| Executing plans with subagents | `superpowers:subagent-driven-development` |
| Executing plans inline | `superpowers:executing-plans` |
| Feature and bug implementation discipline | `superpowers:test-driven-development` |
| Bug and failure investigation | `superpowers:systematic-debugging` |
| Completion evidence | `superpowers:verification-before-completion` |
| Requesting code review | `superpowers:requesting-code-review` |
| Receiving code review | `superpowers:receiving-code-review` |
| Work isolation | `superpowers:using-git-worktrees` |
| Parallel agent coordination | `superpowers:dispatching-parallel-agents` |
| Branch completion | `superpowers:finishing-a-development-branch` |

The local template should not duplicate these workflows. It should route to them.

## Local Skills

Local skills should be limited to factory-specific behavior.

Initial local skills:

```text
.opencode/skills/
  stack-selection/
  opencode-project-bootstrap/
  github-automation/
```

`stack-selection` helps the architect compare project needs against stack options without forcing a default.

`opencode-project-bootstrap` helps specialize the template for a new project after the goal and stack are known.

`github-automation` explains the project GitHub automation conventions, when to use `/oc` or `/opencode`, and how optional workflows are enabled.

No local `grill-me` skill should be created. Vague-prompt alignment should use `superpowers:brainstorming`.

## Skill-Aware Routing

Agents should load relevant skills before acting.

Rule:

```text
If a task matches an available skill description, load the narrowest relevant skill before acting.
```

Examples:

- Orchestrator loads `superpowers:brainstorming` for vague or design-heavy prompts.
- Planner loads `superpowers:writing-plans` before writing implementation plans.
- Builder loads `superpowers:test-driven-development` before behavior changes.
- Builder or tester loads stack-specific skills when the project has them.
- Reviewer loads review skills before reviewing major diffs.
- Architect loads stack-selection and current-docs resources before unfamiliar architecture.

Project-specific skills such as `nextjs-app-router`, `shadcn-ui`, `playwright-best-practices`, `drizzle-orm`, or `better-auth` may be added later by projects that choose those stacks.

## Task Flows

### Vague Or Strategic Prompt

```text
user
  -> orchestrator
  -> superpowers:brainstorming
  -> one question at a time
  -> shared understanding summary
  -> route to architect/planner/builder as needed
```

### New Feature

```text
user
  -> orchestrator
  -> brainstorming if vague
  -> architect if new design, dependency, integration, or boundary is involved
  -> architect researches current docs if needed
  -> planner for multi-step work
  -> builder
  -> tester
  -> reviewer
  -> security if safety-sensitive
  -> documenter if knowledge changed
  -> verification before completion
```

### Bug Fix

```text
user
  -> orchestrator
  -> builder/tester
  -> superpowers:systematic-debugging
  -> reproduce and identify root cause
  -> superpowers:test-driven-development where practical
  -> minimal fix
  -> tester verifies
  -> reviewer if non-trivial
  -> verification before completion
```

Architect is only required for a bug fix when the root cause reveals an architectural issue.

### Small Change

```text
user
  -> orchestrator
  -> builder
  -> focused verification
```

Small changes should not be forced through heavy architecture or planning.

### Refactor

```text
user
  -> orchestrator
  -> architect if boundaries, public APIs, modules, data flow, or architecture change
  -> planner if multi-step
  -> builder
  -> tester proves behavior preservation
  -> reviewer
  -> documenter if project knowledge changed
```

### GitHub Automation

```text
GitHub issue, PR, comment, schedule, or manual dispatch
  -> OpenCode GitHub workflow
  -> orchestrator or triage
  -> specialist routing
  -> PR review and verification
```

Default GitHub automation:

- Comment-triggered work through `/oc` or `/opencode`.
- Automated PR review.

Optional examples:

- Issue triage.
- Scheduled maintenance.
- Dependency and repo hygiene.

## OpenCode Configuration

`opencode.jsonc` should be conservative and portable.

It should include:

- Schema reference.
- Instruction files.
- Agent definitions or references.
- Skill permissions.
- Optional MCP configuration examples.
- Minimal global tool permissions.
- Per-agent permission overrides where needed.

Context7 MCP should be included as an optional example for architect research:

```jsonc
{
  "mcp": {
    "context7": {
      "type": "remote",
      "url": "https://mcp.context7.com/mcp",
      "headers": {
        "CONTEXT7_API_KEY": "{env:CONTEXT7_API_KEY}"
      }
    }
  }
}
```

The architect should have access to research tools. Other agents should only receive research tools when their role needs them.

## GitHub Workflows

The default workflows should be:

- `opencode-agent.yml`: runs OpenCode when a user comments `/oc` or `/opencode`.
- `opencode-pr-review.yml`: runs automated OpenCode PR review.

Optional workflows should be examples or disabled by default:

- `opencode-issue-triage.example.yml`
- `opencode-maintenance.example.yml`

Workflow security rules:

- Use least-privilege `permissions`.
- Avoid exposing secrets to untrusted pull requests.
- Prefer explicit triggers.
- Document required secrets and tokens.
- Route workflow/security changes through the security agent.

## Documentation And Knowledge Growth

The template should intentionally grow project knowledge over time.

Documenter owns living knowledge:

- `README.md`
- `AGENTS.md`
- `docs/architecture/`
- `docs/decisions/`
- `docs/workflows/`
- `docs/runbooks/`
- `CHANGELOG.md`

Maintainer owns repo health:

- Docs/code drift.
- Broken links.
- Dependency drift.
- CI failures.
- Stale issues.
- Workflow drift.
- Convention drift.

Normal feature flow:

```text
builder changes behavior
  -> tester verifies behavior
  -> reviewer checks diff
  -> documenter updates knowledge if needed
```

Scheduled maintenance flow:

```text
maintainer checks repo health
  -> documenter updates stale knowledge
  -> security reviews safety-sensitive changes
  -> triage opens issues or routes work
```

## Success Criteria

The implementation is successful when:

- `AGENTS.md` contains the behavioral guidelines and software-factory operating rules.
- `opencode.jsonc` is valid JSONC and documents configurable areas.
- `.opencode/agents/` defines orchestrator and all specialist subagents.
- `.opencode/skills/` contains only factory-specific local skills.
- Superpowers is documented as the base development workflow layer.
- Context7 MCP is included as an optional architect research example.
- GitHub workflows exist for comment-triggered OpenCode work and PR review.
- Optional GitHub automation examples are documented but not forced on by default.
- Docs explain solo mode, team mode, agent routing, skills, MCP, plugins/hooks, and maintenance.
- The template stays language/framework-agnostic.

