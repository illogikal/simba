// <logic-button> in zh. Keys follow logic-button.en.ts; tools/docs-registry.ts assembles them.
export default {
	name: "逻辑按钮",
	description: "查询构建器里连接两条规则的「与」或「或」：按一下，就决定是两条都要满足，还是满足其一即可。",
	props: {
		operator: {
			description: "周围的规则怎么连接。",
		},
		label: {
			description: "按钮上的字。留空就用当前语言里该运算符的名字。",
		},
		readOnly: {
			description: "只显示连接方式，不作为改动的入口。",
		},
		disabled: {
			description: "已停用：指针、键盘和按下都不起作用。",
		},
	},
	presets: {
		default: "默认",
		or: "满足其一",
		readOnly: "只读",
		disabled: "已停用",
	},
	events: {
		change: "运算符已切换成另一个。",
	},
};
