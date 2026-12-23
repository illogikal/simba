/**
 * Playground store for a docs page: the live values of a component's props and the
 * `--mod-*` overrides, generated from its doc spec with mobx-state-tree.
 *
 * Every way of changing the preview goes through it — the options form, a preset,
 * the code editor (`applyCode`) and the page URL (`loadQuery` / `query`) — so they
 * can't drift apart.
 */
import { applySnapshot, getSnapshot, type IAnyType, type Instance, types } from "mobx-state-tree";
import { generateCode } from "./codegen";
import { type Issue, parseCode } from "./parse";
import { coerce, type DocSpec, enumValues, initialValue, type PropValue } from "./spec";

function propType(spec: DocSpec, key: string): IAnyType {
	const prop = spec.props[key]!;
	// the playground starts at the example (sample text, an icon) where the spec gives one
	const start = initialValue(prop);
	switch (prop.type) {
		case "boolean":
			return types.optional(types.boolean, start as boolean);
		// a hue and an opacity are numbers that happen to be edited with a color field
		case "hue":
		case "opacity":
		case "number":
			return prop.default === null
				? types.optional(types.maybeNull(types.number), start as number | null)
				: types.optional(types.number, start as number);
		case "enum":
			return types.optional(types.enumeration(`${spec.tag}.${key}`, enumValues(prop)), start as string);
		default:
			return types.optional(types.string, String(start ?? ""));
	}
}

export function playgroundModel(spec: DocSpec) {
	const valueProps: Record<string, IAnyType> = {};
	for (const key of Object.keys(spec.props)) valueProps[key] = propType(spec, key);

	return types
		.model(`${spec.tag}Playground`, {
			values: types.optional(types.model(`${spec.tag}Values`, valueProps), {}),
			mods: types.map(types.string),
			preset: types.maybeNull(types.string),
		})
		.volatile(() => ({
			errors: [] as Issue[],
			warnings: [] as Issue[],
		}))
		.views((self) => ({
			get spec(): DocSpec {
				return spec;
			},
			get valueMap(): Record<string, PropValue> {
				return getSnapshot(self.values) as Record<string, PropValue>;
			},
			get modMap(): Record<string, string> {
				return Object.fromEntries(self.mods.entries());
			},
			value(key: string): PropValue {
				return (self.values as any)[key];
			},
			/** Whether the value is still the one the page started with (marked • in the form when not). */
			isDefault(key: string): boolean {
				const prop = spec.props[key];
				if (!prop) return false;
				// A `list` cannot be set from the playground or a link, so it is always its own
				// default as far as this is concerned — comparing by identity would say two
				// empty lists differ and put `sections=` in every URL.
				if (prop.type === "list") return true;
				return (self.values as any)[key] === initialValue(prop);
			},
		}))
		.views((self) => ({
			get code(): string {
				return generateCode(spec, self.valueMap, self.modMap);
			},
			/** Non-default values and mods as a query string, for shareable links. */
			get query(): string {
				const params = new URLSearchParams();
				for (const [key, value] of Object.entries(self.valueMap)) {
					if (!self.isDefault(key)) params.set(key, value === null ? "" : String(value));
				}
				for (const [name, value] of self.mods.entries()) params.set(name, value);
				return params.toString();
			},
			get stage() {
				return spec.stage ? spec.stage(self.valueMap) : "default";
			},
		}))
		.actions((self) => ({
			/** Sets one prop from a raw value. Returns false (and changes nothing) if the value doesn't fit. */
			set(key: string, raw: unknown): boolean {
				const prop = spec.props[key];
				if (!prop) return false;
				const result = coerce(prop, raw);
				if (!result.ok) return false;
				(self.values as any)[key] = result.value;
				self.preset = null;
				return true;
			},
			setMod(name: string, value: string) {
				if (!name.startsWith("--")) return;
				if (value.trim()) self.mods.set(name, value.trim());
				else self.mods.delete(name);
			},
			reset() {
				applySnapshot(self.values, {});
				self.mods.clear();
				self.preset = null;
				self.errors = [];
				self.warnings = [];
			},
			applyPreset(id: string): boolean {
				const preset = spec.presets?.find((p) => p.id === id);
				if (!preset) return false;
				applySnapshot(self.values, {});
				for (const [key, value] of Object.entries(preset.values)) {
					const prop = spec.props[key];
					const result = prop && coerce(prop, value);
					if (result?.ok) (self.values as any)[key] = result.value;
				}
				self.preset = id;
				return true;
			},
			/** Applies code from the editor. Invalid code leaves the state as it was and reports why. */
			applyCode(code: string) {
				const result = parseCode(spec, code);
				self.errors = result.errors;
				self.warnings = result.warnings;
				if (result.ok) {
					applySnapshot(self.values, result.values);
					self.mods.replace(result.mods);
					self.preset = null;
				}
				return result;
			},
			clearIssues() {
				self.errors = [];
				self.warnings = [];
			},
			loadQuery(search: string) {
				for (const [key, value] of new URLSearchParams(search)) {
					if (key.startsWith("--")) {
						if (value.trim()) self.mods.set(key, value.trim());
					} else {
						const prop = spec.props[key];
						const result = prop && coerce(prop, value);
						if (result?.ok) (self.values as any)[key] = result.value;
					}
				}
			},
		}));
}

export type Playground = Instance<ReturnType<typeof playgroundModel>>;

export function createPlayground(spec: DocSpec, search = ""): Playground {
	const playground = playgroundModel(spec).create({});
	if (search) playground.loadQuery(search);
	return playground;
}
