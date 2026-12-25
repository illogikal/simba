/**
 * What every overlay in the library shares: the native popover, and where it goes.
 *
 * A menu, a combo box's list and a date picker's calendar are the same thing wearing different
 * clothes — something that hangs off a trigger, sits above everything else on the page, and
 * shuts when you press elsewhere. Each used to carry its own copy of that, and the copies had
 * drifted: three spellings of the same placement maths, one of them clamping against the
 * field's width instead of the popup's, and a bug that was in all three at once (see
 * `popover.styles.imba`). This is the one copy.
 *
 * The browser's own popover is what puts them in the top layer, so no parent's `overflow`,
 * `z-index` or `clip` can cut an open menu in half. The price is that the top layer has no
 * anchor: the element is taken out of the flow and has to be told where to be, in viewport
 * coordinates, every time anything moves. That is what `placePopover` is for.
 */

/** The breathing room between a trigger and the thing hanging off it. */
export const POPOVER_GAP = 4;

/** Which edge of the trigger the popup lines up with. */
export type PopoverAlign = "start" | "end";

/** Which side of the trigger the popup hangs off. */
export type PopoverSide = "bottom" | "top" | "start" | "end";

export type PlacePopoverOptions = {
	/** what the popup hangs off — the field, the button, the whole control */
	anchor: HTMLElement;
	/** the popover element itself */
	popup: HTMLElement;
	/** space between the two; defaults to `POPOVER_GAP` */
	gap?: number;
	/** which side it hangs off; defaults to below, flipping above when there is no room */
	side?: PopoverSide;
	/** which edge they line up on; defaults to the start edge */
	align?: PopoverAlign;
	/** centre it on the anchor instead, on whichever axis `align` is not the one in use */
	centered?: boolean;
	/** the popup takes the anchor's width exactly (a combo box's list under its field) */
	matchWidth?: boolean;
	/** the popup is never narrower than the anchor (a menu under its button) */
	minWidth?: boolean;
};

/**
 * `popover` is an attribute the browser acts on rather than a prop of ours, and it has to be
 * set before anything is shown: a control whose store opens it on the very first render would
 * otherwise call `showPopover` on an element the browser does not yet count as a popover.
 *
 * It is `manual` rather than `auto` because these are not light-dismiss popovers in the
 * browser's sense — each component shuts its own on a press outside, on Escape and on Tab, and
 * `auto` would also close any popover above it in the stack, which is wrong for a menu opened
 * from inside a dialog.
 */
export function asPopover(popup: HTMLElement | null | undefined): void {
	if (popup && !popup.hasAttribute("popover")) popup.setAttribute("popover", "manual");
}

/** Whether the browser currently has this element in the top layer. */
export function isPopoverOpen(popup: HTMLElement | null | undefined): boolean {
	return !!popup?.matches(":popover-open");
}

/** The class the animation hangs off; Spectrum's own name for the same state. */
const OPEN = "is-open";

/** Worn for the instant the popup is being put in place, to keep that from animating. */
const PLACING = "is-placing";

/** Popups part-way through going away, so a reopen can catch them before they do. */
const leaving = new WeakMap<HTMLElement, ReturnType<typeof setTimeout>>();

function stopLeaving(popup: HTMLElement): void {
	const pending = leaving.get(popup);
	if (pending === undefined) return;
	clearTimeout(pending);
	leaving.delete(popup);
}

/** How long the popup says it takes to go, from whatever the CSS and its `--mod-` hooks say. */
export function exitMs(popup: HTMLElement): number {
	const declared = getComputedStyle(popup).transitionDuration;
	const longest = declared
		.split(",")
		.map((part) => {
			const text = part.trim();
			const value = Number.parseFloat(text);
			if (Number.isNaN(value)) return 0;
			return text.endsWith("ms") ? value : value * 1000;
		})
		.reduce((most, one) => Math.max(most, one), 0);
	// a duration under a frame is reduced motion, or no animation at all: do not wait for it
	return longest > 16 ? longest : 0;
}

/**
 * Show it, if it is not already showing, and let it animate in.
 *
 * `place` runs in the middle, and that is the whole reason it is an argument rather than
 * something the caller does afterwards. A popup has no size until it is shown, so it cannot be
 * placed before `showPopover`; but it has to be placed before the open class goes on, because
 * placing it is what decides which way the entry slides — placed afterwards, the popup would
 * already be travelling the wrong way for a calendar that flipped above its field.
 *
 * The class goes on last, after the popup is displayed, placed, and its closed state has been
 * read, or the browser has no previous value to animate from and the popup simply appears.
 * Reading the layout is what settles it — a frame's delay would do the same, but it would also
 * show the reader one frame of an unplaced popup.
 *
 * Guarded both ways: `showPopover` throws if the element is already open, and the store and
 * the browser can disagree for a frame.
 */
