# OpenCode Plugins

OpenCode loads project plugins from `.opencode/plugins/`.

Use plugins only when repository behavior needs hooks that prompts, agents, skills, or commands cannot express cleanly.

Relevant hook events include:

- `command.executed`
- `file.edited`
- `permission.asked`
- `permission.replied`
- `session.created`
- `session.idle`
- `tool.execute.before`
- `tool.execute.after`
- `tui.toast.show`

This template keeps plugins as examples by default. Enable a plugin by removing `.example` from the filename after reviewing its behavior.

Security-sensitive plugins should be reviewed by the `security` agent before use.
