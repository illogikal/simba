/**
 * What the components need from Imba's server DOM (rendering to HTML with no browser).
 *
 * The templates set `role` and the ARIA properties (ariaLabel=…, ariaBusy=…), because in a
 * browser a property set to null removes the attribute, while a dashed attribute set to null
 * would be written as the text "null". Browsers reflect those properties to attributes;
 * Imba's server elements don't, so a server render would lose every role and ARIA attribute.
 * `reflectAria` adds the missing reflection: only where a property isn't there already, so in
 * a browser it changes nothing.
 */
import { Element as ImbaElement } from "imba";

// the ARIA properties browsers reflect (ARIAMixin), plus role
const ARIA_PROPERTIES = [
	"role",
	"ariaAtomic",
	"ariaAutoComplete",
	"ariaBusy",
	"ariaChecked",
	"ariaColCount",
	"ariaColIndex",
	"ariaColSpan",
	"ariaCurrent",
	"ariaDescription",
	"ariaDisabled",
	"ariaExpanded",
	"ariaHasPopup",
	"ariaHidden",
	"ariaInvalid",
	"ariaKeyShortcuts",
	"ariaLabel",
	"ariaLevel",
	"ariaLive",
	"ariaModal",
	"ariaMultiLine",
	"ariaMultiSelectable",
	"ariaOrientation",
	"ariaPlaceholder",
	"ariaPosInSet",
	"ariaPressed",
	"ariaReadOnly",
	"ariaRequired",
	"ariaRoleDescription",
	"ariaRowCount",
	"ariaRowIndex",
	"ariaRowSpan",
	"ariaSelected",
	"ariaSetSize",
	"ariaSort",
	"ariaValueMax",
	"ariaValueMin",
	"ariaValueNow",
	"ariaValueText",
];

/** ariaValueNow → aria-valuenow, role → role */
export function ariaAttribute(property: string): string {
	return property === "role" ? "role" : `aria-${property.slice(4).toLowerCase()}`;
}

interface AttributeHolder {
	getAttribute(name: string): string | null | undefined;
	setAttribute(name: string, value: string): void;
	removeAttribute(name: string): void;
}

let reflected = false;

/** Makes `el.ariaLabel = …` (and the rest) write attributes where the DOM doesn't already. */
export function reflectAria(): void {
	if (reflected) return;
	// Imba's Element: the browser's own in a browser, Imba's server element on a server
	if (!ImbaElement) return;
	reflected = true;
	const proto = ImbaElement.prototype;
	for (const property of ARIA_PROPERTIES) {
		if (property in proto) continue;
		const attribute = ariaAttribute(property);
		Object.defineProperty(proto, property, {
			configurable: true,
			get(this: AttributeHolder) {
				return this.getAttribute(attribute) ?? null;
			},
			set(this: AttributeHolder, value: unknown) {
				if (value == null) this.removeAttribute(attribute);
				else this.setAttribute(attribute, String(value));
			},
		});
	}
}

interface TreeNode {
	childNodes?: ArrayLike<TreeNode>;
	classList?: { contains(name: string): boolean };
}

/** The first descendant with `className`, by walking the tree (Imba's server DOM has no querySelector). */
export function findByClass<T = TreeNode>(root: TreeNode, className: string): T | null {
	for (const child of Array.from(root.childNodes ?? [])) {
		if (child.classList?.contains(className)) return child as T;
		const found = findByClass<T>(child, className);
		if (found) return found;
	}
	return null;
}
