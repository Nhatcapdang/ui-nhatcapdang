---
description: Register a UI component in registry.json and write its docs page
---

Register the attached component and write its docs page. Follow the live `content/docs/navigation/fluid-tabs.mdx` page, `src/components/ui/navigation/fluid-tabs-meta.ts`, and the existing `registry.json` item for `slide-commit`. Do not invent files the component does not import.

The user attaches one component. If it is not already under `src/components/ui/`, place it there first. When the user names a category, use that section folder.

## Names

From `src/components/ui/{section}/{file}.tsx`:

- `section` is the folder under `ui` (`texts`, `buttons`, `scroll`).
- `name` is the filename without extension (`rotating-text`).
- `title` is the filename in title case (`Rotating Text`). Keep a leading number or acronym as written (`3D Parallax Unfurling Gallery`).
- Docs page: `content/docs/{section}/{name}.mdx`.
- Meta: `src/components/ui/{section}/{name}-meta.ts`.
- Preview: `src/components/ui/{section}/{name}-preview.tsx`.
- Installed import: `@/components/ui/{name}`.
- Registry `path`: `src/components/ui/{section}/{name}.tsx`.
- Registry `target`: `components/ui/{name}.tsx` (flat, not the `section` folder).
- Install slug: `@nhatcapdang/{name}.json`.
- Registry item URL: `{homepage}/r/{name}.json`. Read `homepage` from `registry.json`. It is `https://ui.nhatcapdang.com` until that field changes.

A root component lives at `src/components/ui/{name}.tsx`. Its docs page is `content/docs/{name}.mdx`, its meta is `src/components/ui/{name}-meta.ts`, and its preview is `src/components/ui/{name}-preview.tsx`.

## Component file

Read the attached component. Keep its behavior. Match this repo:

- Use `motion/react`. Map that import to the `motion` package. Do not add `gsap`, `@gsap/react`, or `framer-motion`.
- Omit `react` and `react-dom` from registry `dependencies`.
- Prefer local images already in `public/images` for default pictures and the preview.
- A long pinned scroll belongs in a docs card only when the preview can scroll inside the card (`contained`, `pin={false}`, or a fixed preview height).

## Registry

Read the component. Add one item to `registry.json`, or update the item when `name` already exists. Do not add a second item with the same `name`.

```json
{
  "name": "{name}",
  "type": "registry:ui",
  "title": "{title}",
  "description": "One sentence from the component's own doc comment.",
  "dependencies": ["motion"],
  "files": [
    {
      "path": "src/components/ui/{section}/{name}.tsx",
      "type": "registry:ui",
      "target": "components/ui/{name}.tsx"
    }
  ]
}
```

`dependencies` are external packages imported by the component or by an included hook or CSS file. Map `motion/react` to `motion`. Omit `react` and `react-dom`. Leave `dependencies` out when the component imports none.

Also add a `files` entry for each local CSS file or hook the component imports. Do the same for files those hooks import. Skip a file that is not imported.

- CSS (`.css`, `.module.css`): `type` is `registry:file`. `target` is `components/ui/{css-filename}`. `registry:file` must include `target`.
- Hook (`use-*.ts` or `use-*.tsx`, including `@/hooks/...`): `type` is `registry:hook`. `target` is `hooks/{hook-filename}`.
- Another registry component: add its `{homepage}/r/{name}.json` URL to `registryDependencies`.

## Meta

Create `src/components/ui/{section}/{name}-meta.ts`. Follow `fluid-tabs-meta.ts`.

```ts
import type { ComponentCardMeta } from "@/components/ui/card-component/customize/types"

export const {camelName}Meta = {
  name: "{title}",
  description: "Behavior paragraph from the component comment. UI Nhatcapdang.",
  tags: ["Scroll", "Images", "Motion"],
  related: ["Other Title", "Another Title"],
  source: ["src/components/ui/{section}/{name}.tsx"],
} as const satisfies ComponentCardMeta
```

- `name` is the title.
- `description` is the behavior paragraph from the component comment, then `UI Nhatcapdang.`
- `tags` come from the section and what the file actually uses (`Motion` when it imports `motion/react`).
- `related` is titles of other components in the same section. **Maximum 5 items.** Use `[]` when there are none. Do not include the current component. When the section has more than 5 siblings, keep the 5 closest titles.
- `source` is the repo path, plus any extra file the docs Code tab should show.

When you add a component to a section, update the other `*-meta.ts` files in that section so each `related` list stays at 5 titles or fewer.

