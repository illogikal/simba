import { BREADCRUMBS_SEPARATORS, BREADCRUMBS_SIZES } from "simba/breadcrumbs";
import { defineDocs, enumOptions } from "../../docs/spec";

export const breadcrumbsDocs = defineDocs({
	id: "breadcrumbs",
	tag: "Breadcrumbs",
	importFrom: "simba/breadcrumbs",
	spectrum: {
		package: "@spectrum-css/breadcrumb",
		docs: "https://opensource.adobe.com/spectrum-css/?path=/docs/components-breadcrumbs--docs",
	},
	props: {
		label: {
			type: "string",
			default: "Breadcrumbs",
			group: "accessibility",
		},
		compact: {
			type: "boolean",
			default: false,
			group: "appearance",
		},
		multiline: {
			type: "boolean",
			default: false,
			group: "appearance",
		},
		size: {
			type: "enum",
			default: "M",
			group: "appearance",
			options: enumOptions(BREADCRUMBS_SIZES),
		},
		separator: {
			type: "enum",
			default: "chevron",
			group: "appearance",
			options: enumOptions(BREADCRUMBS_SEPARATORS),
		},
		overflow: {
			type: "boolean",
			default: false,
			group: "behaviour",
		},
		moreLabel: {
			type: "string",
			default: "Show more",
			group: "accessibility",
		},
	},
	presets: [
		{ id: "default", values: {} },
		{ id: "compact", values: { compact: true } },
		{ id: "multiline", values: { multiline: true } },
		{ id: "large", values: { size: "L" } },
		{ id: "slash", values: { separator: "slash" } },
		{ id: "overflow", values: { overflow: true } },
	],
	slots: ["default"],
	sample: {
		imports: ["import { BreadcrumbItem } from 'simba/breadcrumbs'"],
		children: [
			"<BreadcrumbItem href='/'> 'Home'",
			"<BreadcrumbItem href='/reports'> 'Reports'",
			"<BreadcrumbItem href='/reports/2026'> '2026'",
			"<BreadcrumbItem current> 'Q3'",
		],
	},
});
