// <action-button> in zh. Keys follow action-button.en.ts; tools/docs-registry.ts assembles them.
export default {
	name: "操作按钮",
	description:
		"操作按钮是工具栏和操作组里的小按钮。与普通按钮不同，它自身带有选中状态，适合“加粗”“列表视图”“显示网格”这类用途。",
	props: {
		controls: {
			description: "按钮显示和隐藏的元素的 id。设置后，selected 会被读作展开或折叠，而不是按下。",
		},
		hasPopup: {
			description:
				"按钮会打开什么，供屏幕阅读器使用（`aria-haspopup`）：`menu`、`listbox`、`tree`、`grid` 或 `dialog`，或用 `true` 表示菜单。屏幕上不会有任何变化；角标由 `hold` 绘制。",
		},
		label: {
			description: "按钮文字。使用 `hideLabel` 时，它会作为无障碍名称保留。",
		},
		icon: {
			description: "文字前显示的 Spectrum 工作流图标名称。",
			placeholder: "例如 Edit",
		},
		hideLabel: {
			description: "仅图标。保留 `label`，以便屏幕阅读器能读出它。",
		},
		size: {
			description: "按钮尺寸。",
		},
		quiet: {
			description: "在悬停之前不显示背景。",
		},
		emphasized: {
			description: "用强调色而不是灰色表示选中状态。",
		},
		static: {
			description: "将颜色固定为黑或白，用于照片或彩色横幅之上，否则主题色会被淹没。",
		},
		variant: {
			description: "颜色与含义，与按钮相同的一套。`neutral` 是 Spectrum 原本的操作按钮外观，也就是工具栏中的样子。",
		},
		look: {
			description: "填充或描边，与按钮一致。与使其变安静的 `treatment` 互相独立。",
		},
		pending: {
			description: "在标签旁显示进度圆环,保持按钮自身的颜色并略微淡化。按钮仍可获得焦点,但会忽略点击。",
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
		selected: {
			description: "按钮是否处于按下状态。会以 `aria-pressed` 传达。",
		},
		disabled: {
			description: "禁用按钮并使其变暗。",
		},
		hold: {
			description: "显示角标，表示长按还有更多内容，适用于打开菜单的按钮。",
		},
		item: {
			description: "把该按钮标记为 `<ActionGroup>` 的一项，组才能据此调整它的形状与间距。",
		},
		toggles: {
			description: "按钮是否为切换按钮。若按钮只是触发操作而不保持按下，请关闭它，同时也会移除 `aria-pressed`。",
		},
	},
	presets: {
		default: "默认",
		iconOnly: "仅图标",
		selected: "已选中",
		emphasized: "强调",
		quiet: "安静",
		hold: "长按",
		disabled: "已禁用",
		variants: "危险",
		outline: "描边成功",
		saving: "保存中",
		failing: "保存出错",
	},
};
