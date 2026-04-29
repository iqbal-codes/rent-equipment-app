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
