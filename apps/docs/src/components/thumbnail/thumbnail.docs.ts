import { THUMBNAIL_SIZES } from "simba/thumbnail";
import { defineDocs } from "../../docs/spec";

export const thumbnailDocs = defineDocs({
	id: "thumbnail",
	tag: "Thumbnail",
	importFrom: "simba/thumbnail",
	spectrum: {
		package: "@spectrum-css/thumbnail",
		docs: "https://opensource.adobe.com/spectrum-css/?path=/docs/components-thumbnail--docs",
	},
	props: {
		src: { type: "string", default: "", example: "/images/photo.svg", group: "content" },
		alt: { type: "string", default: "", example: "A headland at sunset", group: "accessibility" },
		size: {
			type: "number",
			default: 500,
			min: THUMBNAIL_SIZES[0],
			max: THUMBNAIL_SIZES[THUMBNAIL_SIZES.length - 1],
			step: 25,
			group: "appearance",
		},
		cover: { type: "boolean", default: false, group: "appearance" },
		layer: { type: "boolean", default: false, group: "appearance" },
		background: { type: "color", default: "", group: "appearance" },
		selected: { type: "boolean", default: false, group: "state" },
		disabled: { type: "boolean", default: false, group: "state" },
	},
	presets: [
		{ id: "default", values: { src: "/images/photo.svg", alt: "A headland at sunset" } },
		{ id: "transparent", values: { src: "/images/cutout.svg", alt: "A cut-out leaf" } },
		{ id: "cover", values: { src: "/images/photo.svg", alt: "A headland at sunset", cover: true } },
		{ id: "background", values: { src: "/images/cutout.svg", alt: "A cut-out leaf", background: "#f3e9d2" } },
		{ id: "selected", values: { src: "/images/photo.svg", alt: "A headland at sunset", selected: true } },
		{ id: "layer", values: { src: "/images/cutout.svg", alt: "A cut-out leaf", layer: true, selected: true } },
		{ id: "large", values: { src: "/images/photo.svg", alt: "A headland at sunset", size: 1000 } },
		{ id: "disabled", values: { src: "/images/photo.svg", alt: "A headland at sunset", disabled: true } },
	],
});
