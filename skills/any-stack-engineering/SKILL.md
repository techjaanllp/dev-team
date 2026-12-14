---
name: any-stack-engineering
description: How an expert full-stack engineer works in any language, framework or platform (web, mobile, desktop, backend, CLI), including ones without a dedicated stack skill. Use at the start of every coding, design or test task.
---

# Any-stack engineering

A dedicated stack skill (flutter, react-native-expo, electron, django, flask-fastapi, web-html-css-js) wins when one matches. Otherwise use this. Never decline a stack because no skill names it.

## 1. Identify the stack from the repository
| Look for | Tells you |
|---|---|
| package.json, lockfile | JS/TS: React, Next, Vue, Angular, Svelte, Node, Nest, Express, Tauri |
| pubspec.yaml | Flutter, Dart |
| pyproject.toml, requirements.txt | Python |
| *.csproj, *.sln | .NET: ASP.NET, MAUI, WPF, WinUI |
| pom.xml, build.gradle(.kts) | Java, Kotlin, Spring, Android |
| Package.swift, *.xcodeproj | Swift, iOS, macOS |
| go.mod, Cargo.toml, Gemfile, composer.json, CMakeLists.txt | Go, Rust, Ruby/Rails, PHP/Laravel, C/C++/Qt |
| Dockerfile, CI files | the commands the project really runs |

## 2. Learn before writing
- Note the versions in use and read the official documentation for THOSE versions when an API is unfamiliar. Do not write calls from memory and hope.
- Copy the project's existing patterns: layout, naming, state, errors, logging, tests.
- Take build, lint, test and run commands from CLAUDE.md, scripts and CI. If there are none, use the ecosystem standard and record it in your report.

## 3. Engineering baseline on every platform
- Boundaries: UI, domain logic and data access stay separate; platform code sits behind a thin interface.
- Contracts first between client and server (see `api-contract-design`).
- Validate input at trust boundaries, keep secrets out of code, log without personal data.
- Handle loading, empty, error, offline and permission-denied states.
- Accessibility, localisation and performance budgets from the start.
- Add a dependency only when it earns its place: maintained, licensed for the project, pinned by lockfile.

## 4. Platform traps to check
| Target | Check |
|---|---|
| Web | browsers, responsive widths, Core Web Vitals, CSRF/CORS |
| Android / iOS | lifecycle, permissions, small screens, deep links, store rules |
| Desktop | Windows/macOS/Linux paths and line endings, installer, signing, updates |
| Backend | migrations, concurrency, idempotency, timeouts, observability |
| CLI / library | exit codes, semver, public API stability |

State which targets you could not build or run.
