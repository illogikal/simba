import { describe, expect, test } from "bun:test";
import { existsSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { compile } from "imba/compiler";
import { buttonDocs } from "../src/components/button/button.docs";
import { generateCode, sampleChildren } from "../src/docs/codegen";
import { parseCode, parseStyle } from "../src/docs/parse";
import { createPlayground } from "../src/docs/playground";
import { docIdForPath, loadAllDocs, loadDoc } from "../src/docs/registry";
import { coerce, contentProp, defaults } from "../src/docs/spec";

const LIB = new URL("../../../packages/components/src/components/", import.meta.url).pathname;

const docs = await loadAllDocs();

const spec = buttonDocs;

describe("coerce", () => {
	test("booleans accept yes/no, true/false, on/off", () => {
		const prop = spec.props.disabled!;
		expect(coerce(prop, "yes")).toEqual({ ok: true, value: true });
		expect(coerce(prop, "off")).toEqual({ ok: true, value: false });
		expect(coerce(prop, "maybe").ok).toBe(false);
	});

	test("enums only accept their options", () => {
		expect(coerce(spec.props.size!, "XL")).toEqual({ ok: true, value: "XL" });
		const bad = coerce(spec.props.size!, "XXL");
		expect(bad.ok).toBe(false);
		if (!bad.ok) expect(bad.reason).toContain("'XL'");
	});
});

describe("generateCode", () => {
	test("the store's defaults give a bare store and the tag", () => {
		expect(generateCode(spec, defaults(spec))).toBe(
			"import { Button, createButtonStore } from 'simba/button'\n\nconst button = createButtonStore!\n\n<Button store=button>\n",
		);
	});

	test("the playground starts from the examples, which are written into the store", () => {
		expect(createPlayground(spec).code).toContain("const button = createButtonStore({ label: 'Button' })");
	});

	test("only changed values are written, inline up to three", () => {
		const code = generateCode(spec, { ...defaults(spec), variant: "danger", pending: true, label: "Delete" });
		expect(code).toContain("createButtonStore({ label: 'Delete', variant: 'danger', pending: yes })");
	});

	test("more than three values go one per line, mods as a style block on the tag", () => {
		const code = generateCode(
			spec,
			{ ...defaults(spec), variant: "primary", treatment: "outline", size: "L", icon: "Edit" },
			{ "--mod-button-border-radius": "4px" },
		);
		expect(code).toContain(
			"createButtonStore({\n\ticon: 'Edit'\n\tvariant: 'primary'\n\ttreatment: 'outline'\n\tsize: 'L'\n})",
		);
		expect(code).toContain("<Button store=button [--mod-button-border-radius:4px]>");
	});

	test("quotes in values are escaped", () => {
		const code = generateCode(spec, { ...defaults(spec), href: "it's", label: 'say "hi"' });
		expect(code).toContain("href: 'it\\'s'");
		expect(code).toContain("label: 'say \"hi\"'");
	});
});

describe("parseCode", () => {
	test("round-trips generated code", () => {
		const values = {
			...defaults(spec),
			variant: "secondary",
			treatment: "outline",
			size: "XL",
			icon: "Add",
			hideLabel: true,
			label: 'It\'s "new"',
		};
		const mods = { "--mod-button-height": "48px", "--mod-button-font-family": "Georgia, serif" };
		const result = parseCode(spec, generateCode(spec, values, mods));
		expect(result.errors).toEqual([]);
		expect(result.values).toEqual(values);
		expect(result.mods).toEqual(mods);
	});

	test("left-out attributes fall back to their defaults", () => {
		const result = parseCode(spec, `<Button size='L'> "Go"`);
		expect(result.values.variant).toBe("accent");
		expect(result.values.size).toBe("L");
		expect(result.values.label).toBe("Go");
	});

	test("accepts double quotes, yes/no, true/false", () => {
		const result = parseCode(spec, `<Button variant="danger" disabled=true pending=no> 'x'`);
		expect(result.ok).toBe(true);
		expect(result.values).toMatchObject({ variant: "danger", disabled: true, pending: false, label: "x" });
	});

	test("reports invalid values with their line, and unknown attributes as warnings", () => {
		const result = parseCode(
			spec,
			`import x\n\nconst button = createButtonStore({\n\tsize: 'XXL'\n\tcolor: 'red'\n})\n<Button store=button>`,
		);
		expect(result.ok).toBe(false);
		expect(result.errors).toEqual([{ line: 4, message: "size: expected one of 'S', 'M', 'L', 'XL'" }]);
		expect(result.warnings[0]).toEqual({ line: 5, message: 'Unknown value "color" is ignored' });
	});

	test("a function handed to the tag is read past, like an event handler", () => {
		const result = parseCode(spec, `<Button onPress=(do(e) save(e)) size='L'>`);
		expect(result.errors).toEqual([]);
		expect(result.values.size).toBe("L");
	});

	test("expressions are refused, not evaluated", () => {
		const result = parseCode(spec, `<Button disabled=isBusy label={x}>`);
		expect(result.errors.map((e) => e.message)).toEqual([
			"disabled: only literal values can be edited here",
			"label: only literal values can be edited here",
		]);
	});

	test("missing tag or closing > is an error", () => {
		expect(parseCode(spec, "<Link>").errors[0]!.message).toBe("No <Button> tag found");
		expect(parseCode(spec, "<Button size='L'").errors[0]!.message).toContain("missing its closing >");
	});

	test("style blocks keep values with spaces", () => {
		expect(parseStyle("--a:1px solid red --b: 2px")).toEqual({ "--a": "1px solid red", "--b": "2px" });
	});
});

describe("playground store", () => {
	test("set validates and clears the preset", () => {
		const pg = createPlayground(spec);
		expect(pg.applyPreset("delete")).toBe(true);
		expect(pg.preset).toBe("delete");
		expect(pg.set("size", "XXL")).toBe(false);
		expect(pg.value("size")).toBe("M");
		expect(pg.set("size", "L")).toBe(true);
		expect(pg.preset).toBeNull();
	});

	test("applyCode updates values and mods; invalid code changes nothing", () => {
		const pg = createPlayground(spec);
		pg.applyCode(`<Button variant='primary' [--mod-button-border-radius:2px]> "A"`);
		expect(pg.value("variant")).toBe("primary");
		expect(pg.modMap).toEqual({ "--mod-button-border-radius": "2px" });

		pg.applyCode(`<Button variant='purple'> "B"`);
		expect(pg.errors).toHaveLength(1);
		expect(pg.value("variant")).toBe("primary");
		expect(pg.value("label")).toBe("A");
	});

	test("query round-trips through loadQuery", () => {
		const pg = createPlayground(spec);
		pg.set("variant", "danger");
		pg.set("pending", true);
		pg.setMod("--mod-button-height", "40px");
		expect(pg.query).toBe("variant=danger&pending=true&--mod-button-height=40px");

		const copy = createPlayground(spec, `?${pg.query}&size=bogus&nope=1`);
		expect(copy.valueMap).toEqual(pg.valueMap);
		expect(copy.modMap).toEqual(pg.modMap);
	});

	test("code follows the values", () => {
		const pg = createPlayground(spec);
		pg.set("label", "Save");
		expect(pg.code).toContain("createButtonStore({ label: 'Save' })");
		pg.reset();
		expect(pg.code).toContain("createButtonStore({ label: 'Button' })");
	});

	test("stage turns dark for the light variant and light for the dark one", () => {
		const pg = createPlayground(spec);
		expect(pg.stage).toBe("default");
		pg.set("variant", "light");
		expect(pg.stage).toBe("dark");
		pg.set("variant", "dark");
		expect(pg.stage).toBe("light");
	});
});

describe("registry", () => {
	test("finds a component by path, and loads its spec", async () => {
		expect(docIdForPath("/components/button")).toBe("button");
		expect((await loadDoc("button"))?.tag).toBe("Button");
		expect(docIdForPath("/components/nope")).toBeUndefined();
		expect(await loadDoc("nope")).toBeUndefined();
		expect(docIdForPath("/")).toBeUndefined();
	});

	test("button's mods are the hooks its styles file reads", () => {
		expect(spec.mods).toContain("--mod-button-border-radius");
		expect(spec.mods!.length).toBeGreaterThan(40);
	});
});

describe("code generation edge cases", () => {
	test("a component that holds children shows them in the sample", () => {
		// a sample with an empty tag teaches the wrong shape: an action group, an action bar and
		// a breadcrumb trail are all nothing without their children, so each has to say what goes
		// in it (spec.sample.children). A component whose slot only replaces its own text — a
		// button's label — is complete without them, which is what the content prop marks.
		const missing = docs
			.filter((doc) => (doc.slots ?? []).some((slot) => slot.name === "default") && !contentProp(doc))
			.filter((doc) => !sampleChildren(doc, defaults(doc)).length)
			.map((doc) => doc.id);
		expect(missing).toEqual([]);
	});

	test("the sample's children are inside the tag, and its imports are not repeated", () => {
		for (const doc of docs) {
			const children = sampleChildren(doc, defaults(doc));
			if (!children.length) continue;
			const code = generateCode(doc, defaults(doc), {});
			const lines = code.split("\n");
			const tagLine = lines.findIndex((line) => line.startsWith(`<${doc.tag} `));
			expect(tagLine, `${doc.id}: the tag is in the sample`).toBeGreaterThan(-1);
			// every child line follows the tag, indented under it
			for (const [index, child] of children.entries()) {
				expect(lines[tagLine + 1 + index], `${doc.id}: child ${index}`).toBe(`\t${child}`);
			}
			const imports = lines.filter((line) => line.startsWith("import "));
			const modules = imports.map((line) => /from '([^']+)'/.exec(line)?.[1]);
			expect(new Set(modules).size, `${doc.id}: one import line per module`).toBe(modules.length);
		}
	});

	test("generated code compiles with Imba, and text stays text", () => {
		const label = 'it\'s {x} \\ "q"';
		for (const doc of docs) {
			const code = generateCode(doc, { ...defaults(doc), [Object.keys(doc.props)[0]!]: label } as never);
			const compiled = compile(code, { sourcePath: `${doc.id}.imba`, platform: "browser" });
			expect(compiled.errors ?? []).toEqual([]);
			expect(compiled.js).not.toContain(`\${x}`); // single quotes: no interpolation
		}
		expect(parseCode(buttonDocs, generateCode(buttonDocs, { ...defaults(buttonDocs), label })).values.label).toBe(
			label,
		);
	});
});

