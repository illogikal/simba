// <button> in zh. Keys follow button.en.ts; tools/docs-registry.ts assembles them.
export default {
	name: "按钮",
	description:
		"按钮让用户执行操作或进行导航。在一个视图中,为最重要的操作使用一个强调色按钮,其余操作使用主要或次要按钮。",
	props: {
		uiIcon: {
			description:
				"直接内联绘制的 Spectrum 界面图标（如箭头、叉号），而非按名称加载的工作流图标。两者是不同的图标集，`icon` 无法绘制这些。",
		},
		label: {
			description:
				'按钮的文本。写作标签的内容(`<Button> "Save"`)或写作 `label=`。配合 `hideLabel` 使用时,它会成为无障碍名称。',
		},
		icon: {
			description: "标签前显示的 Spectrum 工作流图标名称(`Edit`、`Delete`、`Add` 等)。",
			placeholder: "例如 Edit",
		},
		iconAfter: {
			description: "将图标显示在标签之后而不是之前。",
		},
		hideLabel: {
			description: "仅图标按钮。请保留 `label`,以便屏幕阅读器能够为其命名。",
		},
		variant: {
			description: "操作的视觉权重和含义。",
		},
		treatment: {
			description: "填充或描边。",
		},
		size: {
			description: "按钮的大小。",
		},
		noWrap: {
			description: "使标签保持单行,并用省略号截断。",
		},
		fullWidth: {
			description: "填满容器的宽度,适用于表单、对话框和窄屏。",
		},
		disabled: {
			description: "不可交互。点击永远不会触发您的处理函数。",
		},
		pending: {
			description: "在标签旁显示进度圆环,保持按钮自身的颜色并略微淡化。按钮仍可获得焦点,但会忽略点击。",
		},
		href: {
			description: "渲染一个带按钮样式的 `<a>`。",
			placeholder: "https://…",
		},
		target: {
			description: '链接目标。`_blank` 还会设置 `rel="noopener noreferrer"`。',
			placeholder: "_blank",
		},
		type: {
			description:
				"原生按钮类型,用于表单内的按钮。不要把 `submit` 和 `action=` 一起用:一次点击会既提交表单又运行操作,工作会执行两次(开发时按钮会发出警告)。",
		},
		pendingLabel: {
			description: "等待状态下标签之后朗读的词(“Save pending”)。设置它以进行翻译。",
		},
		succeeded: {
			description: "显示成功状态:成功样式、对勾和 `successLabel`。由 `action=` 在操作完成后设置,也可以自行设置。",
		},
		successLabel: {
			description: "成功时显示的标签(“已保存”)。留空则保留原标签。",
		},
		successDuration: {
			description: "成功状态显示的时长(毫秒)。0 表示保持到下一次点击。",
		},
		failed: {
			description:
				"显示错误:danger 样式、警告图标和 `errorLabel`。由 `action=` 在操作失败或超时时设置,也可以自行设置。",
		},
		errorLabel: {
			description: "出错时显示的标签(“失败”)。留空则保留原标签。",
		},
		errorDuration: {
			description: "错误显示的时长(毫秒)。0 表示保持到下一次点击。",
		},
		timeout: {
			description: "`action=` 在以 TimeoutError 放弃之前等待的毫秒数。0 表示一直等到完成。",
		},
		warned: {
			description:
				"显示警告:warning 样式、警告图标和 `warningLabel`。当操作以 `{ warning }` 完成时由 `action=` 设置,也可以自行设置。",
		},
		warningLabel: {
			description: "警告时显示的标签(“部分发送”)。留空则保留原标签。",
		},
		retries: {
			description: "遇到可重试的错误(网络或 5xx)后,`action=` 再尝试的次数。",
		},
		retryDelay: {
			description: "第一次重试前等待的毫秒数;之后每次重试等待时间翻倍。",
		},
		slowAfter: {
			description: "等待超过这么多毫秒后,按钮显示 `slowLabel`。0 表示从不显示。",
		},
		slowLabel: {
			description: "耗时较长时的标签(“仍在发送…”)。留空则保留原标签。",
		},
		slow: {
			description: "等待时间超过 `slowAfter`:显示 `slowLabel`。由按钮自己设置。",
		},
		waitSeconds: {
			description: "遇到频率限制(带 `retryAfter` 的错误)后按钮锁定的秒数,会倒计时。",
		},
		waitLabel: {
			description: "锁定期间的标签;`{seconds}` 是倒计时(“{seconds} 秒后重试”)。留空则保留原标签。",
		},
	},
	slots: {
		default: "标签。提供时会替换 label。",
	},
	events: {
		click: "按钮上的原生点击事件。在 `disabled` 或 `pending` 时不会发送。",
	},
	presets: {
		default: "默认",
		savePrimaryAction: "保存(主要操作)",
		cancel: "取消",
		delete: "删除",
		iconOnly: "仅图标",
		publish: "发布(成功)",
		saving: "保存中…",
		saveWithFeedback: "带反馈的保存(点击试试)",
		overAnImage: "图片之上",
		link: "链接",
	},
};
