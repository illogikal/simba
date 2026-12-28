/**
 * The animated spinners, as the `spinners` icon pack: 46 from svg-spinners (Utkarsh Verma) and
 * 12 from SVG Loaders (Sam Herbert), both MIT, in their SMIL form — the animation is in the
 * SVG itself, so nothing else has to load. Loading registers the pack the first time a
 * `spinner` is asked for (it is a chunk of its own, about the size of a small image), and
 * `<Icon name='spinners:ring-resize'>` works once it is.
 *
 *   import { registerSpinners, SPINNER_NAMES } from 'simba/spinners'
 *
 * The drawings are cut down to drawing and SMIL elements and take the text's color
 * (tools/spinners.ts writes spinners.generated.ts). Each Icon gives its copy's ids a prefix of
 * its own (`scopeIds`), timings like `begin="spinner_qFRN.end"` included, so two of the same
 * spinner on a page neither share ids nor start each other.
 */
import { getIconPack, type IconPack, inlineIconPack, registerIconPack } from "./icon-packs";
import { SPINNERS } from "./spinners.generated";

export { SPINNER_NAMES, type SpinnerName } from "./spinners.generated";

export const SPINNER_PACK = "spinners";

export function spinnerPack(): IconPack {
	return inlineIconPack({ name: SPINNER_PACK, icons: SPINNERS });
}

/** Registers the `spinners` pack, once. */
export function registerSpinners(): void {
	if (!getIconPack(SPINNER_PACK)) registerIconPack(spinnerPack());
}
