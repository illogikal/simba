// <badge> in zh. Keys follow badge.en.ts; tools/docs-registry.ts assembles them.
export default {
	name: "徽章",
	description:
		"徽章用很小的篇幅标出状态或类别：标题旁的状态、卡片上的计数。六种语义变体带有含义，颜色本身没有，因此不要只靠颜色传达信息。",
	props: {
		ownColor: {
			description: "页面自定的颜色，代替变体的颜色。标签文字不变，所以请选一个白色文字能看清的颜色。",
		},
		label: {
			description: '徽章文字。写作标签内容（`<Badge> "草稿"`）或 `label=`。只有图标而没有文字时，它会成为无障碍名称。',
		},
		variant: {
			description:
				"含义或颜色。`accent`、`informative`、`neutral`、`positive`、`notice`、`negative` 会被当作含义，其余是用于区分类别的颜色。",
		},
		size: {
			description: "徽章尺寸。",
		},
		icon: {
			description: "文字前显示的 Spectrum 工作流图标名称。没有文字时，徽章只显示图标。",
			placeholder: "例如 Checkmark",
		},
		hideLabel: {
			description: "仅图标徽章。保留 `label`，以便屏幕阅读器能读出它。",
		},
		fixed: {
			description: "将徽章固定到容器的某条边，用于卡片或图片上的徽章。",
		},
	},
	presets: {
		ownColor: "自定颜色",
		default: "默认",
		shipped: "已发出",
		failed: "失败",
		notice: "需复核",
		category: "类别",
		large: "大号强调",
		iconOnly: "仅图标",
	},
};
