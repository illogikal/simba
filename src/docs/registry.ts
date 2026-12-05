/**
 * Every documented component. Add a component's doc spec here and it gets a page at
 * /components/<id> and an entry in the sidebar.
 */
import { buttonDocs } from "../components/button/button.docs";
import type { DocSpec } from "./spec";

export const docs: DocSpec[] = [buttonDocs];

export function findDoc(id: string): DocSpec | undefined {
	return docs.find((doc) => doc.id === id);
}

/** "/components/button" → the button spec */
export function docForPath(path: string): DocSpec | undefined {
	const match = /^\/components\/([\w-]+)\/?$/.exec(path);
	return match ? findDoc(match[1]!) : undefined;
}