describe("generated code parses back to the same values", () => {
	// every value of every enum and boolean, and awkward strings, for every documented component
	const STRINGS = ["", "x", "Save it", "a'b", 'q"t', "{y}", "back\\slash", "Edit"];
	for (const spec of docs) {
		test(spec.id, () => {
			// a control for the demo never reaches the code, so there is nothing to read back
			const keys = Object.keys(spec.props).filter((key) => !spec.props[key]!.preview);
			for (let round = 0; round < 24; round++) {
				const values: Record<string, string | number | boolean | readonly string[]> = {};
				keys.forEach((key, i) => {
					const prop = spec.props[key]!;
					const n = round + i;
					values[key] =
						prop.type === "boolean"
							? n % 2 === 0
							: prop.type === "enum"
								? prop.options![n % prop.options!.length]!.value
								: // a hue and an opacity are numbers too, whatever control edits them
									prop.type === "number" || prop.type === "hue" || prop.type === "opacity"
									? (n * 7) % 101
									: // a `list` is never typed into the playground, so what goes round the
										// loop is the list the prop already had
										prop.type === "list"
										? (prop.default as readonly string[])
										: STRINGS[n % STRINGS.length]!;
				});
				const parsed = parseCode(spec, generateCode(spec, values));
				expect(parsed.ok).toBe(true);
				for (const key of keys)
					expect(`${key}=${JSON.stringify(parsed.values[key])}`).toBe(`${key}=${JSON.stringify(values[key])}`);
			}
		});
	}
});

