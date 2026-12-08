import { describe, expect, test } from "bun:test";
import { storeWarnings } from "../src/lib/store-tag";
import * as fixture from "./server-render.imba";

// the fixture is Imba: no types for it
const { renderAll } = fixture as unknown as { renderAll(): string };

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
		expect(html).toContain('<span class="isn-Button-status" role="status">');
		// its icon is decorative, the spinner and the ProgressCircle are progress bars
		expect(html).toContain('aria-hidden="true"');
		expect(html).toContain(
			'role="progressbar" aria-label="Loading…" aria-valuemin="0" aria-valuemax="100" aria-valuenow="40"',
		);
		// a null value leaves the attribute out rather than writing "null"
		expect(html).not.toContain('"null"');
	});
});
