// <data-picker> in zh. Keys follow data-picker.en.ts; tools/docs-registry.ts assembles them.
export default {
	name: "数据选择器",
	description: "内置了列表的组合框——国家、美国各州、时区——用自带的属性来筛选和排序，而不必把选项逐个写出。",
	props: {
		kind: {
			description: "行来自哪个列表。",
		},
		only: {
			description: '按值只保留这些："US,CA,MX"。留空表示全部。',
		},
		except: {
			description: "按值去掉这些。在 `only` 之后应用，因此始终优先。",
		},
		first: {
			description: "按给定顺序固定在顶部，位于任何标题之上。",
		},
		sections: {
			description: "当列表自带标题时，把标题画出来。",
		},
		locale: {
			description: "用哪种语言显示名称。留空表示页面所用的语言。",
		},
		icons: {
			description:
				"在每一行和字段中显示数据包自带的图标（如有）：国家和国际区号显示国旗，货币显示发行国的国旗。国旗需要调用 simba/icon-sets 的 registerIconSets()。",
		},
		names: {
			description:
				"语言的命名方式：使用页面语言（page）、使用各语言自身（own：Deutsch、日本語），或两者兼有（both：Deutsch — 德语）。始终按页面语言排序。其他列表会忽略此设置。",
		},
	},
	presets: {
		default: "所有国家",
		pinned: "常用的排在前面",
		narrowed: "只列出少数国家",
		states: "各州（分组）",
		zones: "时区（分组）",
		multiple: "多个国家",
		dialing: "电话国家代码",
		plain: "不显示旗帜",
		money: "货币",
		languages: "以语言自身的名称显示",
	},
	events: {
		input: "在字段中输入时。",
		change: "选定某一行后。",
	},
};
