// <color-area> in zh. Keys follow color-area.en.ts; tools/docs-registry.ts assembles them.
export default {
	name: "颜色区域",
	description: "挑选颜色有多浓、有多亮的方块；色相来自旁边的滑块或色轮。",
	props: {
		color: {
			description: "颜色，双向：设置后控件移到该颜色；移动控件后它会被改写。",
		},
		hue: {
			description: "画出方块所用的色相，0 到 360。由滑块或色轮决定。",
		},
		size: {
			description: "方块画多宽多高，按 CSS 的写法。",
		},
		disabled: {
			description: "方块拖不动，键盘也会跳过。",
		},
		x: {
			description: "方块的横向：颜色有多浓。HSV 里是饱和度，OKLCH 里是彩度。",
		},
		y: {
			description: "纵向：有多亮。HSV 里是明度，OKLCH 里是亮度。",
		},
		alpha: {
			description: "所选颜色有多不透明。它盖在手柄的棋盘格上显示。",
		},
		colorSpace: {
			description: "方块工作在哪个色彩空间。OKLCH 下同一行看起来一样亮，OKHSV 没有超出色域的角。",
		},
		format: {
			description: "交出去时怎么写：hex、rgb()、hsl() 或 oklch()。",
		},
		mode: {
			description: "方块挑的是哪两样。彩虹模式把所有色相横着铺开，不用色轮也能挑色相。",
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
		oklch: "OKLCH",
		okhsv: "OKHSV",
		muted: "灰调色",
		disabled: "禁用",
		rainbow: "彩虹",
		rainbowSaturation: "彩虹（按浓度）",
		rainbowOklch: "彩虹（OKLCH）",
	},
};
