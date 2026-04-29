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
