// Types for imports that TypeScript can't see on its own.

// Imba modules imported from TypeScript (compiled by tools/imba-plugin.ts). Their exports
// are plain JavaScript values, typed loosely here.
declare module "*.store.imba" {
	export const ButtonStore: any;
	export const IconStore: any;
	export const ProgressCircleStore: any;
	export function createButtonStore(values?: Record<string, unknown>): any;
	export function createIconStore(values?: Record<string, unknown>): any;
	export function createProgressCircleStore(values?: Record<string, unknown>): any;
	export function internal_path(href: unknown, origin?: string): string | null;
}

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
