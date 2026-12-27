// <color-slider> in zh. Keys follow color-slider.en.ts; tools/docs-registry.ts assembles them.
export default {
	name: "颜色滑块",
	description: "在一条轨道上挑颜色的一个分量：画颜色区域用的色相，或者有多浓、有多亮、有多不透明。",
	props: {
		channel: {
			description: "轨道走的是颜色的哪个分量。",
		},
		color: {
			description: "颜色，双向：设置后控件移到该颜色；移动控件后它会被改写。",
		},
		hue: {
			description: "其余分量所停的色相。色相轨道不看它。",
		},
		vertical: {
			description: "竖一列而不是横一排，就是滑块立在颜色区域旁边的样子。",
		},
		length: {
			description: "轨道画多长，按 CSS 的写法。",
		},
		disabled: {
			description: "轨道拖不动，键盘也会跳过。",
		},
		x: {
			description: "颜色停住的第一个轴：HSV 里是饱和度，OKLCH 里是彩度。",
		},
		y: {
			description: "第二个轴：HSV 里是明度，OKLCH 里是亮度。",
		},
		alpha: {
			description: "颜色有多不透明。透明度轨道把这个轴从全透明拉到不透明。",
		},
		colorSpace: {
			description: "轨道工作在哪个色彩空间。知觉空间下同一行看起来一样亮，OKHSV 始终在色域内。",
		},
		format: {
			description: "交出去时怎么写：hex、rgb()、hsl() 或 oklch()。",
		},
		colors: {
			placeholder: "#fee8d2, #cfa87a, #658bb2",
			description: "用页面自己的颜色做轨道，而不是颜色的某个轴：用逗号分隔的 CSS 颜色，按顺序走过去。",
		},
		position: {
			description: "手柄在自定义轨道上的位置，0 到 1。各通道的位置保存在颜色本身里。",
		},
		validation: {
			description: "字段里的内容是否已检查过，以及结果如何。",
		},
		fullWidth: {
			description: "占满所在的一列，而不是只用自身宽度。",
		},
		helpText: {
			description: "下方的说明文字，补充标签说不完的内容。",
		},
		errorText: {
			description: "值不合法时改为显示的文字。",
		},
	},
	presets: {
		default: "色相",
		saturation: "浓度",
		alpha: "不透明度",
		oklch: "OKLCH 亮度",
		okhsv: "OKHSV",
		vertical: "竖向",
		disabled: "禁用",
		range: "自定义轨道",
		rangeOklch: "自定义轨道（OKLCH 混色）",
	},
};
