// <slider> in zh. Keys follow slider.en.ts; tools/docs-registry.ts assembles them.
export default {
	name: "滑块",
	description: "沿轨道拖动滑柄来选取数值。适用于感觉比数字更重要的量：音量、价格上限、笔刷的柔和程度。",
	props: {
		fillColor: {
			description:
				"轨道已填充部分（或范围两个滑块之间那段）的颜色，可以是任意 CSS 颜色。留空则用 Spectrum 自己的颜色。",
		},
		value: {
			description: "滑柄的数值。范围模式下为第一个滑柄的数值。",
		},
		secondValue: {
			description: "范围模式下第二个滑柄的数值。两者不强制排序：任一滑柄都可越过另一个。",
		},
		min: {
			description: "最小值。",
		},
		max: {
			description: "最大值。",
		},
		step: {
			description: "按一次方向键或拖动一格所移动的幅度。",
		},
		range: {
			description: "两个滑柄，并填充其间的区段：一个起点和一个终点。",
		},
		ramp: {
			description: "轨道画成楔形，从无到最粗，适合没有自然单位的量。",
		},
		filled: {
			description: "从一端到滑柄为轨道着色。",
		},
		fillFrom: {
			description: "填充的起点，适用于以中心向两侧展开的滑块，例如声道平衡。",
		},
		label: {
			description: "这个数值的用途，写在轨道上方。",
		},
		showValue: {
			description: "数值本身，显示在标签行末尾。",
		},
		sideLabel: {
			description: "标签放在轨道旁边而非上方。",
		},
		ticks: {
			description: "轨道上均匀分布的刻度数量。",
		},
		tickLabels: {
			description: "刻度下方的文字：每行一个或以逗号分隔。留空即可只为部分刻度加文字。",
		},
		size: {
			description: "滑柄与轨道的尺寸。",
		},
		disabled: {
			description: "滑柄无法移动。",
		},
		name: {
			description: "表单提交该数值（范围模式下为两个数值）时使用的名称。",
		},
		hideLabel: {
			description: "标签为屏幕阅读器命名滑块，但不显示，例如播放器的进度条。",
		},
		valueText: {
			description: "用文字代替数字显示并朗读数值：例如“1:12 / 3:40”而不是“33”。不适用于范围。",
		},
	},
	presets: {
		fillColor: "自定填充色",
		default: "默认",
		filled: "填充轨道",
		fromMiddle: "从中间填充",
		range: "范围",
		ramp: "楔形",
		ticks: "刻度与文字",
		sideLabel: "标签在侧",
		disabled: "禁用",
	},
	events: {
		input: "滑柄正在移动，并带有经过的数值。",
		change: "滑柄已松开，并带有最终停留的数值。",
	},
};
