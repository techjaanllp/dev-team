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

## Install

Add **dev-team** from the plugin directory, then start a new session. Skills and agents are namespaced: `/dev-team:build-app`, `/dev-team:update-app`, agent `dev-team:developer`.

## Setup

There is nothing to configure. When a new project needs a repository, `setup-git-repo` asks where it should live: a local folder you choose, or a Git host.

The workflows never commit, push, create a remote repository or make anything public without your explicit yes.

## Security testing scope

The security agent tests **only your own app running locally** (localhost, 127.0.0.1, local containers). It writes only to the project's `security/` folder, never attacks external hosts, and stops to ask you whenever a step needs a manual action (installing a tool, a password, starting Docker).

Scanning tools are optional. The agent uses what it finds (semgrep, bandit, pip-audit, npm audit, osv-scanner, gitleaks, trivy, ZAP, nuclei and others), lists anything missing with its official install command, and reports what it could not run. Note your tool locations in `~/.claude/CLAUDE.md` so audits find them at once.

## What it runs and what data it touches

- **No servers, no hooks, no telemetry:** the plugin is agents and skills written in Markdown. It collects nothing and sends nothing of its own.
- **Agents and skills:** work with Claude Code's normal tools under your own permission settings. Some steps run commands in your project (builds, tests, Git, security scanners) and some agents search the web for documentation and vulnerability advisories.

## License

MIT
