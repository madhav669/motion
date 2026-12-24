// Re-export everything from framer-motion.
//
// `motion`, `Reorder`, `preloadFeatures`, and `m` are explicit named
// re-exports from dedicated entries so IDEs auto-import them (see #3432)
// without duplicating the `"framer-motion"` wildcard source (which caused
// Next.js Turbopack to OOM during module-graph analysis in #3741) and
// without a local `import * as fm` namespace binding (which forces webpack
// and Rolldown with `strictExecutionOrder` to retain the full namespace,
// including drag/layout code, on startup — see #4197).
// Named exports shadow the wildcard per the ES spec.

/**
 * `motion` components have animations and gestures from the start, and
 * fetch their layout and drag code the first time a component needs it.
 */
export { motion, preloadFeatures, Reorder } from "framer-motion/async"
export { m } from "framer-motion/m"

export * from "framer-motion"
