import { describe, expect, test } from "bun:test";
import { storeWarnings } from "../src/lib/store-tag";
import * as fixture from "./server-render.imba";

// the fixture is Imba: no types for it
const { renderAll, renderSlotted, renderFieldHelp } = fixture as unknown as {
	renderAll(): string;
	renderSlotted(): string;
	renderFieldHelp(): string;
};

storeWarnings.enabled = false;

describe("server rendering (no DOM)", () => {
	test("every component renders to HTML without touching the DOM", () => {
		const html = renderAll();
		expect(html).toContain('class="spectrum-Button');
		expect(html).toContain("spectrum-Icon");
		expect(html).toContain("transform: rotate(144deg)");
	});

	test("keeps roles and ARIA attributes, and the Button's pass-through ones", () => {
		const html = renderAll();
		// the pending Button
		expect(html).toContain('aria-busy="true"');
		expect(html).toContain('aria-label="Save pending"');
		expect(html).toContain('aria-expanded="true"');
		expect(html).toContain('<span class="spectrum-Button-status" role="status">');
		// its icon is decorative, the spinner and the ProgressCircle are progress bars
		expect(html).toContain('aria-hidden="true"');
		expect(html).toContain(
			'role="progressbar" aria-label="Loading…" aria-valuemin="0" aria-valuemax="100" aria-valuenow="40"',
		);
		// a null value leaves the attribute out rather than writing "null"
		expect(html).not.toContain('"null"');
	});
});

describe("a slot passed on to a component inside another one", () => {
	test("the app's drawing reaches the drop zone's illustrated message, and replaces the built-in one", () => {
		const html = renderSlotted();
		expect(html).toContain("app-drawing");
		// the app's drawing is inside the message, not beside it
		const message = html.slice(html.indexOf("spectrum-IllustratedMessage"));
		expect(message.slice(0, message.indexOf("spectrum-IllustratedMessage-heading"))).toContain("app-drawing");
		// and the built-in upload drawing is not drawn as well
		expect(html.split("spectrum-Illustration").length - 1).toBe(1);
	});

	test("a message left to itself draws the built-in illustration", () => {
		const html = renderSlotted();
		expect(html).toContain("spectrum-Illustration");
		// the Spectrum class is on the <svg> itself, which is what carries the drawing's size:
		// on the wrapper instead, the svg has a viewBox and no size at all and comes out 0x0
		expect(html).toMatch(/<svg[^>]*class="[^"]*spectrum-IllustratedMessage-illustration/);
		// the drawing carries the size Adobe drew it at, which is what gives it a size at all
		expect(html).toMatch(/<svg[^>]*width="[\d.]+"[^>]*height="[\d.]+"/);
		// and its shapes are real elements: markup set through innerHTML never reaches a page
		// rendered on a server
		expect(html).toMatch(/<path d="[^"]+" fill="none" stroke="currentColor"/);
	});
});

describe("a field's contextual help (the `contextualHelp` slot)", () => {
	test("comes after the label, outside it, and the label keeps its words", () => {
		const html = renderFieldHelp();
		const fields: Array<[string, string]> = [
			["app-help-field", "Email"],
			["app-help-picker", "Country"],
		];
		for (const [cls, name] of fields) {
			const at = html.indexOf(cls);
			expect(at).toBeGreaterThan(0);
			const before = html.slice(0, at);
			// the label is closed before the help starts: the help isn't part of the field's name
			const label = before.lastIndexOf("<label");
			expect(before.indexOf("</label>", label)).toBeGreaterThan(label);
			expect(before.slice(label)).toContain(name);
			// and it sits in the help wrapper, which the field marks filled
			const wrapper = before.lastIndexOf('<span class="isn-FieldLabel-help');
			expect(wrapper).toBeGreaterThan(label);
			expect(before.slice(wrapper)).toContain("is-filled");
			expect(before.slice(wrapper)).not.toContain("</span>");
			// label and help share a row, marked as having help (a row with a box only then)
			// (a FieldLabel is its own row; Picker, ComboBox and Search wrap theirs in a span)
			const row = Math.max(
				before.lastIndexOf('<span class="isn-FieldLabel-row'),
				before.lastIndexOf("spectrum-FieldLabel-host"),
			);
			expect(row).toBeGreaterThan(-1);
			expect(row).toBeLessThan(label);
			expect(before.slice(row, label)).toContain("isn-FieldLabel--withHelp");
		}
	});

	test("a label without help still has its (empty) wrapper, which CSS hides", () => {
		const html = renderFieldHelp();
		const plain = html.slice(html.lastIndexOf("<label", html.indexOf("Plain")));
		expect(plain).toContain('class="isn-FieldLabel-help');
		expect(plain).not.toContain("is-filled");
		expect(plain).not.toContain("withHelp");
	});
});
