// The Imba plugin's browser resolver: a linked app resolves simba's package imports through it,
// and Bun.resolveSync would hand a browser build the Node builds instead.
import { describe, expect, test } from "bun:test";
import { resolve } from "node:path";
import { resolveForBrowser } from "../bun-plugin";

const root = resolve(import.meta.dir, "../../..");

describe("resolveForBrowser", () => {
	test("takes a package's browser build where it has one", () => {
		const imba = resolveForBrowser("imba", root);
		expect(imba).toBeString();
		expect(imba).not.toContain("imba.node");
		expect(imba).toBe(resolveForBrowser("imba", root) as string);
	});

	test("finds subpaths and packages without exports", () => {
		expect(resolveForBrowser("imba/compiler", root)).toEndWith("compiler.mjs");
		expect(resolveForBrowser("mobx-state-tree", root)).toBeString();
	});

	test("answers undefined for what isn't installed", () => {
		expect(resolveForBrowser("no-such-package-here", root)).toBeUndefined();
		expect(resolveForBrowser("imba/no-such-entry", root)).toBeUndefined();
	});
});
