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
