// The Runtime as a Node or Bun process reaches it: spawn `alwith-runtime --listen stdio://`
// and speak frames over its pipes. This is what a headless host (a connector, a script, a
// module written in TypeScript) uses; a Tauri app uses the `./tauri` port instead.
export { engineFromManifest, ProcessRuntimeClient } from "./process-runtime-client"
export type { ProcessExit, ProcessRuntimeOptions, ProviderAdapter, RuntimeEngineSpec } from "./process-runtime-client"
export { startTestRuntime } from "./test-runtime"
export type { TestRuntimeOptions } from "./test-runtime"
