// <color-wheel> in zh. Keys follow color-wheel.en.ts; tools/docs-registry.ts assembles them.
export default {
	name: "色轮",
	description: "挑色相的圆环，中间留出位置给颜色区域去挑其余部分。两者合起来就是一整套取色器。",
	props: {
		color: {
			description: "颜色，双向：设置后控件移到该颜色；移动控件后它会被改写。",
		},
		hue: {
			description: "手柄在环上的位置，0 到 360。",
		},
		size: {
			description: "整个色轮画多宽，按 CSS 的写法。",
		},
		thickness: {
			description: "环有多厚。中间剩下的地方留给颜色区域。",
		},
		disabled: {
			description: "环拖不动，键盘也会跳过。",
		},
		withArea: {
			description: "在中间的洞里放一个颜色区域。这是这个演示的开关，不是色轮的属性：应用里由你自己嵌进去。",
		},
		colorSpace: {
			description: "环画在哪个色彩空间。两个知觉空间都把色相放在同一个亮度上。",
		},
		format: {
			description: "交出去时怎么写：hex、rgb()、hsl() 或 oklch()。",
		},
		validation: {
			description: "字段里的内容是否已检查过，以及结果如何。",
		},
		helpText: {
			description: "下方的说明文字，补充标签说不完的内容。",
		},
		errorText: {
			description: "值不合法时改为显示的文字。",
		},
	},
	presets: {
		default: "默认",
		withArea: "带颜色区域",
		oklch: "OKLCH",
		okhsv: "OKHSV",
		thick: "更厚的环",
		disabled: "禁用",
	},
	slots: {
		default: "放在中间那个洞里的东西，通常是一个颜色区域。",
	},
};
