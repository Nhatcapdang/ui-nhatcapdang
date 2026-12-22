# Contributing to Nhat Cap Dang UI

Thank you for your interest in contributing to Nhat Cap Dang UI. This guide
covers the docs site, the component registry, and the source files that the
shadcn CLI copies into consumer projects.

## Project Structure

This repository is a single Next.js app. It hosts the documentation and serves
the shadcn registry.

- `/content/docs/*` - MDX documentation
  - `/installation.mdx` - Registry setup for consumers
  - `/{section}/*` - Component pages grouped by section (`buttons`, `texts`,
    `navigation`, `scroll`, `cursors`, `utilities`, `footers`)
  - `/meta.json` - Docs sidebar order
- `/src/app/*` - Next.js App Router
  - `/r/[name]/route.ts` - Live registry item JSON
  - `/r/registry.json/route.ts` - Registry index
- `/src/components/ui/*` - UI source
  - `/{section}/*` - Registry components and `{name}-preview.tsx` docs demos
  - Root files such as `stepper.tsx` and `popover-form.tsx` for unsectioned items
  - shadcn/ui primitives used by the docs site (`button.tsx`, `dialog.tsx`, ...)
- `/src/hooks/*` - Hooks that registry items may ship
- `/src/lib/*` - Shared utilities, i18n, and the Fumadocs source loader
- `/public/r/*` - Built registry JSON from `yarn registry:build`
- `/registry.json` - Registry name, homepage, and item definitions
- `/components.json` - shadcn/ui config (`base-nova`, Base UI, Lucide, RTL)

The registry homepage is `https://ui.nhatcapdang.com`. Item URLs follow
`{homepage}/r/{name}.json`.

## Development Setup

