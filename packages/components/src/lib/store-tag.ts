/**
 * Glue between Imba tags and their mobx-state-tree stores (button.store.imba etc.).
 *
 * - `storeActions(store)`: the `set` / `update` / `reset` actions every component store has.
 * - `storeFactory(Model)`: `createButtonStore(values)`, a store from loose values.
 * - `reactive(Tag)`: renders the tag under a mobx Reaction, so anything observable it reads
 *   re-renders it — its own store, another store, an app-wide one. Adds no properties.
 * - `connectStore(Tag, Model)`: `reactive(Tag)`, plus a `store` property (your instance, or one
 *   it creates) and one property per field of the model that reads and writes that store, so
 *   `<Button variant='danger'>` and `<Button store=s>` both work. It also re-renders the
 *   tag whenever its store changes, from anywhere, while it is mounted.
 * - `watchStore(el)` / `unwatchStore(el)`: that re-rendering, for tags that wire it themselves.
 * - `storeWarnings`: in development a value a store can't take (a typo, a removed option)
 *   is reported in the console instead of being dropped silently.
 */
import { Reaction } from "mobx";
import {
	applySnapshot,
	getSnapshot,
	getType,
	type IAnyModelType,
	type IAnyStateTreeNode,
	onSnapshot,
} from "mobx-state-tree";
import { reflectAria } from "./server-dom";

/**
 * Console warnings for values a store ignores (`variant='negative'` after it was removed,
 * `sucessLabel` misspelt). On by default except in production builds, where the bundler
 * replaces `process.env.NODE_ENV`; set `storeWarnings.enabled` to change that.
 */
export const storeWarnings = { enabled: !isProduction() };

function isProduction(): boolean {
	try {
		// the bundler's define turns this into a literal; without one it throws in browsers
		return process.env.NODE_ENV === "production";
	} catch {
		return false;
	}
}

function warn(message: string) {
	if (storeWarnings.enabled) console.warn(`[simba] ${message}`);
}

/** The values an enumeration field accepts, for the warning (best effort). */
function allowedValues(type: unknown): unknown[] | null {
	let t = type as { _subtype?: unknown; _types?: { value?: unknown }[] } | undefined;
	while (t?._subtype) t = t._subtype as typeof t;
	const values = t?._types?.map((x) => x.value).filter((v) => v !== undefined);
	return values?.length ? values : null;
}

const defaultsCache = new WeakMap<object, Record<string, unknown>>();

/** The snapshot a model has when created empty: every field at its default. */
export function storeDefaults(model: IAnyModelType): Record<string, unknown> {
	let defaults = defaultsCache.get(model);
	if (!defaults) {
		defaults = getSnapshot(model.create({})) as Record<string, unknown>;
		defaultsCache.set(model, defaults);
	}
	return defaults;
}

function fieldType(model: IAnyModelType, key: string) {
	return (model as any).properties?.[key] as { is(value: unknown): boolean } | undefined;
}

/** The `set` / `update` / `reset` actions of a store whose fields are `P`. Used by the generated `.d.imba.ts` types. */
export interface StoreActions<P> {
	set(key: keyof P & string, value: unknown): boolean;
	update(values?: Partial<P>): void;
	reset(): void;
}

/** A component store's model, as the generated `.d.imba.ts` types describe it: `Model.create(values)`. */
export interface StoreModel<P, S> extends IAnyModelType {
	create(values?: Partial<P>, env?: unknown): S;
}

/** `set`, `update` and `reset` for a component store. Spread into the model's actions. */
export function storeActions(store: IAnyStateTreeNode) {
	const model = () => getType(store) as IAnyModelType;
	const self = store as any;
	return {
		/**
		 * Sets one field. `null`/`undefined` restore its default; a value the field's type
		 * doesn't accept (an unknown variant, a number for a string) is ignored.
		 * Returns whether the field now holds the value.
		 */
		set(key: string, value: unknown): boolean {
			const type = fieldType(model(), key);
			if (!type) return false;
			const next = value == null ? storeDefaults(model())[key] : value;
			if (!type.is(next)) {
				const allowed = allowedValues(type);
				warn(
					`${model().name}.${key} can't be ${JSON.stringify(value)}` +
						(allowed ? ` (one of ${allowed.map((v) => JSON.stringify(v)).join(", ")})` : "") +
						`; it stays ${JSON.stringify(self[key])}.`,
				);
				return false;
			}
			if (self[key] !== next) self[key] = next;
			return true;
		},
		/** Sets multiple fields; unknown keys and invalid values are skipped (and warned about in development). */
		update(values: Record<string, unknown> = {}) {
			for (const [key, value] of Object.entries(values)) {
				if (!fieldType(model(), key)) warn(`${model().name} has no "${key}"; it was ignored.`);
				else self.set(key, value);
			}
		},
		/** Every field back to its default. */
		reset() {
			applySnapshot(store, {});
		},
	};
}

