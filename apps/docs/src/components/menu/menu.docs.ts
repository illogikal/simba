import { MENU_ROLES, MENU_SELECTIONS, MENU_SIZES } from "simba/menu";
import { defineDocs, enumOptions } from "../../docs/spec";

export const menuDocs = defineDocs({
	id: "menu",
	tag: "Menu",
	importFrom: "simba/menu",
	spectrum: {
		package: "@spectrum-css/menu",
		docs: "https://opensource.adobe.com/spectrum-css/?path=/docs/components-menu--docs",
	},
	props: {
		label: { type: "string", default: "", example: "File", group: "content" },
		size: { type: "enum", default: "M", group: "appearance", options: enumOptions(MENU_SIZES) },
		role: { type: "enum", default: "menu", group: "state", options: enumOptions(MENU_ROLES) },
		selection: { type: "enum", default: "none", group: "state", options: enumOptions(MENU_SELECTIONS) },
		roving: { type: "boolean", default: true, group: "state" },
	},
	presets: [
		{ id: "default", values: {} },
		{ id: "settings", values: { selection: "multiple", label: "View" } },
		{ id: "options", values: { role: "listbox", selection: "single", label: "Country" } },
		{ id: "large", values: { size: "L" } },
	],
	sample: {
		imports: ["import { MenuDivider, MenuItem } from 'simba/menu'"],
		children: (values) => {
			const tick = values.selection === "none" ? "" : " selected";
			return [
				`<MenuItem label='Rename'${tick}>`,
				"<MenuItem label='Duplicate' value='copy' detail='⌘D'>",
				"<MenuDivider>",
				"<MenuItem label='Delete' disabled>",
			];
		},
	},
	events: ["select"],
	slots: ["default"],
	mods: [],
});
