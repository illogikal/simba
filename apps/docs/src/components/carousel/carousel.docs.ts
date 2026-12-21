import { CAROUSEL_MOTION } from "simba/carousel";
import { defineDocs, enumOptions } from "../../docs/spec";

export const carouselDocs = defineDocs({
	id: "carousel",
	tag: "Carousel",
	importFrom: "simba/carousel",
	props: {
		index: { type: "number", default: 0, group: "state" },
		count: { type: "number", default: 0, group: "state", hidden: true },
		perView: { type: "number", default: 1, group: "appearance" },
		autoplay: { type: "boolean", default: false, group: "behaviour" },
		interval: { type: "number", default: 6000, group: "behaviour" },
		motion: { type: "enum", default: "step", group: "behaviour", options: enumOptions(CAROUSEL_MOTION) },
		speed: { type: "number", default: 0, min: 0, max: 8000, step: 100, group: "behaviour" },
		loop: { type: "boolean", default: false, group: "behaviour" },
		arrows: { type: "boolean", default: true, group: "appearance" },
		dots: { type: "boolean", default: true, group: "appearance" },
		label: { type: "string", default: "", example: "Our rooms", group: "content" },
		previousLabel: { type: "string", default: "Previous", group: "content" },
		nextLabel: { type: "string", default: "Next", group: "content" },
	},
	presets: [
		{ id: "default", values: { label: "Our rooms" } },
		{ id: "shelf", values: { label: "Our rooms", perView: 3, dots: false } },
		{ id: "autoplay", values: { label: "Our rooms", autoplay: true, interval: 2500, loop: true } },
		{
			id: "drifting",
			values: { label: "Our logos", autoplay: true, motion: "continuous", perView: 3, dots: false, arrows: false },
		},
		{
			id: "slowStep",
			values: { label: "Our rooms", autoplay: true, interval: 3000, speed: 1600, loop: true },
		},
		{ id: "bare", values: { label: "Our rooms", arrows: false } },
	],
	events: ["change"],
	slots: ["default"],
	sample: {
		imports: ["import { Carousel } from 'simba/carousel'"],
		children: ["<img src='/images/photo.svg' alt=''>", "<img src='/images/photo.svg' alt=''>"],
	},
	mods: [
		"--mod-carousel-gap",
		"--mod-carousel-dot-size",
		"--mod-carousel-dot-color",
		"--mod-carousel-dot-color-current",
	],
});
