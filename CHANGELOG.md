## Unreleased

## 0.2.0

### Minor Changes

- e3f927b: Renamed from `@doclight/core` to `@promptsurface/core` (Doclight is now PromptSurface). The old export names (`Doclight`, `DoclightConfig`, `doclightEventSchema` and the rest) still work as deprecated aliases. The default ingest endpoint is now `https://ingest.promptsurface.com`; the old host keeps being served.

- Migrate release management from Changesets to Release Please; add `scripts/release-guard.mjs` and `pnpm release:check`.
- Add `pnpm verify:package` packed-artifact validation and `docs/RELEASING.md`; fix repository metadata to `doclight-lab/sdk-core`.
- Add `website_request` event type, sanitizer and fixtures.
- Fix `generate:openapi` output path.
- Regenerate OpenAPI with structural website_request variants; add `Doclight.trackWebsiteRequest`, session-less `track("website_request")`, `baseUrl` for relative URLs, IP-host rejection, and redaction of nested/schema-bound website fields.