/**
 * A function that makes a store from loose values: invalid ones are dropped instead of
 * throwing, unknown keys are ignored. `export const createButtonStore = storeFactory(ButtonStore)`.
 */
export function storeFactory<S>(model: { create(): S }): (values?: Record<string, unknown>) => S {
	return (values = {}) => {
		const store = model.create();
		(store as { update(values: Record<string, unknown>): void }).update(values);
		return store;
	};
}

const STORE = Symbol("store");
const OFF = Symbol("store-watch");
const ON_CHANGE = Symbol("store-on-change");
const TRACKER = Symbol("store-render-tracker");
const REACTIVE = Symbol("store-reactive");
const CONNECTED = Symbol("store-connected");
const FROM_PROP = Symbol("store-last-prop-write");

function commit() {
	(globalThis as { imba?: { commit(): void } }).imba?.commit();
}

/**
 * Renders the tag under a mobx Reaction, like mobx-react's observer: whatever the render reads
 * — its own store's fields, a view, volatile state such as a loaded icon, or a store it reaches
 * for itself such as an app-wide one — re-renders the tag when that changes. Adds no properties,
 * so it suits a tag that reads a store rather than standing for one.
 *
 * `connectStore` calls this; a tag that only reads can call it alone:
 *
 *     export tag ThemePage
 *         def render
 *             <self> app.nav.query
 *     reactive(ThemePage)
 *
 * Applying it twice to one class does nothing the second time. That guard matters: the wrapping
 * reads `proto.render` and replaces it, so without it a second application would wrap the
 * wrapper and the tag would render twice per change. The mark is read as an own property, so a
 * subclass that declares its own `render` is still wrapped once — only re-wrapping the same
 * class is refused.
 */
export function reactive(Tag: { prototype: any; name?: string }) {
	const proto = Tag.prototype;
	if (Object.hasOwn(proto, REACTIVE)) return;
	proto[REACTIVE] = true;
	const ownUnmount = proto.unmount;
	const ownRender = proto.render;
	proto.unmount = function (this: any, ...args: unknown[]) {
		this[TRACKER]?.dispose();
		this[TRACKER] = null;
		return ownUnmount?.apply(this, args);
	};
	if (ownRender) {
		proto.render = function (this: any, ...args: unknown[]) {
			if (!this[TRACKER] || this[TRACKER].isDisposed) {
				this[TRACKER] = new Reaction(`${Tag.name || "tag"}.render`, () => commit());
			}
			let result: unknown;
			let failure: { error: unknown } | null = null;
			this[TRACKER].track(() => {
				try {
					result = ownRender.apply(this, args);
				} catch (error) {
					failure = { error }; // rethrown below: mobx would only log it
				}
			});
			if (failure) throw (failure as { error: unknown }).error;
			return result;
		};
	}
}

/**
 * Adds `store` and one accessor per model field to a tag class, and re-renders the tag
 * (`imba.commit`) whenever its store changes while it is mounted. The tag's own `mount` and
 * `unmount` still run. A tag can define `createStore()` to build its default store
 * differently; by default it is `Model.create()`.
 *
 * Also makes the tag `reactive`, so the render tracks whatever it reads. Applying this twice to
 * one class does nothing the second time, for the reason given on `reactive`.
 *
 * `values` names the fields the component writes itself when someone uses it — `value` on a text
 * field, `checked` on a switch. A prop that overwrites one of those after the component has put
 * something there is reported in development (see `warnIfClobbering`); every other field is a
 * page's to set as often as it likes. A component that names none is simply unguarded, which is
 * the right default: the warning is worth having only where it would catch a real disagreement.
 */
export function connectStore(Tag: { prototype: any; name?: string }, model: IAnyModelType, values: string[] = []) {
	// a server render needs role/aria* properties to become attributes (see server-dom.ts)
	reflectAria();
	const proto = Tag.prototype;
	if (Object.hasOwn(proto, CONNECTED)) return;
	proto[CONNECTED] = true;
	// Render under a Reaction. Done first so the unmount wrapped below runs `unwatchStore`
	// before the tracker is disposed, as it did when both lived in one function.
	reactive(Tag);
	const ownMount = proto.mount;
	const ownUnmount = proto.unmount;
	proto.mount = function (this: any, ...args: unknown[]) {
		watchStore(this, commit);
		return ownMount?.apply(this, args);
	};
	proto.unmount = function (this: any, ...args: unknown[]) {
		unwatchStore(this);
		return ownUnmount?.apply(this, args);
	};
	Object.defineProperty(proto, "store", {
		configurable: true,
		get() {
			if (!this[STORE]) this[STORE] = this.createStore ? this.createStore() : model.create({});
			return this[STORE];
		},
		set(store) {
			if (store == null || store === this[STORE]) return;
			const onChange = this[OFF] ? this[ON_CHANGE] : null;
			this[STORE] = store;
			if (onChange) watchStore(this, onChange);
		},
	});
	const guarded = new Set(values);
	for (const key of Object.keys((model as any).properties)) {
		Object.defineProperty(proto, key, {
			configurable: true,
			get() {
				return this.store[key];
			},
			set(value) {
				if (guarded.has(key)) warnIfClobbering(this, Tag.name, key, value);
				this.store.set(key, value);
			},
		});
	}
}

