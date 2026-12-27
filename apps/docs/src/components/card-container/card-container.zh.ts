// <card-container> in zh. Keys follow card-container.en.ts; tools/docs-registry.ts assembles them.
export default {
	name: "卡片容器",
	description: "放一组卡片的网格。地方够就多排几张，并且不会把任何一张画得太窄。",
	props: {
		gap: {
			description: "卡片之间留多少空。",
		},
		minCardWidth: {
			description: "在网格减去一列之前，卡片最窄能到多窄。",
		},
		scrolls: {
			description: "改成横向滚动的一行，而不是会换行的网格。",
		},
		padded: {
			description: "整组周围留出与间隔同样大小的空。",
		},
		label: {
			description: "这一组是什么，会先被读出来。",
		},
	},
	presets: {
		default: "默认",
		wide: "宽卡片",
		scrolls: "滚动行",
		padded: "带留白",
	},
	slots: {
		default: "各张卡片。",
	},
	demo: {
		report: "季度报告",
		photos: "照片",
		notes: "会议记录",
		budget: "预算",
	},
};
