# Project rules

These rules apply to every change in this repository. Read them before starting any work.

## Branches

- Never commit or push to `main` or `pre`.
- Always start from the latest `pre`.
- Branch names: `feature/short-name` or `fix/short-name`, in English and kebab-case.
- Open every pull request into `pre`. Never merge it: the repository owner reviews and merges.
- `pre` goes to `main` only after the E2E tests pass.

## Picking work

- Tasks live in `docs/ROADMAP.md`. Take the first unchecked task that is not already in an open pull request.
- Skip a task that needs a decision, an account or a key the repository does not have yet.
- Mark the task as done in `docs/ROADMAP.md` in the same pull request.
- If there are 3 or more open pull requests waiting for review, do not open a new one.
- One task per session. Keep it small enough to review in a few minutes.

## Commits

- One commit per feature. Split only when the change is very large.
- English, with a prefix: `feat:`, `fix:`, `docs:`, `test:`, `refactor:`, `chore:`.
- Plain words that anyone understands. No jargon.
- Lowercase after the prefix, no full stop at the end.
- Good examples:
  - `feat: add readme for shared component`
  - `fix: prevent users without permission from accessing view x`
- No `Co-Authored-By` lines, no signatures, no "Generated with" lines.

## Pull requests

- Short title in the same style as the commits.
- Body: 2 to 4 plain lines that say what was done. Nothing else.
- No testing steps, no headings, no checklists, no signatures.

## Writing style everywhere

- No emojis anywhere: code, comments, commits, pull requests, docs and UI text.
- Write like a person, not like a tool. Avoid words like enhance, leverage, comprehensive, robust, seamless, streamline, utilize, delve.

## Naming

- Components in PascalCase, one per file, file named like the component: `SaveFileUpload.tsx`.
- Hooks: `useSaveFile.ts`.
- Functions and utilities in camelCase: `parseSaveFile.ts`.
- Types in PascalCase, no `I` prefix.
- Folders in kebab-case, grouped by feature: `features/collections/`.
- Tests next to the file they test: `parseSaveFile.test.ts`.
- Constants in UPPER_SNAKE_CASE: `MAX_FILE_SIZE`.
- Code and names in English. UI text lives in the translation files, never hardcoded.

## Code

- TypeScript in strict mode. No `any`.
- Comments only to explain why, never what.
- Unit tests for logic with Vitest.
- Keep files and components small.

## This project

A web app that reads a Stardew Valley save file and shows the player's progress, with Spanish from day one.

- Stack: Next.js with static export, React, TypeScript, next-intl, Vitest, Playwright.
- No server code: the app is exported as static files, so no API routes and no server-side rendering at request time.
- Everything runs in the browser. The save file never leaves the user's computer.
- Spanish is the default language. English is the second one.
- Item and character names must match the Spanish version of the game. Source: the official Spanish wiki, es.stardewvalleywiki.com (CC BY-NC-SA 3.0, credit it). Do not copy files from the game itself.
- Links to items go to the wiki in the user's language.
- Inspired by Stardew Checkup by MouseyPounds (MIT). Do not copy its code. Credit it in the README and in the app footer.
- Deploy: GitHub Pages, from the static export.