/**
 * Warns when a prop is about to overwrite a value the component itself put in the store — the
 * page and the person typing disagreeing, with the page winning on every render.
 *
 * It compares against **what this prop last wrote**, not against the store's current value, and
 * that is the whole subtlety. Three cases have to stay quiet:
 *
 * - `<TextField value='hello'>` with no store of its own. The fresh store holds '' and the prop
 *   holds 'hello', so a check against the current value would warn on the most ordinary usage
 *   there is. Nothing was written from a prop yet, so nothing is reported.
 * - A prop re-applying the value it already applied. `storeActions.set` drops that write on its
 *   own (it compares before assigning), and this drops the warning too.
 * - The controlled pattern — `value=store.x` with `@input` writing `store.x` — where the page
 *   echoes back exactly what the component reported. The store has moved on from what the prop
 *   last wrote, but it agrees with what the prop is writing now, so there is no disagreement.
 *
 * What is left is the real one: the prop wrote A, the component has since made it B, and the prop
 * now wants C. Whoever rendered last wins, which is how a field swallows what is typed into it.
 */
function warnIfClobbering(tag: any, tagName: string | undefined, key: string, value: unknown) {
	if (!tag[FROM_PROP]) tag[FROM_PROP] = {};
	const last = tag[FROM_PROP];
	const had = tag.store[key];
	if (key in last && had !== last[key] && had !== value) {
		warn(
			`${tagName || "tag"}.${key} is being set to ${JSON.stringify(value)} from a prop, over ` +
				`${JSON.stringify(had)} which the component put there. The prop wins on every render, so ` +
				`what someone types can be overwritten. Let the store hold it, or stop passing ${key}.`,
		);
	}
	last[key] = value;
}

/** Calls `onChange` (usually `imba.commit!`) whenever the element's store changes. Call from `mount`. */
export function watchStore(el: any, onChange: () => void) {
	unwatchStore(el);
	el[ON_CHANGE] = onChange;
	el[OFF] = onSnapshot(el.store, () => onChange());
}

/** Stops watching (call from `unmount`). */
export function unwatchStore(el: any) {
	el[OFF]?.();
	el[OFF] = null;
}

const PROPS = Symbol("plain-props");

/**
 * Like `connectStore`, for a tag that is cheap enough to be used hundreds of times on a page —
 * the layout components (Flex, Grid, Box, …). The model still describes it, so the docs, the
 * generated types and the specs-match-stores check work as for any component, but no store is
 * made for it: each field is a plain property, checked against the model's type and kept on the
 * tag, and there is no per-instance mobx reaction.
 *
 * A page that wants one can still hand a store in (`<Flex store=s>`); then the fields read and
 * write that store, and the tag re-renders when it changes, as with `connectStore`. Without one,
 * `store` is null, so the tag's render reads its fields (`self.gap`), not `store.gap`.
 */
export function connectProps(Tag: { prototype: any; name?: string }, model: IAnyModelType) {
	reflectAria();
	const proto = Tag.prototype;
	const ownMount = proto.mount;
	const ownUnmount = proto.unmount;
	proto.mount = function (this: any, ...args: unknown[]) {
		if (this[STORE]) watchStore(this, commit);
		return ownMount?.apply(this, args);
	};
	proto.unmount = function (this: any, ...args: unknown[]) {
		unwatchStore(this);
		return ownUnmount?.apply(this, args);
	};
	Object.defineProperty(proto, "store", {
		configurable: true,
		get() {
			return this[STORE] ?? null;
		},
		set(store) {
			if (store == null || store === this[STORE]) return;
			const watching = !!this[OFF];
			this[STORE] = store;
			if (watching || this.isConnected) watchStore(this, commit);
		},
	});
	for (const key of Object.keys((model as any).properties)) {
		Object.defineProperty(proto, key, {
			configurable: true,
			get() {
				if (this[STORE]) return this[STORE][key];
				const own = this[PROPS];
				return own && key in own ? own[key] : storeDefaults(model)[key];
			},
			set(value) {
				if (this[STORE]) {
					this[STORE].set(key, value);
					return;
				}
				const next = value == null ? storeDefaults(model)[key] : value;
				const type = fieldType(model, key);
				if (type && !type.is(next)) {
					const allowed = allowedValues(type);
					warn(
						`${model.name}.${key} can't be ${JSON.stringify(value)}` +
							(allowed ? ` (one of ${allowed.map((v) => JSON.stringify(v)).join(", ")})` : "") +
							`; it stays ${JSON.stringify(this[key])}.`,
					);
					return;
				}
				if (!this[PROPS]) this[PROPS] = {};
				this[PROPS][key] = next;
			},
		});
	}
}
