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
