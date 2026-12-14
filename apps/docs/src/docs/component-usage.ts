/**
 * Which components a variable reaches, for every page that lists variables.
 *
 * A component rarely names a general token directly. The button's rules say
 * `--spectrum-button-background-color-default: var(--spectrum-accent-background-color-default)`,
 * and Spectrum's own aliases add more steps on top, so the honest answer to "what does changing
 * this do?" is: every component that reads it, or reads anything that resolves to it. That is
 * what this works out — and because a component's own token sits in front of the general one,
 * the answer means "this is what the component uses unless something more specific is set".
 *
 * The scan walks every rule of every stylesheet, so it is done once and kept: component CSS
 * doesn't change while the page is open, and three pages ask the same question.
 */

import { collectVariables } from "./css-vars";
import { docIds } from "./registry";
import { componentsAffected, dependentsIndex, usageIndex } from "./theme-insight";

/** What the scanners accept: the structural shape of a stylesheet list. */
type SheetList = Parameters<typeof usageIndex>[0];

interface Index {
	usage: Map<string, Set<string>>;
	dependents: Map<string, Set<string>>;
	answers: Map<string, string[]>;
}

let index: Index | null = null;

function build(sheets: SheetList, ids: string[]): Index {
	const raw = new Map<string, string>();
	for (const item of collectVariables(sheets)) if (!raw.has(item.name)) raw.set(item.name, item.raw);
	return { usage: usageIndex(sheets, ids), dependents: dependentsIndex(raw), answers: new Map() };
}

/** The components an override of `name` would reach, sorted; empty when nothing reads it. */
export function componentsUsing(name: string, sheets?: SheetList, ids: string[] = docIds): string[] {
	// the DOM's StyleSheetList is the same shape, but TypeScript won't match it structurally
	const live = globalThis.document?.styleSheets as unknown as SheetList | undefined;
	if (!sheets && !live) return [];
	index ??= build(sheets ?? live!, ids);
	let found = index.answers.get(name);
	if (!found) {
		found = componentsAffected(name, index.usage, index.dependents);
		index.answers.set(name, found);
	}
	return found;
}

/** Drops what was scanned. For tests, and for a page that knows the stylesheets changed. */
export function forgetComponentUsage(): void {
	index = null;
}