export function openPopover(popup: HTMLElement | null | undefined, place?: () => void): void {
	if (!popup) return;
	asPopover(popup);
	stopLeaving(popup);
	if (!isPopoverOpen(popup)) popup.showPopover();
	// placed with transitions held off, so landing on a side is not itself an animation
	popup.classList.add(PLACING);
	place?.();
	popup.getBoundingClientRect();
	popup.classList.remove(PLACING);
	popup.getBoundingClientRect();
	popup.classList.add(OPEN);
}

/**
 * Take it away, letting it animate out first.
 *
 * The popover itself is hidden once the animation has had its time, because hiding it is what
 * sets `display: none` and there is nothing to watch after that. Called again while that is
 * pending, this does nothing rather than starting a second timer; `openPopover` cancels it.
 */
export function closePopover(popup: HTMLElement | null | undefined): void {
	if (!popup || !isPopoverOpen(popup)) return;
	if (leaving.has(popup)) return;
	popup.classList.remove(OPEN);
	popup.classList.remove(PLACING);
	const ms = exitMs(popup);
	if (ms === 0) {
		popup.hidePopover();
		return;
	}
	leaving.set(
		popup,
		setTimeout(() => {
			leaving.delete(popup);
			// the control may have been taken off the page while it was going
			if (popup.isConnected && isPopoverOpen(popup)) popup.hidePopover();
		}, ms),
	);
}

/**
 * Put the popup where it belongs, in viewport coordinates.
 *
 * It hangs below the anchor, and flips above only when there is not room below *and* there is
 * more room above — so a field near the bottom of a long page opens upwards, but one with a
 * little room below still opens the way the reader expects. Whichever way it goes it is then
 * clamped inside the viewport, because half a menu off the edge of the screen is worse than a
 * menu slightly out of line.
 *
 * This reads the popup's rendered size, so call it *after* the popup is open, and again on
 * resize and on scroll — a scroll anywhere can move the anchor out from under its popup.
 */
export function placePopover(options: PlacePopoverOptions): void {
	const {
		anchor,
		popup,
		side = "bottom",
		align = "start",
		centered = false,
		matchWidth = false,
		minWidth = false,
	} = options;
	if (!anchor || !popup) return;
	const gap = options.gap ?? POPOVER_GAP;

	// the anchor's width is wanted before measuring the popup, since setting it resizes the popup
	const trigger = anchor.getBoundingClientRect();
	if (matchWidth) popup.style.width = `${Math.round(trigger.width)}px`;
	if (minWidth) popup.style.minWidth = `${Math.round(trigger.width)}px`;

	const box = popup.getBoundingClientRect();
	// in a right-to-left page the start edge is the right-hand one, and a popover on the
	// "start" side of its anchor is the one to its right
	const rtl = getComputedStyle(anchor).direction === "rtl";
	const sideways = side === "start" || side === "end";

	/** keep a coordinate inside the viewport, whichever axis it is on */
	const clamp = (value: number, length: number, room: number) =>
		Math.min(Math.max(gap, value), Math.max(gap, room - length - gap));

	let top: number;
	let left: number;
	let landed: string;

	if (sideways) {
		// left or right of the anchor, flipping to the other side only when this one has no
		// room and the other has more
		const wantsRight = side === "end" ? !rtl : rtl;
		const roomRight = window.innerWidth - trigger.right - gap;
		const roomLeft = trigger.left - gap;
		const right = wantsRight
			? roomRight >= box.width || roomRight >= roomLeft
			: !(roomLeft >= box.width || roomLeft >= roomRight);
		left = right ? trigger.right + gap : Math.max(gap, trigger.left - gap - box.width);
		const edge = centered
			? trigger.top + (trigger.height - box.height) / 2
			: align === "end"
				? trigger.bottom - box.height
				: trigger.top;
		top = clamp(edge, box.height, window.innerHeight);
		landed = right ? "end" : "start";
	} else {
		// below the anchor, flipping above only when there is not room below *and* there is
		// more room above — so a field near the bottom of a long page opens upwards, but one
		// with a little room below still opens the way the reader expects
		const wantsDown = side !== "top";
		const below = window.innerHeight - trigger.bottom - gap;
		const above = trigger.top - gap;
		const drop = wantsDown ? below >= box.height || below >= above : !(above >= box.height || above >= below);
		// Clamped on this axis too, not just across it. When the popup is taller than the room on
		// either side — a 355px color card in a 420px window — flipping cannot help, and without
		// this the card simply hung 165px off the bottom of the screen. Sliding it up until it
		// fits means it overlaps its trigger, which is the trade this function already states it
		// makes: half a menu off the edge is worse than a menu slightly out of line.
		top = clamp(drop ? trigger.bottom + gap : trigger.top - gap - box.height, box.height, window.innerHeight);
		const edge = centered
			? trigger.left + (trigger.width - box.width) / 2
			: align === "end"
				? trigger.right - box.width
				: trigger.left;
		left = clamp(edge, box.width, window.innerWidth);
		landed = drop ? "bottom" : "top";
	}

	popup.style.top = `${Math.round(top)}px`;
	popup.style.left = `${Math.round(left)}px`;
	// which way the entry animation travels, so the popup comes out of its trigger either way
	popup.dataset.side = landed;
}
