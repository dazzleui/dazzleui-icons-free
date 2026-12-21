[![Dazzle UI Free v1.6 — 1,718 Linear SVG icons for React and TypeScript](https://raw.githubusercontent.com/dazzleui/dazzleui-icons-free/main/showcase.png)](https://dazzleui.pro/icons?access=free&utm_source=github_npm&utm_medium=readme&utm_campaign=icons_free_v1_6&utm_content=showcase)

# Dazzle UI Icons Free · React + TypeScript

Use **1,718 Linear icons across 31 categories** in personal, non-commercial React projects. Each icon renders an inline SVG. No icon font, CSS setup or provider required.

[Search free icons](https://dazzleui.pro/icons?access=free&utm_source=github_npm&utm_medium=readme&utm_campaign=icons_free_v1_6&utm_content=library) · [React docs](https://dazzleui.pro/docs/react?utm_source=github_npm&utm_medium=readme&utm_campaign=icons_free_v1_6&utm_content=docs) · [Get the Free Figma file](https://dazzleui.gumroad.com/l/dazzleiconsfree) · [Compare Pro plans](https://dazzleui.pro/pricing?utm_source=github_npm&utm_medium=readme&utm_campaign=icons_free_v1_6&utm_content=top)

## Install

Choose one command in a React 18+ project:

```sh
npm install @dazzleui/icons-free
# or
pnpm add @dazzleui/icons-free
# or
yarn add @dazzleui/icons-free
```

## Put an icon in a button

Import once per file. Use a dot and the component name to match the snippets in the library.

```jsx
import * as Icon from "@dazzleui/icons-free";

export default function Toolbar() {
  return (
    <nav aria-label="Main">
      <a href="/" aria-label="Home"><Icon.Home aria-hidden="true" /></a>
      <button type="button">
        <Icon.Search size={20} color="#8952ff" aria-hidden="true" />
        Search
      </button>
    </nav>
  );
}
```

Short names default to `size={24}` and inherit the text color. Set `size` for both dimensions or pass standard SVG props such as `width`, `height` and `className`. Existing long names such as `LinearTimeBell` still accept SVG props.

## TypeScript

For a small, typed set of icons, import only the names you need. Avoid looking up arbitrary strings on the entire package namespace: it can pull every icon into your build.

```tsx
import { Bell, Heart } from "@dazzleui/icons-free";

const icons = { alerts: Bell, favorites: Heart };
type Props = { name: keyof typeof icons; label: string; size?: number };

export function StatusIcon({ name, label, size = 20 }: Props) {
  const Symbol = icons[name];
  return <Symbol size={size} role="img" aria-label={label} />;
}
```

## Smart Search · optional JSON

Building a picker? Load `@dazzleui/icons-free/catalog.json` only where you search. The React entry point does not import it. Each row includes the icon name, short component name, all export names, aliases, category, keywords, supported styles and a link to its detail page.

```js
import catalog from "@dazzleui/icons-free/catalog.json" with { type: "json" };

const query = "home";
const matches = catalog.filter(({ name, component, aliases, keywords, category }) =>
  [name, component, ...aliases, ...keywords, category].some(term =>
    term.toLowerCase().includes(query.toLowerCase())
  )
);
console.log(matches.map(({ component, url }) => ({ component, url })));
```

Use a runtime that supports JSON import attributes, or `require("@dazzleui/icons-free/catalog.json")` in CommonJS. In TypeScript, enable `resolveJsonModule` for JSON imports.

## Free or Pro?

| | Free | Pro |
| --- | --- | --- |
| Icons | 1,718 Linear icons | 10,527 variants across 2,634 families |
| Styles | Linear | Linear, Solid, Duotone and Monochrome |
| Usage | Personal, non-commercial projects | Commercial and client projects under your plan |
| React | Public npm package | Separate authenticated package |
| Figma | Free file | Full library |

Building a product for a client or need more styles? [Explore Pro licenses](https://dazzleui.pro/pricing?utm_source=github_npm&utm_medium=readme&utm_campaign=icons_free_v1_6&utm_content=comparison) for individuals, teams of up to six, and organizations. Installing Free does not unlock paid components.

## License and support

Free is for **personal, non-commercial use only**. Do not resell or redistribute the original files. Read the [Free license](https://github.com/dazzleui/dazzleui-icons-free/blob/main/LICENSE) and [Dazzle UI terms](https://dazzleui.pro/license?utm_source=github_npm&utm_medium=readme&utm_campaign=icons_free_v1_6&utm_content=terms).

[Report an issue](https://github.com/dazzleui/dazzleui-icons-free/issues) · [hello@dazzleui.pro](mailto:hello@dazzleui.pro)
