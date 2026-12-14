---
name: isolated-workspaces
description: Use git branches and worktrees so features and parallel developers do not collide. Use before feature work or parallel runs.
---

# Isolated workspaces

- Check where you are first (`git status`, `git branch --show-current`, `git worktree list`). Reuse a suitable workspace.
- Do not build on main or master without the user's agreement. Use `feature/<name>` or `fix/<name>`.
- New workspace: `git worktree add ../<project>-<name> -b <branch>`; follow any location set in CLAUDE.md.
- Prepare it before editing: install dependencies, copy example env files (never real secrets), run tests. Record failures that already exist.
- Per-workspace resources that clash in parallel runs: ports, local databases, emulators, build caches. Give each its own.
- One developer per workspace.
- Remove a workspace only once its work is merged or the user chose to drop it, and `git status` shows nothing unsaved.
