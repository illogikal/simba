import { describe, expect, test } from "bun:test";
import { tabStop } from "../src/lib/tab-stop";

// An element as far as tabStop needs one: its attributes.
function element(tabindex?: string) {
	const attrs = new Map<string, string>(tabindex === undefined ? [] : [["tabindex", tabindex]]);
	return {
		getAttribute: (name: string) => attrs.get(name) ?? null,
		setAttribute: (name: string, value: string) => attrs.set(name, value),
		hasAttribute: (name: string) => attrs.has(name),
		removeAttribute: (name: string) => attrs.delete(name),
	} as unknown as Element;
}

describe("tabStop", () => {
	test("on is tabindex 0; off is no tabindex at all, not -1 and not 0", () => {
		const off = element("-1"); // what a tag binds for off
		tabStop(off, false);
		expect(off.hasAttribute("tabindex")).toBe(false);
		const on = element();
		tabStop(on, true);
		expect(on.getAttribute("tabindex")).toBe("0");
		tabStop(on, false);
		expect(on.getAttribute("tabindex")).toBeNull();
	});

	test("leaves nothing to do alone, and ignores what isn't an element", () => {
		const already = element("0");
		tabStop(already, true);
		expect(already.getAttribute("tabindex")).toBe("0");
		expect(() => tabStop(null, true)).not.toThrow();
		expect(() => tabStop({} as Element, false)).not.toThrow();
	});
});
