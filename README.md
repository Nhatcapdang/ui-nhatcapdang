# [Nhat Cap Dang UI](https://ui.nhatcapdang.com)

Copy-paste React components built with shadcn/ui, Base UI, Tailwind CSS, and
Motion. Open source, accessible, and ready to drop into a project that already
uses the shadcn CLI.

## Documentation

Browse components and installation steps at
[ui.nhatcapdang.com/docs](https://ui.nhatcapdang.com/docs).

## Installation

Initialize shadcn/ui, then add the `@nhatcapdang` registry to `components.json`:

```json
{
  "registries": {
    "@nhatcapdang": "https://ui.nhatcapdang.com/r/{name}.json"
  }
}
```

Add a component:

```bash
npx shadcn@latest add @nhatcapdang/slide-commit
```

You can also install from the registry URL:

```bash
npx shadcn@latest add https://ui.nhatcapdang.com/r/slide-commit.json
```

The CLI writes source files into your project. There is no runtime package.

## Components

Published registry items live in [`registry.json`](./registry.json) and are
served at `https://ui.nhatcapdang.com/r/{name}.json`.

| Category   | Components                                                                 |
| ---------- | -------------------------------------------------------------------------- |
| Buttons    | Slide Commit                                                               |
| Texts      | Rotating Text, Circular Text, Highlighter, Infinite Ribbon                 |
| Navigation | Flower Menu, Fluid Tabs, Speed Dial, Smooth Tab                            |
| Scroll     | Name Reel, Scroll Reel, Swing Grid, Scroll Based Velocity                  |
| Cursors    | Trailing Image, Cursor Cards                                               |
| Footers    | Footer Marquee                                                             |
| Utilities  | Hitbox, Marquee                                                            |
| Other      | Stepper, Popover Form, Cloud Orbit                                         |

## Development

Requires Node.js 22.13+ and [Yarn](https://yarnpkg.com).

```bash
git clone https://github.com/Nhatcapdang/ui-nhatcapdang-v2.git
cd ui-nhatcapdang-v2
yarn
yarn dev
```

The docs site runs at [http://localhost:3000](http://localhost:3000). Registry
JSON is available at `/r/{name}.json`.

| Script              | Description                                      |
| ------------------- | ------------------------------------------------ |
| `yarn dev`          | Start the Next.js development server             |
| `yarn build`        | Build the production site                        |
| `yarn start`        | Serve the production build                       |
| `yarn lint`         | Run ESLint                                       |
| `yarn format`       | Format TypeScript and TSX with Prettier          |
| `yarn typecheck`    | Type-check with `tsc --noEmit`                   |
| `yarn registry:build` | Build static registry files with the shadcn CLI |

## Project structure

```text
content/docs/                 Fumadocs MDX pages
public/r/                     Built registry JSON
src/app/                      Next.js App Router, including /r registry routes
src/components/ui/            Registry components, previews, and shadcn primitives
src/hooks/                    Shared hooks shipped with registry items
src/lib/                      Utilities, i18n, and docs source
registry.json                 shadcn registry definition
components.json               shadcn/ui project config
```

Component source is grouped by section under `src/components/ui/` (for example
`src/components/ui/buttons/slide-commit.tsx`). Installed copies land at a flat
path such as `components/ui/slide-commit.tsx`. Docs previews sit next to the
component as `{name}-preview.tsx` and are not part of the registry item.

## Contributing

Please read the [contributing guide](CONTRIBUTING.md).

## License

Licensed under the [MIT license](./LICENSE).
