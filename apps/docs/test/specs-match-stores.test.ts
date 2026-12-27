/**
 * Each docs spec (`<name>.docs.ts`) describes the same fields as its component's store
 * (`<name>.store.imba` in the library): every documented prop is a store field and the other
 * way round, with the same kind of value, the same enum options and the same default.
 * Every default must match, text and null included: generated code leaves defaults out, so
 * a docs default that isn't the store's would make the sample code wrong. The playground's
 * starting sample (`"Button"`, a value of 60) goes in the prop's `example` instead.
 */
import { describe, expect, test } from "bun:test";
import { loadAllDocs } from "../src/docs/registry";

const docs = await loadAllDocs();

/**
 * A refinement (the layout components' spacing fields: a string that has to be a spacing value)
 * describes itself by its name; it is checked as the type it refines.
 */
function refined(type: { describe(): string }): { describe(): string } {
	for (let t: any = type; t; t = t._subtype) {
		if (t._predicate && t._subtype) return t._subtype;
		// a size takes a string or a number of pixels: documented, and edited, as the string
		if (Array.isArray(t._types) && t._types.length && t._types.every((u: any) => u._predicate && u._subtype))
			return t._types[0]._subtype;
	}
	return type;
}

/** `("accent" | "primary")?` → { kind: "enum", values: ["accent", "primary"] }; `(number | null?)` → number */
function fieldKind(type: { describe(): string }): { kind: string; values?: string[] } {
	let text = refined(type).describe();
	// drop the optional mark, the wrapping parentheses and a maybeNull's `| null`, in any order
	for (let prev = ""; prev !== text; ) {
		prev = text;
		text = text
			.replace(/\?$/, "")
			.replace(/^\((.*)\)$/, "$1")
			.replace(/ \| null\??$/, "");
	}
	if (["string", "number", "boolean"].includes(text)) return { kind: text };
	// a list of keys that also takes `yes` for all of them (Table's `sortable`): documented, and
	// edited, as the list
	if (text === "boolean | string") return { kind: "string" };
	const values = text.split(" | ");
	if (values.every((v) => /^".*"$/.test(v))) return { kind: "enum", values: values.map((v) => JSON.parse(v)) };
	return { kind: text };
}

const SPEC_KIND: Record<string, string> = {
	boolean: "boolean",
	number: "number",
	string: "string",
	icon: "string",
	// a color and a comma-separated list of them are both strings in the store: the type says
	// which control the Options panel puts in front of you, not what the field holds
	color: "string",
	colorList: "string",
	// the color field in its number modes still stands for a plain number
	hue: "number",
	opacity: "number",
	enum: "enum",
	// a `list` is a field holding multiple of something: strings, or small models of their own
	// (the scroll menu's sections)
	list: "string[]",
};

/** Does a store field of this kind match a `list` prop? Any array of anything does. */
function isList(kind: string): boolean {
	return kind.endsWith("[]");
}

describe("docs specs match the stores", () => {
	for (const spec of docs) {
		test(spec.id, async () => {
			const mod = await import(`simba/${spec.id}`);
			const Model = mod[`${spec.tag}Store`];
			expect(Model, `${spec.tag}Store exported by simba/${spec.id}`).toBeDefined();
			const fields = Model.properties as Record<string, { describe(): string }>;
			const initial = Model.create();

			// a prop marked `preview` is a control for the demo, not for the component, so the
			// store has no field behind it
			const own = Object.entries(spec.props).filter(([, prop]) => !prop.preview);
			expect(own.map(([key]) => key).sort(), "documented props = store fields").toEqual(Object.keys(fields).sort());
			for (const [key, prop] of own) {
				const field = fieldKind(fields[key]!);
				const where = `${spec.id}.${key}`;
				if (prop.type === "list") expect(isList(field.kind), `${where}: kind ${field.kind}`).toBe(true);
				else expect(field.kind, `${where}: kind`).toBe(SPEC_KIND[prop.type]!);
				if (prop.type === "enum") {
					expect((prop.options ?? []).map((o) => String(o.value)).sort(), `${where}: options`).toEqual(
						[...field.values!].sort(),
					);
				}
				// toEqual, not toBe: a `list` prop's default is an array, and two empty arrays are
				// never the same object
				expect(prop.default, `${where}: default`).toEqual(initial[key]);
			}
		});
	}
});
