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
