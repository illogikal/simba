import { defineDocs } from "../../docs/spec";

export const sideNavDocs = defineDocs({
	id: "side-nav",
	tag: "SideNav",
	importFrom: "simba/side-nav",
	spectrum: {
		package: "@spectrum-css/sidenav",
		docs: "https://opensource.adobe.com/spectrum-css/?path=/docs/components-side-nav--docs",
	},
	props: {
		multiLevel: { type: "boolean", default: false, group: "appearance" },
		hasIcon: { type: "boolean", default: false, group: "appearance" },
		label: { type: "string", default: "", example: "Sections", group: "content" },
		value: { type: "string", default: "", example: "reports", group: "state" },
		disabled: { type: "boolean", default: false, group: "state" },
	},
	presets: [
		{ id: "default", values: { label: "Sections", value: "reports" } },
		{ id: "icons", values: { label: "Sections", value: "reports", hasIcon: true } },
		{ id: "multiLevel", values: { label: "Library", value: "daily", multiLevel: true } },
		{ id: "disabled", values: { label: "Sections", value: "reports", disabled: true } },
	],
	slots: ["default"],
	binding: {
		code: ["def changed e", "\trouter.go(e.detail.value)"],
		attribute: "@select=changed",
	},
	events: ["select"],
	sample: {
		imports: ["import { SideNavItem } from 'simba/side-nav'"],
		// the sample follows the demo: a multi-level nav shows headings with items under them,
		// which is a different set of items from the flat one, and the icons come and go with
		// `hasIcon`. Written out flat, the code said one thing while the preview showed another.
		children: (values) => {
			const icon = (name: string) => (values.hasIcon ? ` icon='${name}'` : "");
			return values.multiLevel
				? [
						"<SideNavItem heading='Recent'>",
						`\t<SideNavItem label='Daily' value='daily'${icon("ChartBarVert")}>`,
						`\t<SideNavItem label='Weekly' value='weekly'${icon("ChartBarVert")}>`,
						"<SideNavItem heading='Everything'>",
						`\t<SideNavItem label='Settings' value='settings'${icon("Settings")}>`,
					]
				: [
						`<SideNavItem label='Overview' value='overview'${icon("Home")}>`,
						`<SideNavItem label='Reports' value='reports'${icon("ChartBarVert")}>`,
						`<SideNavItem label='Settings' value='settings'${icon("Settings")}>`,
					];
		},
	},
	mods: ["--mod-sidenav-item-background-color-selected", "--mod-sidenav-item-text-color"],
});
