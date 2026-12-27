// <flag> in zh. Keys follow flag.en.ts; tools/docs-registry.ts assembles them.
export default {
	name: "旗帜",
	description:
		"国家或地区的旗帜，保持原有的形状和颜色，并向屏幕阅读器提供国家名称。图案来自 lipis 的 flag-icons（MIT），和其他图标集一样逐个加载。",
	props: {
		country: {
			description: "ISO 3166 代码：jp、br、gb；也包括一些地区，如 gb-sct、eu 和 un。大小写均可。",
		},
		square: {
			description: "正方形版本，用于圆形或方形的位置；否则使用 4:3 版本。",
		},
		size: {
			description: "旗帜的高度，以文字大小表示：它放在一行文字中。",
		},
		label: {
			description: "屏幕阅读器读出的内容。留空时为页面语言中的国家名称，因此 jp 会读作“日本”。",
		},
		decorative: {
			description: "不向屏幕阅读器说明：用于旁边已写出国家名称的旗帜。",
		},
	},
	presets: {
		default: "日本",
		large: "大",
		square: "正方形",
		region: "地区（苏格兰）",
		named: "带自己的名称",
	},
};
