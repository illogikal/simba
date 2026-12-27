// <swatch> in zh. Keys follow swatch.en.ts; tools/docs-registry.ts assembles them.
export default {
	name: "色板",
	description:
		"一种颜色或一张图片，画成一个可点选的小方块。选色本身就是一次操作，所以它是按钮；它还会说出颜色的名称，免得读屏软件只读到一个无名方块。",
	props: {
		color: {
			description: "所显示的颜色，CSS 接受的任何写法均可。",
		},
		image: {
			description: "用图片代替颜色，用于图案或照片。二者只取其一。",
		},
		label: {
			description: "该颜色的名称，朗读时代替色值读出。",
		},
		size: {
			description: "色板大小。",
		},
		shape: {
			description: "方形，或与名称并排作为列表一行时的长方形。",
		},
		rounding: {
			description: "四角的圆度。",
		},
		border: {
			description: "周围的描边。浅色描边用于深色背景；不加描边用于每条边都挨着另一块色板的网格。",
		},
		selected: {
			description: "画成已选中。",
		},
		nothing: {
			description: "完全没有颜色，画成一道斜线。",
		},
		mixed: {
			description: "选中了多项且颜色不一致，画成一道短横。",
		},
		disabled: {
			description: "置灰，按下无反应。",
		},
		value: {
			description: "当所显示的颜色并非事物本身时，它所代表的内容。",
		},
	},
	presets: {
		default: "默认",
		selected: "已选中",
		rectangle: "长方形",
		round: "全圆角",
		lightBorder: "浅色描边",
		nothing: "无颜色",
		mixed: "多种颜色",
		disabled: "已禁用",
	},
	events: {
		click: "按下时触发，附带它所代表的内容。",
	},
};
