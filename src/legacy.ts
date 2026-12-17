/**
 * Pre-rename (Doclight) names, kept so code written against `@doclight/core`
 * keeps compiling after switching the import to `@promptsurface/core`.
 * Each one is the same value or type as its PromptSurface name.
 * They will be removed in a future major version.
 */
import { PromptSurface } from "./client"
import type { PromptSurfaceConfig, PromptSurfaceStats } from "./client"
import {
  PROMPTSURFACE_EVENT_TYPES,
  promptSurfaceConfigSchema,
  promptSurfaceEventOpenApiSchema,
  promptSurfaceEventSchema,
  promptSurfaceEventTypeSchema,
} from "./schema"
import type {
  PromptSurfaceConfigInput,
  PromptSurfaceEvent,
  PromptSurfaceEventType,
  ResolvedPromptSurfaceConfig,
} from "./schema"

/** @deprecated Renamed to {@link PromptSurface}. */
export const Doclight = PromptSurface
/** @deprecated Renamed to {@link PromptSurface}. */
export type Doclight = PromptSurface
/** @deprecated Renamed to {@link PromptSurfaceConfig}. */
export type DoclightConfig = PromptSurfaceConfig
/** @deprecated Renamed to {@link PromptSurfaceStats}. */
export type DoclightStats = PromptSurfaceStats
/** @deprecated Renamed to {@link PROMPTSURFACE_EVENT_TYPES}. */
export const DOCLIGHT_EVENT_TYPES = PROMPTSURFACE_EVENT_TYPES
/** @deprecated Renamed to {@link promptSurfaceEventTypeSchema}. */
export const doclightEventTypeSchema = promptSurfaceEventTypeSchema
/** @deprecated Renamed to {@link promptSurfaceEventSchema}. */
export const doclightEventSchema = promptSurfaceEventSchema
/** @deprecated Renamed to {@link promptSurfaceEventOpenApiSchema}. */
export const doclightEventOpenApiSchema = promptSurfaceEventOpenApiSchema
/** @deprecated Renamed to {@link promptSurfaceConfigSchema}. */
export const doclightConfigSchema = promptSurfaceConfigSchema
/** @deprecated Renamed to {@link PromptSurfaceEvent}. */
export type DoclightEvent = PromptSurfaceEvent
/** @deprecated Renamed to {@link PromptSurfaceEventType}. */
export type DoclightEventType = PromptSurfaceEventType
/** @deprecated Renamed to {@link PromptSurfaceConfigInput}. */
export type DoclightConfigInput = PromptSurfaceConfigInput
/** @deprecated Renamed to {@link ResolvedPromptSurfaceConfig}. */
export type ResolvedDoclightConfig = ResolvedPromptSurfaceConfig
