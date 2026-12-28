// The words the docs site shows for <color-editor>. Assembled by tools/docs-registry.ts.
export default {
	name: "颜色编辑器",
	description:
		"直接放在页面上的取色器各部件：页面自己的颜色、最近使用的颜色、带色相滑块或色环的方块、透明度滑块、吸管和色彩空间选择。颜色字段会在弹出框中打开一个。",
	props: {
		value: {
			description: "颜色，可用任何 CSS 写法；选定后按所选格式写出。",
		},
		label: {
			description: "这是什么的颜色，会与该组一起朗读。",
		},
		colorSpace: {
			description: "方块和滑块使用的色彩空间。",
		},
		format: {
			description: "选定颜色的写法。",
		},
		variant: {
			description: "用方块下方的滑块选色相（area），或用围绕方块的色环（wheel）。",
		},
		alpha: {
			description: "颜色是否可以半透明。关闭时没有透明度滑块。",
		},
		palette: {
			description: "优先提供的页面自有颜色：每行一个或用逗号分隔。",
		},
		spacePicker: {
			description: "允许读者更改色彩空间。",
		},
		eyedropper: {
			description: "可从屏幕任意位置取色的按钮。仅在浏览器支持时显示（Chrome 和 Edge）。",
		},
		recent: {
			description: "记住在此选择的颜色并再次提供，最新的在前。仅保存在内存中。",
		},
		recentColors: {
			description: "记住的颜色，最新的在前。页面可以填写它以保留这些颜色。",
		},
		recentLimit: {
			description: "记住多少个最近使用的颜色。",
		},
		size: {
			description: "方块的宽度。",
		},
		disabled: {
			description: "可见，但无法选择任何内容。",
		},
	},
	events: {
		change: "选定了颜色：松开方块或滑块、按下色板或使用吸管时。",
		input: "方块或滑块仍在移动时的颜色。",
	},
	presets: {
		default: "默认",
		wheel: "用色环选色相",
		palette: "附带常用颜色",
		recent: "最近使用的颜色",
		oklch: "使用 OKLCH",
		opaque: "不透明",
		disabled: "已禁用",
	},
};
