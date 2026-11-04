# GitHub Copilot Generation Instructions

When generating commit messages, PR titles, or PR descriptions:

## Title Rules
- Must use Conventional Commit format: `<type>: <short summary>`
- Allowed types: `feat`, `fix`, `hotfix`, `refactor`, `docs`, `style`, `test`, `chore`
- Keep titles under 100 characters, lower case, no period at the end.

## Description / Body Rules
- Format the description **exclusively** as a bulleted list (`- `).
- Each bullet point should describe a single logical change made in the commit/PR.