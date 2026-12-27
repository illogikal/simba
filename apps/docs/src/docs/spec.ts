/**
 * A component's documentation is one plain object (a "doc spec"). The docs page,
 * the options form, the code generator, the code parser and the playground store
 * are all driven by it, so adding a component means writing its spec — no page code.
 *
 * The spec holds structure only. Its words (name, description, prop descriptions and
 * placeholders, preset names, slot and event text) live in the locale files under
 * `components.<id>`; `defineDocs` reads them through getters, so they follow the language.
 */
import { t } from "../i18n/index";
import { MOD_HOOK_NAMES } from "./mod-hooks.generated";

/** `list` is a field holding multiple strings (`values`, `disabledDays`): the playground
 * cannot edit one, so a `list` prop is always `hidden`, but it is still part of the API and
 * still documented. */
// `color` and `colorList` are strings like any other prop as far as the code window and the URL
// are concerned — a color and a comma-separated list of them. They differ only in what the
// Options panel puts in front of you: a color field rather than a box to type a hex into.
// `hue` and `opacity` are numbers, like `number`. They differ only in the control: a color
// field in its hue or opacity mode, so the number can be dragged against the color it means.
export type PropType =
	| "boolean"
	| "enum"
	| "string"
	| "number"
	| "icon"
	| "list"
	| "color"
	| "colorList"
	| "hue"
	| "opacity";
export type PropValue = boolean | string | number | null | readonly string[];

export interface EnumOption {
	value: string;
	/** Localized (`docs.values.<value>`), or the value itself for `enumOptions(…, "raw")` */
	readonly label: string;
	/**
	 * The heading this option falls under, for a `suggestions` list long enough to want them
	 * (country groups above countries). Options carrying no section draw as one flat list, which
	 * is what every existing list does.
	 */
	readonly section?: string;
}

/** A prop as written in a `.docs.ts` file. */
export interface PropSource {
	type: PropType;
	/**
	 * The store's own default: what the component does when the value is left out. Values
	 * equal to it are omitted from generated code. `null` for a nullable number (e.g. a
	 * ProgressCircle without a value is indeterminate).
	 */
	default: PropValue;
	/** Where the playground starts when it differs from `default`: sample text, an icon, a value. */
	example?: PropValue;
	/** enum, or a string with `multiple` */
	options?: EnumOption[];
	/**
	 * string only: several at once, the value being the chosen values comma separated, so the
	 * playground holds it as the one string it already knows how to keep, link and reset.
	 *
	 * With `options` they draw as on/off tags, which suits a handful of choices. With
	 * `suggestions` they draw as a combo box that ticks, which is the only readable way to offer
	 * 250 countries — and the only one that can be searched.
	 */
	multiple?: boolean;
	/**
	 * string only: what the field suggests as it is typed in, drawn as a combo box. Anything else
	 * can still be typed. A function, for a list that follows something that changes (the
	 * languages the docs are in).
	 */
	suggestions?: EnumOption[] | (() => EnumOption[]);
	/**
	 * number only: the range the field accepts, and how far one press of its arrows moves. A
	 * hue runs 0 to 360 by ones, a fraction 0 to 1 by hundredths, and a field without them
	 * takes any number the keyboard can type.
	 */
	min?: number;
	max?: number;
	step?: number;
	/** Can also be written as the tag's text content (`<Button> "Save"`); the code parser reads it. */
	content?: boolean;
	/** Form group in the Options tab: a key of `docs.groups` in the locale files. */
	group?: string;
	/** Hidden from the options form (still documented and parsed). */
	hidden?: boolean;
	/**
	 * icon only: the prop that says which icon set this name is from (`iconSet` on the Icon), so
	 * the name field suggests that set's names — Spectrum's UI icons rather than the workflow
	 * pack's. Left out, it is always the workflow pack.
	 */
	iconSetFrom?: string;
	/**
	 * A control for the demo, not for the component: it shapes what the preview puts inside the
	 * tag rather than setting anything on the store. A component that holds other components
	 * needs one to show what it looks like with text on its buttons, or with more of them.
	 *
	 * It is not a store field, so it is left out of the generated code, and the preview takes
	 * it out of the values before it hands them to the store.
	 */
	preview?: boolean;
}

/** A prop with its words: `components.<id>.props.<key>.description` and optional `.placeholder` */
export interface PropSpec extends PropSource {
	readonly description: string;
	readonly placeholder: string;
	/** Set on a prop that came from the component in `inheritsFrom`, naming that component. */
	readonly from?: string;
}

export interface SlotSpec {
	name: string;
	readonly description: string;
}

export type EventSpec = SlotSpec;

export interface PresetSource {
	/** Stable id (playground, tests); its name is `components.<id>.presets.<preset id>` */
	id: string;
	/** Code values: sample labels here are code, so they aren't translated. */
	values: Record<string, PropValue>;
}

