/**
 * Every documented component: each folder in src/components gets a page at /components/<id>
 * and an entry in the sidebar. The list is generated (`bun run registry`); a component's spec
 * (and its preview tag, see component-loader.imba) loads when its page opens, so the site's
 * first download doesn't grow with every component.
 */
import { docIds, docLoaders } from "../components/docs.generated";
import type { DocSpec } from "./spec";

export { docIds };

const loaded = new Map<string, DocSpec>();

/** The spec, if it has loaded already. */
export function loadedDoc(id: string): DocSpec | undefined {
	return loaded.get(id);
}

/** The spec of a component, loaded once; undefined for an id that isn't a component. */
export async function loadDoc(id: string): Promise<DocSpec | undefined> {
	const load = docLoaders[id];
	if (!load) return undefined;
	const spec = loaded.get(id) ?? (await load());
	loaded.set(id, spec);
	return spec;
}

/** Every spec, in sidebar order (the preview page, and the tests). */
export async function loadAllDocs(): Promise<DocSpec[]> {
	return (await Promise.all(docIds.map(loadDoc))) as DocSpec[];
}

/** "/components/button" → "button"; undefined for any other path. */
export function docIdForPath(path: string): string | undefined {
	const id = /^\/components\/([\w-]+)\/?$/.exec(path)?.[1];
	return id && docIds.includes(id) ? id : undefined;
}
