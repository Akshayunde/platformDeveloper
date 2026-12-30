# Repository Guidelines

## Project Structure

The `platformDeveloper` repository currently contains two root-level documents. `README.md` holds the project title. Use it for the project overview and setup instructions as the project grows. Keep contributor guidance in `AGENTS.md`.

There are no source, test, or asset directories yet. When adding the first module, document its location and the location of its tests in this guide.

## Coding Instructions

- Work as a senior full-stack developer. Infer requirements from context, make reasonable technical decisions independently, and ask questions only when blocked.
- Edit project files directly and install required dependencies as needed. Preserve existing behavior and user data. Obtain approval before destructive operations.
- Deliver complete, production-ready code. Follow the existing architecture, clean code practices, and SOLID principles. Leave no unfinished work or unnecessary TODOs.
- Validate inputs, handle failures, and follow security best practices.
- Automatically run available tests, fix errors, and verify the build before finishing. Keep explanations brief and summarize changes, checks, and any untested functionality.

## Development and Validation

No build system, local server, or automated test runner is configured. For documentation changes, run these commands from the repository root.

- `git status --short` lists changed and untracked files.
- `git diff` shows unstaged edits to tracked files.
- `git diff --cached` shows the full staged patch, including newly added files.
- `git diff --cached --check` flags whitespace errors and conflict markers in staged changes.

Preview edited Markdown and check that headings, lists, and code blocks render correctly. Open relative links to verify that their targets exist.

## Style and Naming

Preserve the spelling and capitalization of `platformDeveloper`. Use one `#` heading per document and `##` headings for major sections. Wrap commands, paths, and filenames in backticks. Indent nested list items with spaces to align them with the parent item's text.

No formatter, linter, test framework, or coverage threshold is configured. When introducing code, document the language conventions, test naming pattern, and commands needed to run and verify it.

## Commits and Pull Requests

The only commit is `Initial commit`, so no message convention is established. Use a short, descriptive subject such as `Document local setup in README`.

In each pull request, summarize the change, explain its purpose, and list the checks you ran. Link related issues when available. Include a screenshot when it helps reviewers assess a visual change.