export interface Preset extends PresetSource {
	readonly name: string;
}

/** A component's spec as written in its `.docs.ts` file: structure only. */
export interface DocSource {
	/** URL id: /components/<id>; also its locale key `components.<id>` */
	id: string;
	/** Imba tag name, e.g. "Button" */
	tag: string;
	/** Module the tag is imported from in generated code */
	importFrom: string;
	props: Record<string, PropSource>;
	/** Slot names; text in `components.<id>.slots.<name>` */
	slots?: string[];
	/** Event names; text in `components.<id>.events.<name>` */
	events?: string[];
	presets?: PresetSource[];
	/** `--mod-*` custom properties the Spectrum CSS of this component reads */
	/**
	 * The `--mod-*` hooks the Mods panel offers. Left out — the normal case — it is every hook
	 * the component's styles file reads, generated by `bun run styles`. A list typed here instead
	 * is never checked against the CSS, and the ones that used to be had drifted from it.
	 */
	mods?: string[];
	spectrum?: { package: string; docs: string };
	/** Background for the preview, from the current values (a light button needs a dark stage). */
	stage?: (values: Record<string, PropValue>) => "default" | "dark" | "light";
	/**
	 * What the generated sample shows inside the tag. A component that holds other components —
	 * an action group, an action bar, a breadcrumb trail — is empty without them, and a sample
	 * that shows an empty one teaches the wrong shape. `children` are the lines, already
	 * indented one step by the generator; `imports` are the extra import lines they need.
	 *
	 * They are a sample, not state: the playground has no values behind them, so editing them
	 * in the code window changes nothing and the next regeneration writes them back. `children`
	 * may be a function of the current values, for a demo control that changes what the children
	 * would be — a group whose buttons show their text.
	 */
	sample?: { imports?: string[]; children?: string[] | ((values: Record<string, PropValue>) => string[]) };
	/**
	 * For a component that holds a value the page needs back — a checkbox, and every other form
	 * control as it lands. `code` is written above the tag (the page's own function), and
	 * `attribute` is hung on the tag, so the sample shows the round trip rather than a handler
	 * that logs: the value goes in, the component says when it changed, the page keeps it.
	 *
	 * TODO.md lists which components want one.
	 */
	binding?: { code: string[]; attribute: string };
	/**
	 * A component whose store this one composes, and whose props it therefore has as well.
	 *
	 * Written as that component's own spec — `inheritsFrom: comboBoxDocs` — not its id, because
	 * what gets merged is its already-built props, each with the getter that reads its words from
	 * `components.<that id>.props.<key>`. So an inherited prop is documented once, where the
	 * component it belongs to documents it, and a DataPicker's `size` says in five languages
	 * exactly what a ComboBox's `size` says, by being the same prop rather than a copy of it.
	 *
	 * The specs-match-stores test needs nothing special for this: a composed store has the fields
	 * of both models, and the merged spec has the props of both.
	 */
	inheritsFrom?: DocSpec;
}

/** The spec the docs use: the source plus its words in the current language. */
export interface DocSpec extends Omit<DocSource, "props" | "slots" | "events" | "presets"> {
	readonly name: string;
	readonly description: string;
	props: Record<string, PropSpec>;
	slots?: SlotSpec[];
	events?: EventSpec[];
	presets?: Preset[];
}

/** Adds a spec's words from the locale files, read on each access so they follow the language. */
export function defineDocs(source: DocSource): DocSpec {
	const base = `components.${source.id}`;
	const text = (path: string) => ({ get: () => t(`${base}.${path}`), enumerable: true });
	// Through `t`, not `i18n.t`: `t` is where an edit made on the page is preferred and where the
	// key is noted as having been read. Going straight to the engine meant a placeholder could not
	// be edited like every other string, and that nothing knew it had been asked for.
	const optional = (path: string) => ({
		get: () => t(`${base}.${path}`, { defaultValue: "" }),
		enumerable: true,
	});
	const props: Record<string, PropSpec> = {};
	for (const [key, prop] of Object.entries(source.props))
		props[key] = Object.defineProperties(
			{ ...prop },
			{ description: text(`props.${key}.description`), placeholder: optional(`props.${key}.placeholder`) },
		) as PropSpec;
	// The component's own props come first — they are what is particular about it — and the
	// inherited ones follow in their own order. A prop written here wins: a component that
	// composes another and then redeclares one of its fields means the redeclaration.
	for (const [key, prop] of Object.entries(source.inheritsFrom?.props ?? {}))
		if (!(key in props))
			// `Object.getOwnPropertyDescriptors`, not a spread: spreading would *call* the
			// description getter and store whatever language was loaded at the time, so every
			// inherited prop would be stuck in it. The descriptors carry the getter itself across.
			props[key] = Object.defineProperties(
				{ from: source.inheritsFrom?.id },
				Object.getOwnPropertyDescriptors(prop),
			) as PropSpec;
	const named = (kind: "slots" | "events") => (name: string) =>
		Object.defineProperty({ name }, "description", text(`${kind}.${name}`)) as SlotSpec;
	return Object.defineProperties(
		{
			...source,
			mods: source.mods ?? MOD_HOOK_NAMES[source.id] ?? [],
			props,
			slots: source.slots?.map(named("slots")),
			events: source.events?.map(named("events")),
			presets: source.presets?.map(
				(preset) => Object.defineProperty({ ...preset }, "name", text(`presets.${preset.id}`)) as Preset,
			),
		},
		{ name: text("name"), description: text("description") },
	) as DocSpec;
}