Requires Node.js 22.13+ (see `.nvmrc`) and [Yarn](https://yarnpkg.com).

1. Fork the repository

2. Clone the repository:

   ```bash
   git clone https://github.com/Nhatcapdang/ui-nhatcapdang-v2.git
   ```

3. Navigate to the project directory:

   ```bash
   cd ui-nhatcapdang
   ```

4. Install dependencies:

   ```bash
   yarn
   ```

5. Start the development server:

   ```bash
   yarn dev
   ```

Open [http://localhost:3000](http://localhost:3000) for the site and
[http://localhost:3000/docs](http://localhost:3000/docs) for the docs. Confirm
a registry item at [http://localhost:3000/r/slide-commit.json](http://localhost:3000/r/slide-commit.json).

## Contributing Components

### Adding a New Component

1. Add the component under `src/components/ui/`. Prefer a section folder when
   the docs already group that kind of UI:

   ```text
   src/components/ui/{section}/{name}.tsx
   ```

   Root-level files such as `src/components/ui/stepper.tsx` are valid when the
   item has no section folder.

2. Keep the published component self-contained. Consumer installs flatten the
   file to `components/ui/{name}.tsx`.

3. Add a docs preview next to the source:

   - Section component: `src/components/ui/{section}/{name}-preview.tsx`
   - Root component: `src/components/ui/{name}-preview.tsx`

   Export `{Name}Preview`, add `"use client"`, and render a realistic example.
   Preview files stay in this repo. Leave them out of `registry.json`.

4. Register the item in `registry.json`. Match `name` to the filename without
   the extension. Set `target` to the flat install path.

5. Write the MDX page and register any new preview import in
   `src/components/mdx.tsx`.

6. Run `yarn registry:build` when you need updated files in `public/r/`.

### Component File Layout

```text
src/components/ui/navigation/
├── fluid-tabs.tsx
├── fluid-tabs-preview.tsx
└── shared.ts
```

| Path                                             | Description                            |
| ------------------------------------------------ | -------------------------------------- |
| `src/components/ui/{section}/{name}.tsx`         | Registry component source              |
| `src/components/ui/{section}/{name}-preview.tsx` | Docs demo, not installed               |
| `src/components/ui/{section}/*.css`              | Optional CSS shipped with the item     |
| `src/hooks/use-*.ts`                             | Optional hook shipped with the item    |
| `content/docs/{section}/{name}.mdx`              | Component documentation                |
| `registry.json`                                  | Item metadata, files, and dependencies |

### Registry Items

Each `registry.json` item uses `type: "registry:ui"`. Include every file the
component needs after install.

```json
{
  "name": "fluid-tabs",
  "type": "registry:ui",
  "title": "Fluid Tabs",
  "description": "A pill tab list whose selected indicator springs from tab to tab.",
  "dependencies": ["motion"],
  "files": [
    {
      "path": "src/components/ui/navigation/fluid-tabs.tsx",
      "type": "registry:ui",
      "target": "components/ui/fluid-tabs.tsx"
    },
    {
      "path": "src/components/ui/navigation/shared.ts",
      "type": "registry:file",
      "target": "components/ui/shared.ts"
    }
  ]
}
```

- `dependencies` lists packages imported by the component or by an included
  hook or CSS file. Map `motion/react` to `motion`. Omit `react` and
  `react-dom`.
- CSS files use `type: "registry:file"` and a `target`.
- Hooks use `type: "registry:hook"` and `target: "hooks/{hook-filename}"`.
- Internal registry dependencies use
  `https://ui.nhatcapdang.com/r/{name}.json`.
- One `name` per item. Update the existing item when the name already exists.

### Component Guidelines

#### TypeScript

- Use TypeScript for all components
- Export the public props interface
- Prefer interfaces over types for object shapes
- Keep default values next to the props they describe

#### React Patterns

- Use functional components
- Add `"use client"` when the file uses hooks, event handlers that update
  state, or browser APIs
- Use named React imports (`import { useState } from "react"`)
- Compose with Base UI through the `render` prop
- Keep published components usable after the CLI copies them into another app

#### Styling

- Use Tailwind CSS v4 and semantic tokens (`bg-background`,
  `text-muted-foreground`)
- Merge classes with `cn()`
- Honor `prefers-reduced-motion` when the component animates
- Support RTL when the interaction has a direction

#### Accessibility

- Follow WAI-ARIA guidelines
- Give icon-only controls an `aria-label`
- Mark decorative icons with `aria-hidden="true"`
- Support keyboard use for interactive components
- Document keyboard interactions on the docs page

#### Hooks and Validation

- Prefer `@mantine/hooks` for common UI and DOM hooks
- Use `@tanstack/react-hotkeys` for keyboard shortcuts
- Use Zod for runtime validation and form schemas

## Contributing to Documentation

### MDX Files

- Place pages under `content/docs/`
- Use `content/docs/{section}/{name}.mdx` for section components
- Use `content/docs/{name}.mdx` for root-level components
- Add `content/docs/{section}/index.mdx` when a new section appears
- Include frontmatter with `title` and `description`
- Follow `content/docs/navigation/fluid-tabs.mdx`

A component page includes, in order: preview, Installation, Usage, and Props.
Add keyboard notes when the component has them.

The preview sits in `CustomizeProvider` and `CardComponent`. `source` is the
repo path, for example `src/components/ui/navigation/fluid-tabs.tsx`.

Installation uses `CodeBlockTabs` for npm, pnpm, yarn, and bun:

```bash
npx shadcn@latest add https://ui.nhatcapdang.com/r/fluid-tabs.json
```

Usage shows a realistic example imported from `@/components/ui/{name}`. The
Code tab uses `FileSource` with `keepMounted`.

Props is a table with `Prop`, `Type`, `Default`, and `What it does`. Use `—`
when a prop has no default.

Register every component the page renders in `src/components/mdx.tsx`.

### Code Examples

- Include a working example for each component
- Use TypeScript in examples
- Match the real props on the component
- Check the docs page locally before opening a pull request

### Style Guide

- Use clear, concise language
- Describe what the component does, then how to install and use it
- Keep heading order sequential
- Include accessibility and keyboard information when it applies

## Checks

This repository does not ship a unit-test suite. Before you submit:

1. Run the type checker:

   ```bash
   yarn typecheck
   ```

2. Lint:

   ```bash
   yarn lint
   ```

3. Format TypeScript and TSX:

   ```bash
   yarn format
   ```

4. Open the docs page, exercise the preview, and confirm
   `/r/{name}.json` returns the registry item.

## Version Control

Use conventional commits:

```text
type(scope): description
```

**Examples:**

```text
feat(fluid-tabs): add spring indicator for the selected tab
fix(slide-commit): restore the handle after a rejected commit
docs(hitbox): document the expanded click target
refactor(marquee): share duration CSS variables
chore(registry): rebuild public registry JSON
```

**Types:**

- `feat`: new feature
- `fix`: bug fix
- `docs`: documentation changes
- `refactor`: code refactoring
- `chore`: maintenance tasks
- `perf`: performance improvements
- `style`: formatting, no logic change
- `ci`: continuous integration changes

**Scope:**

- Use the component name (`slide-commit`, `fluid-tabs`, `hitbox`)
- Use `docs` for documentation-only changes
- Use `registry` for `registry.json` or `public/r/`
- Use `site` for the landing page, layout, or shared docs chrome

## Code Style

- Lint with ESLint (`yarn lint`)
- Format with Prettier (`yarn format`)
- Follow `.prettierrc`: no semicolons, double quotes, 2-space indent, print
  width 80
- Follow existing patterns in nearby components and docs pages

## Submitting Changes

1. Create a branch for your changes
2. Follow the guidelines above
3. Run typecheck, lint, and format
4. Open a pull request with:
   - A clear description of the change
   - Screenshots or a short recording for UI changes
   - Docs updates for new or changed components
   - Registry updates when install files or dependencies change

## Need Help?

- Open an issue for component, registry, or documentation questions
- Read existing components and docs pages for working examples
- See [README.md](./README.md) for setup and install commands
