---
description: Register a UI component in registry.json and write its docs page
---

Register the attached component and write its docs page. Follow `content/docs/navigation/fluid-tabs.mdx` and the existing `registry.json` item for `slide-commit`. Do not invent files the component does not import.

The user attaches one component file under `src/components/ui/`, for example `src/components/ui/texts/rotating-text.tsx`.

## Names

From `src/components/ui/{section}/{file}.tsx`:

- `section` is the folder under `ui` (`texts`, `buttons`).
- `name` is the filename without extension (`rotating-text`).
- `title` is the filename in title case (`Rotating Text`).
- Docs page: `content/docs/{section}/{name}.mdx`.
- Installed import: `@/components/ui/{name}`.
- Registry `target` for the component: `components/ui/{name}.tsx` (flat, not the `section` folder).
- Registry item URL: `{homepage}/r/{name}.json`. Read `homepage` from `registry.json`. It is `https://ui.nhatcapdang.com` until that field changes.

## Registry

Read the component. Add one item to `registry.json`, or update the item when `name` already exists. Do not add a second item with the same `name`.

```json
{
  "name": "{name}",
  "type": "registry:ui",
  "title": "{title}",
  "description": "One sentence from the component's own doc comment. focus search engines read it to learn which URLs they may crawl",
  "dependencies": ["package-a", "package-b"],
  "registryDependencies": ["https://ui.nhatcapdang.com/r/{name}.json"],
  "files": [
    {
      "path": "src/components/ui/{section}/{name}.tsx",
      "type": "registry:ui",
      "target": "components/ui/{name}.tsx"
    }
  ]
}
```

`dependencies` are external packages imported by the component or by an included hook or CSS file. Map `motion/react` to `motion`. Omit `react` and `react-dom`.

Also add a `files` entry for each local CSS file or hook the component imports. Do the same for files those hooks import. Skip a file that is not imported.

- CSS (`.css`, `.module.css`): `type` is `registry:file`. `target` is `components/ui/{css-filename}`. `registry:file` must include `target`.
- Hook (`use-*.ts` or `use-*.tsx`, including `@/hooks/...`): `type` is `registry:hook`. `target` is `hooks/{hook-filename}`.
- Registry Dependencies

## Docs path

Create `content/docs/{section}/{name}.mdx`.

When `content/docs/{section}/index.mdx` does not exist, create it with a title, a one-line description, the section icon, and the section catalog. Follow `content/docs/casino/index.mdx` and `src/components/ui/casino/index.tsx`.

The catalog lives at `src/components/ui/{section}/index.tsx`. Each published component in that section gets a `CustomizeProvider` card with its preview, tags, related titles, and `source` paths. Import the catalog from the section index MDX and render it.

When the section index already exists, add the new component to that catalog. Do not leave a section index as title and icon only.

## Preview component

The docs preview lives next to the component, not in `card-component`.

- Section component: `src/components/ui/{section}/{name}-preview.tsx`
- Root component (`src/components/ui/{name}.tsx`): `src/components/ui/{name}-preview.tsx`

If that file is missing, create it. Export `{Name}Preview`. Add `"use client"`. Import the component from its repo path, for example `@/components/ui/navigation/fluid-tabs`. Render a realistic example with the real props. MDX cannot render dotted parts such as `FluidTabs.List`, and it cannot pass functions or icon components into a client component, so those examples belong in the preview file.

When the preview exposes customize controls, read them with `useControls` from `@/components/ui/card-component/customize-ctx`. Follow `src/components/ui/navigation/fluid-tabs-preview.tsx` and `src/components/ui/navigation/speed-dial-preview.tsx`.

Do not add the preview file to `registry.json`.

## MDX page

Match `content/docs/navigation/fluid-tabs.mdx`. Sections, in order: preview, Installation, Usage, Props and include accessibility keyboard interactions if there are any.

Preview, at the top, inside `CustomizeProvider` and `CardComponent`:

- `name` is the title.
- `description` is the behavior paragraph from the component comment.
- `tags` come from the section and what the file actually uses (for example `Motion` when it imports `motion/react`).
- `related` is the titles of other components in the same section. Use `[]` when there are none.
- `source` is the repo path, `src/components/ui/{section}/{name}.tsx`.
- Import `{Name}Preview` from the preview path above and render `<{Name}Preview />`.

Register every component the page renders in `src/components/mdx.tsx`.

Installation uses `CodeBlockTabs` for npm, pnpm, yarn, and bun. Each fence starts at column 0, with a blank line after the opening `CodeBlockTab`. An indented fence renders as plain text.

```bash
npx shadcn@latest add {homepage}/r/{name}.json
```

```bash
pnpm dlx shadcn@latest add {homepage}/r/{name}.json
```

```bash
yarn dlx shadcn@latest add {homepage}/r/{name}.json
```

```bash
bunx --bun shadcn@latest add {homepage}/r/{name}.json
```

After the tabs, state the npm dependencies, the install path `components/ui/{name}.tsx`, and any hook or CSS file that was added. Mention React 18 or 19 and Tailwind CSS v4 when the component needs them.

Usage is a short paragraph of how the control is actually triggered, taken from the component comment (pointer, keyboard, reduced motion). Then `CodeBlockTabs` with `Usage` and `Code`:

- `Usage` tab: `className="h-125 bg-sidebar [&_figure]:border-none"`, then a column-0 `tsx` fence. The fence imports from `@/components/ui/{name}` and shows a realistic example of the real props. Do not copy the slide-commit `pay()` example onto another component.
- `Code` tab: `className="h-125"` and `keepMounted`, then only:

```mdx
<FileSource path="src/components/ui/{section}/{name}.tsx" />
```

`keepMounted` is required. Without it the tab unmounts `FileSource` on every visit, the source is fetched again, and the panel jumps back to the spinner.

Props is a table with the columns `Prop`, `Type`, `Default`, and `What it does`. Read the exported props interface and the default parameter values. Use `—` when a prop has no default. Escape `|` inside types. When the component forwards a ref, say which element receives it in the sentence above the table.

When the component has subcomponents, add a `###` section and the same props table for each part that has its own props. Use the public name: `### FluidTabs.List` for a compound part, or `### StepperItem` for a named export. Skip a part that only forwards `children` or `className`. Follow the Fluid Tabs tables in `content/docs/navigation/fluid-tabs.mdx`.