/** The store's defaults: what code that leaves every value out gives. */
export function defaults(spec: DocSpec): Record<string, PropValue> {
	const out: Record<string, PropValue> = {};
	for (const [key, prop] of Object.entries(spec.props)) out[key] = prop.default;
	return out;
}

/** Where the playground starts: each prop's `example`, else its default. */
export function initialValue(prop: PropSpec): PropValue {
	return prop.example !== undefined ? prop.example : prop.default;
}

export function contentProp(spec: DocSpec): string | null {
	return Object.keys(spec.props).find((key) => spec.props[key]!.content) ?? null;
}

/**
 * Enum options from a store's own list of values (`BUTTON_VARIANTS`), so the docs can't offer
 * a value the store doesn't have. Labels come from `docs.values.<value>` in the locale files
 * (test/i18n.test.ts checks each exists); `"raw"` shows the values as they are (HTML button types).
 */
/**
 * The words for a set of option values. "auto" looks each value up in the shared list, which is
 * what most props want: `start` means the same thing wherever it appears.
 *
 * Some do not. The swatch's rounding and the highlight's treatment both offer `full`, and it
 * means "circular" in one and "the whole line" in the other. Passing a map sends those values to
 * a different word without giving them a different value, which the component would then have to
 * live with.
 */
export function enumOptions(
	values: readonly string[],
	labels: "raw" | "auto" | Record<string, string> = "auto",
): EnumOption[] {
	return values.map((value) => {
		if (labels === "raw") return { value, label: value };
		const key = typeof labels === "object" ? (labels[value] ?? value) : value;
		return Object.defineProperty({ value }, "label", { get: () => t(`docs.values.${key}`), enumerable: true });
	}) as EnumOption[];
}

export function enumValues(prop: PropSpec): string[] {
	return (prop.options ?? []).map((o) => o.value);
}

export function typeLabel(prop: PropSpec): string {
	if (prop.type === "enum")
		return enumValues(prop)
			.map((v) => `'${v}'`)
			.join(" | ");
	if (prop.type === "icon") return `string (${t("api.iconType")})`;
	if (prop.type === "color") return `string (${t("api.colorType")})`;
	if (prop.type === "colorList") return `string (${t("api.colorListType")})`;
	if (prop.type === "hue" || prop.type === "opacity") return "number";
	return prop.type;
}

/**
 * Converts a raw value (from a form control, a URL query or parsed code) to the
 * prop's type. Returns `{ ok: false }` when it can't be used.
 */
export function coerce(prop: PropSpec, raw: unknown): { ok: true; value: PropValue } | { ok: false; reason: string } {
	switch (prop.type) {
		case "boolean": {
			if (typeof raw === "boolean") return { ok: true, value: raw };
			if (raw === "yes" || raw === "true" || raw === "on" || raw === "1") return { ok: true, value: true };
			if (raw === "no" || raw === "false" || raw === "off" || raw === "0") return { ok: true, value: false };
			return { ok: false, reason: t("docs.coerce.boolean") };
		}
		case "hue":
		case "opacity":
		case "number": {
			// a nullable number (default null) is cleared by an empty field or `null`
			if (prop.default === null && (raw === null || raw === "" || raw === "null")) return { ok: true, value: null };
			const n = typeof raw === "number" ? raw : raw === "" || raw === null ? Number.NaN : Number(raw);
			return Number.isFinite(n) ? { ok: true, value: n } : { ok: false, reason: t("docs.coerce.number") };
		}
		case "enum": {
			const value = String(raw);
			const values = enumValues(prop);
			return values.includes(value)
				? { ok: true, value }
				: { ok: false, reason: t("docs.coerce.enum", { values: values.map((v) => `'${v}'`).join(", ") }) };
		}
		// A `list` holds more than one of something and the playground cannot edit one, so it is
		// never typed in: whatever arrives, the prop keeps the value it already had. Coercing
		// it to a string would turn an empty list into an empty string, which then reads back
		// out of the code window as a different value than went in.
		case "list":
			return { ok: true, value: Array.isArray(raw) ? (raw as string[]) : prop.default };
		default:
			return typeof raw === "string" || typeof raw === "number"
				? { ok: true, value: String(raw) }
				: { ok: false, reason: t("docs.coerce.text") };
	}
}