## Docs path

Create `content/docs/{section}/{name}.mdx`.

Quote the YAML `description` when it contains `:`.

When `content/docs/{section}/index.mdx` does not exist, create it with a title, a one-line description, the section icon, and the section catalog. Follow `content/docs/casino/index.mdx` and `src/components/ui/casino/index.tsx`.

The catalog lives at `src/components/ui/{section}/index.tsx`. Each published component in that section gets a `ComponentCard` with its meta and preview. Import the catalog from the section index MDX and render it.

When the section index already exists, add the new component to that catalog. Do not leave a section index as title and icon only.

## Preview component

The docs preview lives next to the component, not in `card-component`.

- Section component: `src/components/ui/{section}/{name}-preview.tsx`
- Root component: `src/components/ui/{name}-preview.tsx`

If that file is missing, create it. Export `{Name}Preview`. Add `"use client"`. Import the component from its repo path, for example `@/components/ui/navigation/fluid-tabs`. Render a realistic example with the real props. MDX cannot render dotted parts such as `FluidTabs.List`, and it cannot pass functions or icon components into a client component, so those examples belong in the preview file.

When the preview exposes customize controls, read them with `useControls` from `@/components/ui/card-component/customize-ctx`. Follow `src/components/ui/navigation/fluid-tabs-preview.tsx` and `src/components/ui/scroll/radial-scroll-gallery-preview.tsx`.

Do not add the preview file or the meta file to `registry.json`.

## MDX page

Match `content/docs/navigation/fluid-tabs.mdx`. Sections, in order: preview, Installation, Usage, Props, and Accessibility. Include keyboard interactions when the component has them.

Preview, at the top:

```mdx
import { fluidTabsMeta } from "@/components/ui/navigation/fluid-tabs-meta"
import { FluidTabsPreview } from "@/components/ui/navigation/fluid-tabs-preview"

<ComponentCard hiddenLink {...fluidTabsMeta}>
  <FluidTabsPreview />
</ComponentCard>
```

`ComponentCard` and `FileSource` are already registered in `src/components/mdx.tsx`. Register a component there only when the page renders it and it is not already registered.

Installation uses `CodeBlockTabs` for npm, pnpm, yarn, and bun. Each fence starts at column 0, with a blank line after the opening `CodeBlockTab`. An indented fence renders as plain text.

```bash
npx shadcn@latest add @nhatcapdang/{name}.json
```

```bash
pnpm dlx shadcn@latest add @nhatcapdang/{name}.json
```

```bash
yarn dlx shadcn@latest add @nhatcapdang/{name}.json
```

```bash
bunx --bun shadcn@latest add @nhatcapdang/{name}.json
```

After the tabs, state the npm dependencies, the install path `components/ui/{name}.tsx`, and any hook or CSS file that was added. Mention React 18 or 19 and Tailwind CSS v4 when the component needs them.

Usage is a short paragraph of how the control is actually triggered, taken from the component comment (pointer, keyboard, reduced motion). Then `CodeBlockTabs` with `Usage` and `Code`:

- `Usage` tab: `className="h-full bg-sidebar [&_figure]:border-none"`, then a column-0 `tsx` fence. The fence imports from `@/components/ui/{name}` and shows a realistic example of the real props. Do not copy the slide-commit `pay()` example onto another component.
- `Code` tab: `className="h-125"` and `keepMounted`, then only:

```mdx
<FileSource path="src/components/ui/{section}/{name}.tsx" />
```

`keepMounted` is required. Without it the tab unmounts `FileSource` on every visit, the source is fetched again, and the panel jumps back to the spinner.

Props is a table with the columns `Prop`, `Type`, `Default`, and `What it does`. Read the exported props interface and the default parameter values. Use `—` when a prop has no default. Escape `|` inside types. When the component forwards a ref, say which element receives it in the sentence above the table.

When the component has subcomponents, add a `###` section and the same props table for each part that has its own props. Use the public name: `### FluidTabs.List` for a compound part, or `### StepperItem` for a named export. Skip a part that only forwards `children` or `className`. Follow the Fluid Tabs tables in `content/docs/navigation/fluid-tabs.mdx`.

## Check

After the files are in place:

1. `yarn shadcn registry validate ./registry.json`
2. `yarn typecheck`
3. Confirm `/r/{name}.json` and the docs page return 200.
4. Open the docs page in the browser. Check the preview, the install command, the Code tab, and the customize dialog when the preview has controls.
