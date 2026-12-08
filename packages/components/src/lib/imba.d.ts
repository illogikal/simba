// The part of Imba's runtime that TypeScript code here uses (Imba ships no types).
declare module "imba" {
	/** The DOM's Element class: the browser's in a browser, Imba's own on a server. */
	export const Element: { prototype: object } | undefined;
}
