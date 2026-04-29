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
