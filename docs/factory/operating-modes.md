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
