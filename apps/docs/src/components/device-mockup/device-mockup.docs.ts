import { DEVICE_MOCKUP_KINDS } from "simba/device-mockup";
import { defineDocs, enumOptions } from "../../docs/spec";

export const deviceMockupDocs = defineDocs({
	id: "device-mockup",
	tag: "DeviceMockup",
	importFrom: "simba/device-mockup",
	props: {
		kind: { type: "enum", default: "browser", group: "appearance", options: enumOptions(DEVICE_MOCKUP_KINDS) },
		screen: { type: "string", default: "", example: "/images/screen.svg", group: "content" },
		phoneScreen: { type: "string", default: "", example: "/images/screen-small.svg", group: "content" },
		url: { type: "string", default: "", example: "simba.dev", group: "content" },
		alt: { type: "string", default: "", group: "accessibility" },
		shadow: { type: "boolean", default: true, group: "appearance" },
		wide: { type: "boolean", default: false, group: "appearance" },
	},
	slots: ["browser", "phone"],
	presets: [
		{ id: "default", values: { url: "simba.dev" } },
		{ id: "phone", values: { kind: "phone" } },
		{ id: "both", values: { kind: "both", url: "simba.dev" } },
		{ id: "flat", values: { url: "simba.dev", shadow: false } },
	],
	mods: [],
});
