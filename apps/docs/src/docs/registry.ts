/**
 * Every documented component: each folder in src/components gets a page at /components/<id>
 * and an entry in the sidebar. The list is generated (`bun run registry`).
 */
import { docs } from "../components/docs.generated";
import type { DocSpec } from "./spec";

export { docs };

export function findDoc(id: string): DocSpec | undefined {
	return docs.find((doc) => doc.id === id);
}

/** "/components/button" → the button spec */
export function docForPath(path: string): DocSpec | undefined {
	const match = /^\/components\/([\w-]+)\/?$/.exec(path);
	return match ? findDoc(match[1]!) : undefined;
}
