// <coach-indicator> in zh. Keys follow coach-indicator.en.ts; tools/docs-registry.ts assembles them.
export default {
	name: "引导指示环",
	description: "引导提示所指之处上跳动的圆环。",
	props: {
		ownColor: {
			description: "圆环用页面自定的颜色，代替变体的颜色。",
		},
		variant: {
			description: "随主题取色，或为不随主题的表面固定用浅色、深色。",
		},
		quiet: {
			description: "只有一个静止的圆环，而不是三个跳动的。",
		},
		label: {
			description: "圆环指向什么。留空则视作装饰。",
		},
	},
	presets: {
		ownColor: "自定颜色",
		default: "默认",
		quiet: "安静",
		danger: "危险",
		light: "浅色",
	},
};
