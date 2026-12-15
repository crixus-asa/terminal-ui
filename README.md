# @crix/terminal-ui

A small React UI library for dark, information-dense interfaces with a modern-terminal visual identity: crisp borders, selective clipped corners, compact metadata, and restrained accents.

## Source ownership

This package repository is the canonical source for `@crix/terminal-ui`. Crix's Toolbox mounts it as the `packages/terminal-ui` Git submodule. Other projects should consume a versioned Git release or pin this repository as a submodule; any vendored copy is an installation artifact, not a separate source of truth. Edit `src/` here. `dist/` is generated output.

Keep reusable controls and patterns in this package. Keep application features, product terminology, and product-specific layouts in the consuming application. Add a primitive here when it is reusable across products; compose product-specific controls from these primitives in the app that owns the feature.

## Compatibility

- React `^18.2.0` and `^19.0.0`.
- Tailwind CSS `^4.1.0` for the theme entry used by Tailwind apps.
- TypeScript declarations are emitted with the package build.
- Radix UI, Lucide, `class-variance-authority`, `clsx`, `tailwind-merge`, `react-hook-form`, and Sonner are peer dependencies. Consumers must provide the declared peer dependencies they use.

The package is built with the versions in its development dependencies. Keep peer ranges aligned with the React and Tailwind versions used by supported consumers.

## Install and distribute

The package is distributed from versioned Git tags:

```sh
npm install git+https://github.com/crixus-asa/terminal-ui.git#v0.1.2
```

In a JavaScript monorepo, the same repository can be pinned as a Git submodule at `packages/terminal-ui` and consumed through the workspace. Keep the submodule commit and dependency version aligned. For a release, update the package version with the intended semantic version, build the package, commit the source, and create the matching `v<version>` tag. The `prepare` lifecycle builds `dist/` for Git installs and package archives; keep `dist/` generated and untracked. Consumers update their dependency tag or submodule pointer to that release. Registry publishing is not the current release path.

## Use

Choose one base stylesheet entry for each app:

- Tailwind CSS 4 apps import `@crix/terminal-ui/theme.css` from their Tailwind stylesheet. This supplies TerminalUI tokens and component styling while the app's Tailwind build generates utilities.
- Apps that do not run Tailwind import `@crix/terminal-ui/terminal.css`. This entry includes Tailwind's theme and utilities with TerminalUI styling, but does not include Tailwind's global preflight.

Do not import both base entries in one app. Apps should load their own Tailwind v4 preflight once. `@crix/terminal-ui/themes.css` is an optional set of color presets: load it after the base entry and apply one `.terminal-theme-*` class or `data-terminal-theme` value to the app subtree.

The package root re-exports components. Keep the stylesheet import explicit; component subpath imports are also available for tree-shaking:

```tsx
import "@crix/terminal-ui/theme.css"
import { Button } from "@crix/terminal-ui/components/ui/button"
import { TerminalPanel } from "@crix/terminal-ui/components/ui/TerminalPanel"

export function Example() {
  return (
    <TerminalPanel eyebrow="SYSTEM / STATUS" title="Ready">
      <p>Package components can be composed with local product content.</p>
      <Button>Continue</Button>
    </TerminalPanel>
  )
}
```

Apps that do not run Tailwind can use the root package export with `terminal.css`:

```tsx
import "@crix/terminal-ui/terminal.css"
import { Button, TerminalPanel } from "@crix/terminal-ui"
```

The default theme is dark and terminal-inspired. Override semantic tokens in a stylesheet loaded after the selected base entry; avoid copying component CSS into the consuming app.

```css
:root {
  --terminal-color-canvas: #07101f;
  --terminal-color-surface-1: #101c2d;
  --terminal-color-surface-2: #14243a;
  --terminal-color-border: rgb(143 185 229 / 28%);
  --terminal-color-text: #eff7ff;
  --terminal-color-text-muted: #a7b6ca;
  --terminal-color-accent: #79a9ff;
  --terminal-color-highlight: #8beaff;
  --terminal-color-success: #72e6ad;
  --terminal-color-warning: #ffd985;
  --terminal-color-danger: #ff6b6b;
}
```

`--terminal-color-*` variables are the supported palette contract. The older `--surface-*`, `--accent-neon-*`, `--comp-*`, and Tailwind semantic variables remain compatibility aliases. Component variables derive from the terminal color tokens. Use `.terminal-theme` on a host element to opt into the package's font, foreground, background, and focus treatment; the package does not style `body` or apply global resets. Apps may add product-specific tokens, but should avoid redefining TerminalUI component variables globally; use a scoped theme or an app-owned wrapper for local variations.

The palette roles are canvas, surface levels 1–3, border and strong border, text/muted/subtle text, primary accent, highlight, secondary accent, focus, and success/warning/danger/info. `--terminal-font-ui`, `--terminal-font-heading`, and `--terminal-font-mono` are overridable font stacks; `--terminal-space-unit` and the three `--terminal-control-height-*` tokens establish the compact spacing and control-size base.

## Geometry and states

- Major `TerminalPanel` and dialog surfaces clip the top-left and bottom-right corners and bracket the top-right and bottom-left.
- `TerminalCornerBrackets` provides the same decorative accents for app-owned surfaces; position the host element relatively and pass `color` only when a semantic token is not appropriate.
- Buttons use a top-left clipped corner. Inputs, textareas, selects, and compact data cells use simpler rectangular geometry.
- Semantic status and danger colors are separate from the primary accent. Pair color with text, icons, or another non-color cue.
- Disabled, invalid, focus-visible, and reduced-motion states should remain explicit when adding components.
- Use the Radix `Tabs`, `TabsList`, `TabsTrigger`, and `TabsContent` exports for tab interfaces. `TabButton` is a pressed toggle button, not a complete tablist.

## Build, tests, and visual catalog

```sh
npm run build
npm test
```

To inspect the static visual catalog from the Toolbox workspace root:

```sh
npm run build --workspace @crix/terminal-ui
npm run dev -- --open /packages/terminal-ui/catalog.html
```

The catalog is a visual reference; component behavior is covered by tests and should still be validated in consuming applications.

## Contributions and releases

Add public exports in `src/index.ts`, keep component subpath exports buildable, and update this guide when the public API changes. Build before tagging a release so the source, generated output, package version, and tag agree. Consumers should update both their dependency tag and any workspace/submodule reference together.
