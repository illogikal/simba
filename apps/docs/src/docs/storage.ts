/**
 * Where the site remembers things between visits, and how a store is kept there.
 *
 * `pageStorage()` had been written out privately in `theme-overrides.store` and in
 * `color-studio.store`, identically, which is one definition too many for something every store
 * that persists has to get right.
 */

import type { IAnyStateTreeNode } from "mobx-state-tree";
import { onSnapshot } from "mobx-state-tree";

/** The browser's own storage, or null where there isn't one: a server render, a sandboxed frame. */
export function pageStorage(): Storage | null {
	try {
		return globalThis.localStorage ?? null;
	} catch {
		// reading it can throw outright, not just return null, when storage is blocked
		return null;
	}
}

/** What `keep` needs of a storage, so a test can pass a plain object. */
export interface Keeper {
	getItem(key: string): string | null;
	setItem(key: string, value: string): void;
}

/** Whatever was saved under `key`, or null — a missing item, unreadable storage, or broken JSON. */
export function read<T>(storage: Keeper | null, key: string): T | null {
	try {
		const held = storage?.getItem(key);
		return held ? (JSON.parse(held) as T) : null;
	} catch {
		return null;
	}
}

/**
 * Writes a node's snapshot to `key` whenever it changes, and returns the function that stops.
 *
 * **One watcher per slice, never one over the whole tree.** A watcher on the root fires for every
 * change anywhere in it and serialises all of it: a keystroke in the sidebar filter would write
 * out the themes, the palette and — once the languages are in the store — a quarter of a megabyte
 * of translations. Watching each slice separately means a change only pays for its own slice.
 *
 * Storage that is full or blocked is passed over rather than thrown: what the page shows is right
 * either way, and the next visit simply starts from the defaults.
 */
export function keep(
	node: IAnyStateTreeNode,
	storage: Keeper | null,
	key: string,
	after?: () => void,
	/**
	 * What to write, when it is not the snapshot itself. For a slice that took over a key some
	 * other store already wrote to, in a shape of its own: the palette was a bare array of colors
	 * under `simba:palette` before it was a slice, and is still written that way so a reader who
	 * moves between builds keeps their colors either way.
	 */
	shape?: (snapshot: unknown) => unknown,
): () => void {
	return onSnapshot(node, (snapshot) => {
		try {
			storage?.setItem(key, JSON.stringify(shape ? shape(snapshot) : snapshot));
		} catch {
			// full, or blocked: nothing to do about it here
		}
		after?.();
	});
}
