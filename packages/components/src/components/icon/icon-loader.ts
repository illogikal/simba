/**
 * Loading the drawings that icons are made of.
 *
 * Which drawings exist is not this file's business: icons come from packs (lib/icon-packs.ts),
 * and a pack can be Spectrum's workflow set, a company's own library, or a few marks compiled
 * into an app. What lives here is the sanitiser every pack runs its SVG through, and the
 * lookup a component calls.
 *
 * Out of the box one pack is registered, `spectrum`, which fetches Spectrum's workflow icons
 * one at a time from `/icons/<Name>.svg` — the docs server serves them, the published package
 * ships them, and `setIconBaseUrl` points them anywhere else.
 *
 * Fill attributes are removed so an icon takes `fill: currentColor` from .spectrum-Icon and
 * follows the text it sits in, in every state and theme.
 */

import {
	getIconPack,
	type IconPack,
	isIconName,
	registerIconPack,
	splitIconName,
	urlIconPack,
} from "../../lib/icon-packs";

export type { IconPack } from "../../lib/icon-packs";
export {
	defaultIconPack,
	getIconPack,
	iconPacks,
	inlineIconPack,
	isIconName,
	registerIconPack,
	setDefaultIconPack,
	spriteIconPack,
	symbolIconPack,
	unregisterIconPack,
	urlIconPack,
} from "../../lib/icon-packs";

import type { IconData } from "./icon-svg";

export type { IconData, ParseOptions } from "./icon-svg";
export { parseSvg, scopeIds } from "./icon-svg";

/** The pack an unprefixed name goes to unless an app says otherwise. */
export const SPECTRUM_PACK = "spectrum";

let spectrumBase = "/icons";

function spectrumPack(): IconPack {
	return urlIconPack({ name: SPECTRUM_PACK, baseUrl: spectrumBase });
}

registerIconPack(spectrumPack());

/**
 * Where Spectrum's workflow icons are fetched from (default "/icons").
 *
 * This is the built-in pack's own setting. An app with icons of its own registers a pack
 * instead — see lib/icon-packs.ts.
 */
export function setIconBaseUrl(url: string) {
	spectrumBase = url.replace(/\/$/, "");
	registerIconPack(spectrumPack());
}

/** Starts loading icons that will be needed soon, so they don't pop in late. */
export function preloadIcons(names: string[], size?: number): void {
	for (const name of names) void loadIcon(name, size);
}

/**
 * The drawing for `name`, from the pack its prefix names (`acme:Rocket`) or from the default
 * pack. `size` is the pixel size it will be drawn at, for a pack whose icons differ by size.
 */
export function loadIcon(name: string, size?: number): Promise<IconData | null> {
	if (!isIconName(name)) return Promise.resolve(null);
	const { pack, icon } = splitIconName(name);
	const found = getIconPack(pack);
	if (!found) return Promise.resolve(null);
	return Promise.resolve(found.load(icon, size)).catch(() => null);
}

/** Every name a pack can draw, for pickers. Defaults to the pack unprefixed names go to. */
export function loadIconNames(pack?: string): Promise<string[]> {
	const found = getIconPack(pack ?? splitIconName("").pack);
	if (!found?.names) return Promise.resolve([]);
	return Promise.resolve(found.names()).catch(() => []);
}
