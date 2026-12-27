/**
 * Whether an element is a stop for the Tab key: on, `tabindex="0"`; off, no `tabindex` at all,
 * so it is neither reached by Tab nor focused by a click.
 *
 * Imba sets `tabIndex` as a property, and a property set to null reads as 0, so
 * `tabIndex=(on ? 0 : null)` put the element in the tab order either way. A tag binds
 * `tabIndex=(on ? 0 : -1)` (right for a server render, where nothing runs afterwards) and calls
 * this from `rendered`, which takes the -1 away in the browser.
 *
 *   def rendered
 *       tabStop(self, store.selectable)
 */
export function tabStop(el: Element | null | undefined, on: boolean): void {
	if (!el || typeof el.getAttribute !== "function") return;
	if (on) {
		if (el.getAttribute("tabindex") !== "0") el.setAttribute("tabindex", "0");
	} else if (el.hasAttribute("tabindex")) el.removeAttribute("tabindex");
}
