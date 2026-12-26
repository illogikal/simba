import { describe, expect, test } from "bun:test";
// @ts-expect-error Imba module
import { createAppStore } from "../src/app.store.imba";
import { GUIDES, guideAt } from "../src/docs/guides";

describe("the site's route", () => {
	test("a component's page", () => {
		const app = createAppStore(null);
		app.route.went("/components/button");
		expect(app.route.docId).toBe("button");
		expect(app.route.guide).toBe(null);
		expect(app.route.isHome).toBe(false);
		expect(app.route.isUnknown).toBe(false);
	});

	test("a guide's page", () => {
		const app = createAppStore(null);
		app.route.went("/theme");
		expect(app.route.docId).toBe("");
		expect(app.route.guide?.key).toBe("guides.theme");
		expect(app.route.isUnknown).toBe(false);
	});

	test("home, by either spelling", () => {
		const app = createAppStore(null);
		for (const path of ["/", ""]) {
			app.route.went(path);
			expect(app.route.isHome).toBe(true);
			expect(app.route.isUnknown).toBe(false);
		}
	});

	test("somewhere that is nothing at all", () => {
		const app = createAppStore(null);
		app.route.went("/nowhere");
		expect(app.route.docId).toBe("");
		expect(app.route.guide).toBe(null);
		expect(app.route.isHome).toBe(false);
		expect(app.route.isUnknown).toBe(true);
	});

	test("nothing passed is treated as the empty path, not as the word", () => {
		const app = createAppStore(null);
		app.route.went(undefined);
		expect(app.route.path).toBe("");
		app.route.went(null);
		expect(app.route.path).toBe("");
	});

	// Every guide must be reachable: a path in the list that no loader answers would render
	// nothing, and one the store doesn't recognise would fall through to the not-found page.
	test("every guide in the list is recognised by the store", () => {
		const app = createAppStore(null);
		for (const guide of GUIDES) {
			app.route.went(guide.path);
			expect(app.route.guide?.path).toBe(guide.path);
			expect(app.route.isUnknown).toBe(false);
		}
	});
});

describe("the sidebar's filter", () => {
	test("what was typed, and the run to mark in a label", () => {
		const app = createAppStore(null);
		app.nav.typed("  Butt  ");
		expect(app.nav.query).toBe("  Butt  ");
		expect(app.nav.highlight).toBe("Butt");
	});

	test("clearing it", () => {
		const app = createAppStore(null);
		app.nav.typed("table");
		app.nav.clear();
		expect(app.nav.query).toBe("");
		expect(app.nav.highlight).toBe("");
	});

	test("nothing typed is the empty string, not the word", () => {
		const app = createAppStore(null);
		app.nav.typed(undefined);
		expect(app.nav.query).toBe("");
	});
});

describe("the store's shape", () => {
	// A `reset` on the root would clear every slice at once. Nothing needs that, and something
	// would eventually call it by mistake, so the root is deliberately without `storeActions`.
	test("the root has no reset", () => {
		const app = createAppStore(null);
		expect((app as { reset?: unknown }).reset).toBeUndefined();
		// the slices keep theirs
		expect(typeof app.nav.reset).toBe("function");
	});

	// Two stores must not share state: the singleton is for the site, tests get their own.
	test("each store is its own", () => {
		const one = createAppStore(null);
		const two = createAppStore(null);
		one.nav.typed("button");
		expect(two.nav.query).toBe("");
	});
});

describe("the guide list", () => {
	test("guideAt finds one, and answers null for anything else", () => {
		expect(guideAt("/variables")?.key).toBe("guides.variables");
		expect(guideAt("/components/button")).toBe(null);
		expect(guideAt("")).toBe(null);
	});

	test("no two guides share a path", () => {
		const paths = GUIDES.map((guide) => guide.path);
		expect(new Set(paths).size).toBe(paths.length);
	});
});
