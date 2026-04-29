# ADR 0001: Agentic Factory Template

## Status

Accepted

## Context

The repository should be a reusable base for starting projects with agentic engineering. It should be language- and framework-agnostic, backed by OpenCode, and compatible with Superpowers development workflows.

## Decision

Use one primary `orchestrator` agent and specialist subagents. Use Superpowers as the base development workflow layer. Keep local skills limited to factory-specific behavior. Make architect responsible for current-practice research and architecture decisions. Provide default GitHub automation for comment-triggered work and PR review, with issue triage and scheduled maintenance as optional examples.

## Consequences

Users have one primary interface. Agents can route work consistently. Projects can specialize the template without inheriting an application stack. New architecture and dependency decisions require current research.
