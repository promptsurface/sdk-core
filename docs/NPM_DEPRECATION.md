# Deprecating `@doclight/core` (prepared, not run)

Run this only after `@promptsurface/core` is published and installs cleanly. Requires an npm
account with publish rights on the `@doclight` scope and 2FA.

```bash
npm deprecate "@doclight/core@*" "Renamed to @promptsurface/core. Install @promptsurface/core instead: https://www.npmjs.com/package/@promptsurface/core"
```

Check afterwards:

```bash
npm view @doclight/core deprecated
```

Do not unpublish `@doclight/core`: existing lockfiles still resolve it.
