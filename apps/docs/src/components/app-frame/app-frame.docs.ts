import { defineDocs } from "../../docs/spec";

export const appFrameDocs = defineDocs({
	id: "app-frame",
	tag: "AppFrame",
	importFrom: "simba/app-frame",
	props: {
		stickyHeader: { type: "boolean", default: true, group: "behaviour" },
		navWidth: { type: "string", default: "220", group: "appearance" },
		asideWidth: { type: "string", default: "280", group: "appearance" },
		narrowAt: { type: "string", default: "760", group: "behaviour" },
		navOpen: { type: "boolean", default: false, group: "state" },
		contained: { type: "boolean", default: false, example: true, group: "appearance" },
		navLabel: { type: "string", default: "Navigation", group: "accessibility" },
		menuLabel: { type: "string", default: "Menu", group: "accessibility" },
	},
	presets: [
		{ id: "default", values: { contained: true, asideWidth: "180" } },
		{ id: "narrow", values: { contained: true, narrowAt: "2000" } },
		{ id: "narrowOpen", values: { contained: true, narrowAt: "2000", navOpen: true } },
	],
	slots: ["header", "nav", "default", "aside", "footer"],
	sample: {
		imports: ["import { SideNav, SideNavItem } from 'simba/side-nav'"],
		children: [
			"<strong slot='header'> 'Simba'",
			"<SideNav slot='nav' label='Sections' value='/inbox'>",
			"\t<SideNavItem label='Inbox' href='/inbox'>",
			"\t<SideNavItem label='Sent' href='/sent'>",
			"<p> 'The page.'",
		],
	},
});
