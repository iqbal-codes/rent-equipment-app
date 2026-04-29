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
