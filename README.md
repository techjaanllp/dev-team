# dev-team

An expert full-stack development team for Claude Code that builds for web, Android, iOS, Windows, macOS, Linux and servers in any language or framework: role agents, stack and security skills, and end-to-end workflows for Android, iOS, macOS, Windows, Linux and web apps.

## Contents

**Agents (8):** planner, architect, developer, tester, reviewer, security, docs-writer, release-engineer.

**Workflows:**
- `/dev-team:build-app`: full build (plan, design, build, test, review, security, docs, release prep) with approval gates and an agent summary (tasks, tokens, tool calls, time).
- `/dev-team:update-app`: bug fixes and small changes (triage, reproduce, fix, test, review, optional security and docs).
- `setup-git-repo`: connects each new project to **your own** Git remote: a bare repo in a local folder you choose (external drive, NAS) or a repo on GitHub, GitLab or another host.

**Stack skills:** flutter, react-native-expo, electron, django, flask-fastapi, web-html-css-js.

**Engineering practice skills:** any-stack-engineering, product-discovery, delivery-planning, test-first-engineering, root-cause-analysis, proof-of-done, review-handoff, review-response, isolated-workspaces, branch-delivery, team-orchestration.

**Shared skills:** api-contract-design, testing-strategy, code-review-checklist, accessibility-and-i18n, git-and-ci-conventions, app-store-release, seo.

**Security skills:** security-checklist, sast-dependency-scanning, vulnerability-research, pentest-local, security-report.

`skills/build-app/PROJECT_CLAUDE_TEMPLATE.md` is the per-project `CLAUDE.md` template.

## Agents Board

A live side panel that opens when you send a prompt and shows every agent that works: your main session, the dev-team agents and any other subagent. Closing it lasts until your next prompt.

- **One card per working agent:** an animated robot as a profile picture with rounded corners, the agent's name, run number (loop cycle), stage, task, what it is doing right now, tokens, tool calls and elapsed time.
- **Tech lead card:** while no agent is running but the main session is working.
- **Finished list and totals:** the last six finished runs with tokens, tools and time; loops (agents that ran more than once).

Open it again with `/agents-board`, or in the desktop app right-click in the chat and choose **Show Agents Board**. The terminal shows it as text, without pictures. It only displays information and never blocks or changes an agent or tool call.

The panel is a hooks module, so it needs a Claude Code version that supports mods.

## Install

```
/plugin marketplace add techjaanllp/dev-team
/plugin install dev-team@techjaan
```

In the Claude desktop app: click **+** next to the prompt box, then **Plugins**, **Add marketplace** with `techjaanllp/dev-team`, then add **dev-team**.

Start a new session afterwards. Skills and agents are namespaced: `/dev-team:build-app`, `/dev-team:update-app`, agent `dev-team:developer`.

## Setup questions

When you install or enable the plugin, Claude Code asks:

| Setting | What it does |
|---|---|
| Where new project repositories live | `Local folder`, `Remote host`, or `Ask each time` (default) |
| Local repositories folder | For `Local folder`: each project gets `<folder>/<project>.git` |
| Remote base URL | For `Remote host`: e.g. `https://github.com/your-name` or `git@gitlab.com:your-group` |

Change them any time with `/plugin configure dev-team@techjaan` or in `/config`. With nothing saved, the workflow asks you for each new project.

The workflows never commit, push, create a remote repository or make anything public without your explicit yes.

## Security testing scope

The security agent tests **only your own app running locally** (localhost, 127.0.0.1, local containers). It writes only to the project's `security/` folder, never attacks external hosts, and stops to ask you whenever a step needs a manual action (installing a tool, a password, starting Docker).

Scanning tools are optional. The agent uses what it finds (semgrep, bandit, pip-audit, npm audit, osv-scanner, gitleaks, trivy, ZAP, nuclei and others), lists anything missing with its official install command, and reports what it could not run. Note your tool locations in `~/.claude/CLAUDE.md` so audits find them at once.

## What it runs and what data it touches

- **No servers, no telemetry:** the plugin has no MCP server, makes no network requests of its own and collects nothing.
- **Panel code:** reads its own robot picture from the plugin folder, and watches prompts, turns, agent runs and tool calls so it can show what each agent is doing (tool name, file name, search pattern or command description, token and call counts). This stays in your Claude Code session and is not written to disk or sent anywhere. It does not change prompts or tool calls.
- **Agents and skills:** work with Claude Code's normal tools under your own permission settings. Some steps run commands in your project (builds, tests, Git, security scanners) and some agents search the web for documentation and vulnerability advisories.

## License

MIT
