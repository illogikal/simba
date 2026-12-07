/**
 * Glue between Imba tags and their mobx-state-tree stores (button.store.imba etc.).
 *
 * - `storeActions(store)`: the `set` / `update` / `reset` actions every component store has.
 * - `storeFactory(Model)`: `createButtonStore(values)`, a store from loose values.
 * - `connectStore(Tag, Model)`: gives the tag a `store` property (your instance, or one it
 *   creates) and one property per field of the model that reads and writes that store, so
 *   `<Button variant='negative'>` and `<Button store=s>` both work. It also re-renders the
 *   tag whenever its store changes, from anywhere, while it is mounted.
 * - `watchStore(el)` / `unwatchStore(el)`: that re-rendering, for tags that wire it themselves.
 */
import {
	applySnapshot,
	getSnapshot,
	getType,
	type IAnyModelType,
	type IAnyStateTreeNode,
	onSnapshot,
} from "mobx-state-tree";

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
			if (!type.is(next)) return false;
			if (self[key] !== next) self[key] = next;
			return true;
		},
		/** Sets several fields; unknown keys and invalid values are skipped. */
		update(values: Record<string, unknown> = {}) {
			for (const [key, value] of Object.entries(values)) self.set(key, value);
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

/**
 * Adds `store` and one accessor per model field to a tag class, and re-renders the tag
 * (`imba.commit`) whenever its store changes while it is mounted. The tag's own `mount` and
 * `unmount` still run. A tag can define `createStore()` to build its default store
 * differently; by default it is `Model.create()`.
 */
export function connectStore(Tag: { prototype: any }, model: IAnyModelType) {
	const proto = Tag.prototype;
	const ownMount = proto.mount;
	const ownUnmount = proto.unmount;
	proto.mount = function (this: any, ...args: unknown[]) {
		watchStore(this, () => (globalThis as { imba?: { commit(): void } }).imba?.commit());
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
	for (const key of Object.keys((model as any).properties)) {
		Object.defineProperty(proto, key, {
			configurable: true,
			get() {
				return this.store[key];
			},
			set(value) {
				this.store.set(key, value);
			},
		});
	}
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
