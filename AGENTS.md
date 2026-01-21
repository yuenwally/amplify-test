# AGENTS.md

Guidance for AI assistants working in this repository.

This file defines **how assistants think, plan, and change code**.  
Follow it strictly. When in doubt, ask before acting.

---

## Project snapshot
- Next.js App Router in `src/app` with locale segments (`[locale]`)
- React 19 + TypeScript
- Tailwind CSS v4
- Radix UI, class-variance-authority
- ShadCN UI primitives in `src/components/ui`
- next-intl for internationalization

## Code style and conventions
- 2-space indentation
- Single quotes
- Semicolons required
- Trailing commas for multiline objects/arrays
- Max line length: 100 characters
- When destructuring 3 or more variables, each variable must be on its own line

### Import order (no blank lines between groups)
1. Built-in
2. External
3. Internal (`@/`)
4. Parent / sibling / index
5. Type-only imports

Prefer the `@/` alias for internal modules.  
Use relative imports for local siblings when clearer.

Keep diffs minimal.  
Avoid unrelated refactors.

## Components and styling
- App Router defaults to **server components**
- Add `'use client'` only when strictly required
- Use `next/image` for images
- Use `Link` from `@/i18n/navigation` for navigation
- Prefer ShadCN UI primitives (`Button`, `Badge`, `Tooltip`, etc.)
- Use `cn` from `src/lib/utils.ts` for class composition
- Keep Tailwind class lists readable; split long lists across lines

## Internationalization (next-intl)
- All user-facing text must go through `next-intl`
- Add or update keys in `messages/*.json`
- Keep key structure:
  - nested
  - `snake_case`
- When changing copy, update **all locales**
- Use `useTranslations` / `getTranslations`
- Use locale helpers from `src/lib/utils.ts` for formatting

## Data and services
- Prefer existing helpers in `src/service`
- Centralize fetch and API logic
- Flag data model or behavior changes **before** implementing

## Documentation and tooling
- Always use **Context7 MCP** when:
  - library / API documentation is needed
  - code generation or setup steps are involved
  - configuration details are required  
- Do not ask the user to request Context7 explicitly

## Quality gates
- Run `npm run lint` for UI changes
- Run `npm run check` for type-safe refactors when possible
- Never commit secrets
- Never paste `.env` values
- Call out breaking changes before implementation

## Feature command for release notes + versioning
When the user prefixes a request with `feature:`, pause and collect:
- Feature name
- Version bump (`major`, `minor`, or `patch`)
- Short goal (for the checklist)

After confirmation, run (once the changelog note can be derived from the checklist work):
`npm run feature -- --name "<name>" --type <type> --notes "<note>"`

This will update:
- `package.json` and `package-lock.json` versions
- `CHANGELOG.md` (new entry)
- `docs/TODO.md` (feature checklist)

Before making any code changes for a new feature request:
- Ensure `docs/TODO.md` is created first (if missing) so the user can review the steps
- Walk through the checklist with the user step by step before proceeding
- Add/update the changelog entry based on completed checklist items; ask only if unclear
