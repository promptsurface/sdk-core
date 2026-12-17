import { describe, expect, it } from "vitest"
import * as core from "./index"

describe("pre-rename (Doclight) names", () => {
  it("are the same values as the PromptSurface names", () => {
    expect(core.Doclight).toBe(core.PromptSurface)
    expect(core.DOCLIGHT_EVENT_TYPES).toBe(core.PROMPTSURFACE_EVENT_TYPES)
    expect(core.doclightEventSchema).toBe(core.promptSurfaceEventSchema)
    expect(core.doclightEventTypeSchema).toBe(core.promptSurfaceEventTypeSchema)
    expect(core.doclightEventOpenApiSchema).toBe(core.promptSurfaceEventOpenApiSchema)
    expect(core.doclightConfigSchema).toBe(core.promptSurfaceConfigSchema)
  })

  it("old class name still constructs a working client", () => {
    const client = new core.Doclight({ apiKey: "ps_test_key", projectId: "1", transport: new core.NoopTransport() } as never)
    expect(client).toBeInstanceOf(core.PromptSurface)
  })

  it("default ingest endpoint is the PromptSurface ingest host", () => {
    expect(core.DEFAULT_INGEST_ENDPOINT).toBe("https://ingest.promptsurface.com")
  })
})
