# Color tokens

**Source file:** `src/styles/tokens.css`  
**Tailwind bridge:** `src/app/globals.css` → `@theme inline` (`--color-*` → `bg-brand`, `text-ink`, …)

## Rebrand

Change primary brand once:

```css
:root {
  --brand: #4842a8;
}
```

Related keys: `--brand-dark`, `--brand-foreground` (text on brand buttons).

## Semantic map

| Token | Default | Tailwind utility |
|--------|---------|------------------|
| `--brand` | `#4842a8` | `bg-brand`, `text-brand`, `border-brand` |
| `--brand-foreground` | `#ffffff` | `text-brand-foreground` |
| `--accent` | `#dc2e3d` | `bg-accent`, `text-accent` |
| `--surface` | `#ffffff` | `bg-surface` |
| `--ink` | `#191919` | `text-ink` |
| `--border` | `#ececec` | `border-border` |

Do not use raw hex in `src/components/**`; use theme utilities or `var(--brand)` in rare CSS.