/**
 * A `--mod-*` hook only does anything if the component's CSS reads it: a custom property no
 * `var()` names is inert, and the Mods panel offering one is a control that cannot work. The
 * lists used to be typed by hand and 29 names across 16 components named nothing at all, so
 * they are generated from the styles files now — and this holds the two in step, in both
 * directions, whichever a change touches.
 */
describe("every mod hook a spec offers is read by its styles file", () => {
	const hooksOf = (id: string): Set<string> | null => {
		const path = join(LIB, id, `${id}.styles.imba`);
		if (!existsSync(path)) return null;
		const body = readFileSync(path, "utf8").split("# ==== Mod hooks")[0]!;
		const found = new Set([...body.matchAll(/var\(\s*(--mod-[a-zA-Z0-9-]+)/g)].map((m) => m[1]!));
		// a component that draws with another's rules (`# Draws with the rules of: text-field`)
		// reads that one's hooks too, as tools/spectrum-to-imba.ts lists them for it
		const named = /^# Draws with the rules of: (.+)$/m.exec(body)?.[1] ?? "";
		for (const other of named
			.split(",")
			.map((s) => s.trim())
			.filter(Boolean)) {
			for (const hook of hooksOf(other) ?? []) found.add(hook);
		}
		return found;
	};
	for (const doc of docs) {
		const mods = doc.mods ?? [];
		if (!mods.length) continue;
		test(doc.id, () => {
			const read = hooksOf(doc.id);
			expect(read, `no styles file for ${doc.id}`).not.toBeNull();
			expect([...mods].sort()).toEqual([...read!].sort());
		});
	}
});
