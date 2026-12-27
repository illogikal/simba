// <color-loupe> in zh. Keys follow color-loupe.en.ts; tools/docs-registry.ts assembles them.
export default {
	name: "颜色放大镜",
	description: "拖动手柄时从上方升起的气泡，显示手指底下的颜色——否则手指挡住的正是要挑的那一块。",
	props: {
		color: {
			description: "气泡填充的颜色。",
		},
		open: {
			description: "气泡已升起。拖动期间由各颜色组件升起它。",
		},
		disabled: {
			description: "它所属的控件不能用。",
		},
		flipped: {
			description: "翻过来挂在手柄下方。靠近窗口顶部时，否则会画到边界外面。",
		},
	},
	presets: {
		default: "升起",
		closed: "落下",
		flipped: "翻转",
	},
};
