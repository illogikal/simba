// The playground Showcase template in zh. Keys follow playground.en.ts.
export default {
	title: "演练场",
	preset: "预设",
	presetPlaceholder: "加载预设……",
	save: "保存",
	viewCode: "查看代码",
	share: "分享",
	more: "更多",
	menu: {
		filters: "内容过滤偏好",
		delete: "删除预设",
	},
	instruction: "指令",
	instructionPlaceholder: {
		insert: "中间应该放什么？",
		edit: "修正语法。",
	},
	text: "你的文本",
	textPlaceholder: "为一家冰淇淋店写一句广告语。",
	submit: "提交",
	done: "完成",
	undo: "撤销上一次运行",
	mode: "模式",
	modes: {
		complete: "续写",
		insert: "插入",
		edit: "编辑",
	},
	model: "模型",
	models: {
		large: "大",
		medium: "中",
		small: "小",
		code: "代码",
	},
	settings: {
		temperature: {
			label: "温度",
			help: "数值越低，输出越集中、越可复现；越高则越多样。",
		},
		maxLength: {
			label: "最大长度",
			help: "一次运行最多添加的 token 数。一个 token 大约是一个单词的四分之三。",
		},
		topP: {
			label: "Top P",
			help: "下一个词只从最可能的词中选，这些词的概率加起来达到这个比例为止。",
		},
	},
	presetNames: {
		grammar: "改成规范中文",
		tweet: "推文分类",
		summary: "为小学生总结",
		translate: "翻译成法语",
	},
	presets: {
		grammar: {
			text: "他昨天没有去了市场。",
			instruction: "把这句话改成规范的中文。",
		},
		tweet: {
			text: "判断一条推文的情绪是正面、中性还是负面。\n\n推文：新的蝙蝠侠电影太好看了！\n情绪：",
			instruction: "对情绪进行分类。",
		},
		summary: {
			text: "木星是距离太阳第五近的行星，也是太阳系中最大的行星。",
			instruction: "为小学生总结这段话。",
		},
		translate: {
			text: "你们还有空房间吗？",
			instruction: "把这句话翻译成法语。",
		},
	},
	reply: {
		default: "每天， 一勺幸福。 每支甜筒都是手工制作， 用的是附近农场的水果， 没有你念不出名字的东西。",
		grammar: "他昨天没有去市场。",
		tweet: "正面",
		summary: "木星是离我们最近的大行星里最大的一个。 它大到 可以装下一千多个地球！",
		translate: "Quelles chambres avez-vous de disponibles ?",
	},
};
