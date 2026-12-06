// Types for imports that TypeScript can't see on its own.

// The docs site's Imba modules imported from TypeScript (compiled by tools/imba-plugin.ts), typed
// loosely. The component library has generated types instead (`bun run types`).
declare module "*.imba" {
	export const grammar: any;
	export const configuration: any;
	export const theme: { toMonaco(): any };
}

declare module "imba/compiler" {
	export function compile(source: string, options: Record<string, unknown>): any;
}

// The core editor without the bundled language services; same API as "monaco-editor".
declare module "monaco-editor/esm/vs/editor/edcore.main.js" {
	export * from "monaco-editor";
}
