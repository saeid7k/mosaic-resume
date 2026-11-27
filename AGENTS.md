<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

## Code Generation
* Follow these core stack preferences and tooling guidelines for implementation:
    * HTTP Requests: `axios`
    * Requests State Management & Async Operations: TanStack `useQuery` and `useMutation`

* Do not edit documentation files when generating code, they should only be updated when specifically required.

## Validation
* Do not create, search for, or run unit or feature tests.
* Do not run build commands, including `npm run build` or equivalent.
* For code changes, limit validation to syntax checks on the changed files. Report the results and leave broader local verification to me.

## Commits & Pull Requests
When generating commit messages, PR titles, or PR descriptions, follow these rules:

### Title Rules
- Must use Conventional Commit format: `<type>(<scope>): <short summary>`
- Allowed types: `feat`, `fix`, `hotfix`, `refactor`, `docs`, `style`, `test`, `chore`
- The scope in the title should be the part of the codebase affected by the change and written in kebab-case, e.g., resume-widget, layout.
- Keep titles under 100 characters, lower case, no period at the end.

### Description / Body Rules
- Format the description **exclusively** as a bulleted list (`- `).
- Each bullet point should describe a single logical change made in the commit/PR.
