/**
 * 中文(简体)。翻译自 locales/en.ts;键名和 `%{…}` 占位符保持一致(详见该文件及
 * ../index.ts)。`one`/`other` 为复数形式(中文不区分,两者取值相同)。`code` 和
 * [link](/path) 由 docs/rich.imba 渲染,请原样保留。
 */
import type { Messages } from "../index";

const zh: Messages = {
	guides: {
		getStarted: "快速入门",
		preview: "组件预览",
		variables: "CSS 变量",
		theme: "主题",
		colors: "色彩工作室",
		formSubmit: "表单提交",
		why: "为什么选 simba",
	},
	app: {
		brandName: "Simba",
		pageTitle: "%{name} · simba",
		pageFailed: "页面的这部分没有加载成功。",
		retry: "重试",
		components: "组件",
		guides: "指南",
		siteNav: "站点",
		home: {
			description:
				"采用 Adobe Spectrum 风格的 Imba 组件。每个组件由三个 Imba 文件组成:标签、复制到 Imba 中的 Spectrum CSS(.styles.imba),以及包含其全部数据的 mobx-state-tree store(.store.imba)。这里的页面提供实时预览、选项、双向代码编辑器、API 以及 Spectrum 的 --mod-* 覆盖项。",
			useComponent: "使用一个组件",
			why: "为什么选 simba？",
		},
		notFound: {
			title: "未找到",
			body: "%{path} 没有对应的页面。",
			back: "返回概览",
		},
	},
	vision: {
		none: "正常",
		protanopia: "红色盲",
		protanomaly: "红色弱",
		deuteranopia: "绿色盲",
		deuteranomaly: "绿色弱",
		tritanopia: "蓝色盲",
		tritanomaly: "蓝色弱",
		achromatopsia: "全色盲",
	},
	docPage: {
		tabs: {
			options: "选项",
			code: "代码",
			api: "API",
			mods: "Mods",
		},
		backgrounds: {
			auto: "自动",
			default: "页面",
			light: "浅色",
			dark: "深色",
			checker: "棋盘格",
		},
		previewRegion: "%{name} 预览",
		preset: "预设",
		custom: "自定义",
		background: "背景",
		vision: "视觉",
		linkCopied: "链接已复制",
		copyLink: "复制链接",
		reset: "重置",
		noPreview: "%{id} 没有预览。",
		sections: "文档部分",
		code: {
			problems: {
				one: "%{count} 个问题 — 预览将保留上一次有效的代码",
				other: "%{count} 个问题 — 预览将保留上一次有效的代码",
			},
			hint: "编辑代码:预览和选项会随之更新",
			copied: "已复制",
			copy: "复制代码",
			issue: "第 %{line} 行: %{message}",
		},
	},
	theme: {
		color: {
			label: "主题",
			light: "浅色",
			dark: "深色",
			system: "系统",
		},
		scale: {
			label: "缩放",
			medium: "中",
			large: "大",
		},
		dir: {
			label: "方向",
			ltr: "从左到右",
			rtl: "从右到左",
		},
		express: "Express",
		language: "语言",
	},
	api: {
		props: "Props",
		slots: "插槽",
		events: "事件",
		name: "名称",
		description: "描述",
		type: "类型",
		default: "默认值",
		styles: "样式: ",
		spectrumDocs: "Spectrum CSS 文档",
		iconType: "工作流图标名称",
	},
	docs: {
		coerce: {
			boolean: "需要 yes 或 no",
			number: "需要一个数字",
			enum: "需要以下值之一: %{values}",
			text: "需要文本",
		},
		groups: {
			behaviour: "行为",
			props: "Props",
			content: "内容",
			appearance: "外观",
			state: "状态",
			link: "链接",
			form: "表单",
			icon: "图标",
			accessibility: "无障碍",
			progress: "进度",
		},
		values: {
			square: "常规方块",
			"hue-lightness": "彩虹：色相与亮度",
			"hue-saturation": "彩虹：色相与浓度",
			hsv: "HSV",
			oklch: "OKLCH",
			hex: "Hex",
			rgb: "rgb()",
			hsl: "hsl()",
			x: "浓度",
			y: "亮度",
			hue: "色相",
			saturation: "浓度",
			value: "亮度",
			alpha: "不透明度",
			center: "居中",
			"space-between": "两端对齐",
			vertical: "竖放",
			horizontal: "横放",
			overBackground: "在背景之上",
			staticWhite: "固定白",
			pointerdown: "按下时",
			click: "松开时",
			start: "起始边",
			end: "结束边",
			compact: "紧凑",
			regular: "常规",
			spacious: "宽松",
			checkbox: "角上标记",
			ordered: "编号",
			highlight: "仅高亮",
			image: "图片",
			file: "文件",
			folder: "文件夹",
			chevron: "尖角符号",
			slash: "斜杠",
			dot: "圆点",
			toolbar: "工具栏",
			group: "组",
			left: "字段左侧",
			right: "字段右侧",
			informative: "信息",
			neutral: "中性",
			positive: "正向",
			notice: "提醒",
			negative: "负向",
			gray: "灰色",
			red: "红色",
			orange: "橙色",
			yellow: "黄色",
			chartreuse: "黄绿色",
			celery: "芹菜绿",
			green: "绿色",
			seafoam: "海沫绿",
			cyan: "青色",
			indigo: "靛蓝",
			purple: "紫色",
			fuchsia: "品红",
			magenta: "洋红",
			blue: "蓝色",
			none: "不固定",
			"block-start": "顶部",
			"block-end": "底部",
			"inline-start": "起始",
			"inline-end": "末端",
			online: "在线",
			idle: "离开",
			busy: "忙碌",
			offline: "离线",
			XXXS: "超超小",
			XXXL: "超超大",
			standard: "标准",
			quiet: "安静",
			white: "固定白色",
			black: "固定黑色",
			default: "默认",
			current: "当前文字颜色",
			XXS: "超超小",
			XS: "超小",
			S: "小",
			M: "中",
			L: "大",
			XL: "超大",
			XXL: "超超大",
			accent: "强调色",
			primary: "主要",
			secondary: "次要",
			success: "成功",
			danger: "危险",
			warning: "警告",
			info: "信息",
			light: "浅色",
			dark: "深色",
			fill: "填充",
			outline: "描边",
		},
	},
	components: {
		"color-wheel": {
			name: "色轮",
			description: "挑色相的圆环，中间留出位置给颜色区域去挑其余部分。两者合起来就是一整套取色器。",
			props: {
				hue: { description: "手柄在环上的位置，0 到 360。" },
				size: { description: "整个色轮画多宽，按 CSS 的写法。" },
				thickness: { description: "环有多厚。中间剩下的地方留给颜色区域。" },
				disabled: { description: "环拖不动，键盘也会跳过。" },
				withArea: {
					description: "在中间的洞里放一个颜色区域。这是这个演示的开关，不是色轮的属性：应用里由你自己嵌进去。",
				},
				colorSpace: { description: "环画在哪个色彩空间。OKLCH 的环把所有色相放在同一个亮度上。" },
				format: { description: "交出去时怎么写：hex、rgb()、hsl() 或 oklch()。" },
			},
			presets: { default: "默认", withArea: "带颜色区域", oklch: "OKLCH", thick: "更厚的环", disabled: "禁用" },
			slots: { default: "放在中间那个洞里的东西，通常是一个颜色区域。" },
		},
		"color-slider": {
			name: "颜色滑块",
			description: "在一条轨道上挑颜色的一个分量：画颜色区域用的色相，或者有多浓、有多亮、有多不透明。",
			props: {
				channel: { description: "轨道走的是颜色的哪个分量。" },
				hue: { description: "其余分量所停的色相。色相轨道不看它。" },
				vertical: { description: "竖一列而不是横一排，就是滑块立在颜色区域旁边的样子。" },
				length: { description: "轨道画多长，按 CSS 的写法。" },
				disabled: { description: "轨道拖不动，键盘也会跳过。" },
				x: { description: "颜色停住的第一个轴：HSV 里是饱和度，OKLCH 里是彩度。" },
				y: { description: "第二个轴：HSV 里是明度，OKLCH 里是亮度。" },
				alpha: { description: "颜色有多不透明。透明度轨道把这个轴从全透明拉到不透明。" },
				colorSpace: { description: "轨道工作在哪个色彩空间。OKLCH 下同一行看起来一样亮。" },
				format: { description: "交出去时怎么写：hex、rgb()、hsl() 或 oklch()。" },
				colors: {
					placeholder: "#fee8d2, #cfa87a, #658bb2",
					description: "用页面自己的颜色做轨道，而不是颜色的某个轴：用逗号分隔的 CSS 颜色，按顺序走过去。",
				},
				position: { description: "手柄在自定义轨道上的位置，0 到 1。各通道的位置保存在颜色本身里。" },
			},
			presets: {
				default: "色相",
				saturation: "浓度",
				alpha: "不透明度",
				oklch: "OKLCH 亮度",
				vertical: "竖向",
				disabled: "禁用",
				range: "自定义轨道",
				rangeOklch: "自定义轨道（OKLCH 混色）",
			},
		},
		"color-area": {
			name: "颜色区域",
			description: "挑选颜色有多浓、有多亮的方块；色相来自旁边的滑块或色轮。",
			props: {
				hue: { description: "画出方块所用的色相，0 到 360。由滑块或色轮决定。" },
				size: { description: "方块画多宽多高，按 CSS 的写法。" },
				disabled: { description: "方块拖不动，键盘也会跳过。" },
				x: { description: "方块的横向：颜色有多浓。HSV 里是饱和度，OKLCH 里是彩度。" },
				y: { description: "纵向：有多亮。HSV 里是明度，OKLCH 里是亮度。" },
				alpha: { description: "所选颜色有多不透明。它盖在手柄的棋盘格上显示。" },
				colorSpace: { description: "方块工作在哪个色彩空间。OKLCH 下同一行看起来一样亮。" },
				format: { description: "交出去时怎么写：hex、rgb()、hsl() 或 oklch()。" },
				mode: { description: "方块挑的是哪两样。彩虹模式把所有色相横着铺开，不用色轮也能挑色相。" },
			},
			presets: {
				default: "默认",
				oklch: "OKLCH",
				muted: "灰调色",
				disabled: "禁用",
				rainbow: "彩虹",
				rainbowSaturation: "彩虹（按浓度）",
				rainbowOklch: "彩虹（OKLCH）",
			},
		},
		"color-loupe": {
			name: "颜色放大镜",
			description: "拖动手柄时从上方升起的气泡，显示手指底下的颜色——否则手指挡住的正是要挑的那一块。",
			props: {
				color: { description: "气泡填充的颜色。" },
				open: { description: "气泡已升起。拖动期间由各颜色组件升起它。" },
				disabled: { description: "它所属的控件不能用。" },
				flipped: { description: "翻过来挂在手柄下方。靠近窗口顶部时，否则会画到边界外面。" },
			},
			presets: { default: "升起", closed: "落下", flipped: "翻转" },
		},
		"color-handle": {
			name: "颜色手柄",
			description: "在区域、滑块或色轮上标出所选颜色的那个圆环。各颜色组件都会自己放一个，很少需要单独写。",
			props: {
				color: { description: "环里的颜色：手柄此刻落在什么颜色上。" },
				focused: { description: "它所属的控件拿到了键盘焦点。" },
				disabled: { description: "它所属的控件不能用。" },
			},
			presets: { default: "默认", focused: "聚焦", translucent: "半透明", disabled: "禁用" },
		},
		"coach-mark": {
			name: "引导提示",
			description: "产品导览停靠的卡片：一个标题、一张图、关于页面上某一件事的几句话，以及把导览推进下去的按钮。",
			props: {
				title: { description: "标题：这一站要讲的那一件事。" },
				step: { description: "这是第几站。只有和总数一起时才显示。" },
				steps: { description: "导览一共有几站。只有和当前站一起时才显示。" },
				image: { description: "文字上方的一张图或一段短视频，用网址给出。" },
				imageAlt: { description: "图里是什么，给看不见它的人。" },
				mobile: { description: "窄版式：按钮撑开，菜单挪位，就是 Spectrum 在手机上的画法。" },
				open: { description: "卡片是否显示。导览走到这一站时出现，离开后收起。" },
			},
			presets: { default: "默认", withImage: "带图", alone: "单独一张", mobile: "窄版", shut: "收起" },
			slots: {
				menu: "标题旁的菜单，用来退出或跳过导览。",
				footer: "推进导览的按钮。",
				default: "这一站要说的内容。",
			},
			demo: {
				body: "把一长串列表收窄到你要找的那些。",
				previous: "上一步",
				next: "下一步",
				show: "显示提示",
				hide: "隐藏提示",
			},
		},
		clickout: {
			name: "外部点击",
			description: "当按压落在它所包裹的范围之外时通知页面——每个可关闭的东西都需要的那一小块。",
			props: {
				enabled: { description: "不把包裹从页面里拿掉，只是停止监听。" },
				on: { description: "响应哪一下：按下时，还是松开时。" },
				includeBlur: { description: "把另一个框架里的按压或切换标签页也算作外部按压。" },
			},
			presets: { default: "默认", onClick: "点击时", withBlur: "含失焦", off: "关闭" },
			slots: { default: "用来判断内外的那块内容。" },
			demo: {
				panel: "请点我外面",
				inside: "上次按压：内部",
				outside: "上次按压：外部",
				waiting: "还没有按压",
				off: "未在监听",
			},
		},
		"card-container": {
			name: "卡片容器",
			description: "放一组卡片的网格。地方够就多排几张，并且不会把任何一张画得太窄。",
			props: {
				gap: { description: "卡片之间留多少空。" },
				minCardWidth: { description: "在网格减去一列之前，卡片最窄能到多窄。" },
				scrolls: { description: "改成横向滚动的一行，而不是会换行的网格。" },
				padded: { description: "整组周围留出与间隔同样大小的空。" },
				label: { description: "这一组是什么，会先被读出来。" },
			},
			presets: { default: "默认", wide: "宽卡片", scrolls: "滚动行", padded: "带留白" },
			slots: { default: "各张卡片。" },
			demo: { report: "季度报告", photos: "照片", notes: "会议记录", budget: "预算" },
		},
		"gallery-card": {
			name: "画廊卡片",
			description: "主要由图构成的卡片，适合整墙排开：照片、模板、封面。",
			props: {
				title: { description: "图下方的卡片名字。" },
				subtitle: { description: "名字下面的第二行。" },
				description: { description: "关于图里有什么的一两句话。" },
				coverPhoto: { description: "构成卡片主体的那张图。" },
				ratio: { description: "图的高相对于宽的比例，写成 CSS 比值。" },
				selection: { description: "如何显示选中：角上的对勾、顺序编号、整体着色，或都不显示。" },
				selected: { description: "卡片已被选中。" },
				order: { description: "在有序选择里这张卡片排第几。为 0 时只显示空圈。" },
			},
			presets: { default: "默认", wide: "宽", ordered: "带编号", checkbox: "选中并打勾" },
			slots: { preview: "用来代替封面图的图。", actions: "标题旁的按钮。", default: "其余内容，放在正文下方。" },
		},
		"coach-indicator": {
			name: "引导指示环",
			description: "引导提示所指之处上跳动的圆环。",
			props: {
				variant: { description: "随主题取色，或为不随主题的表面固定用浅色、深色。" },
				quiet: { description: "只有一个静止的圆环，而不是三个跳动的。" },
				label: { description: "圆环指向什么。留空则视作装饰。" },
			},
			presets: { default: "默认", quiet: "安静", danger: "危险", light: "浅色" },
		},
		"clear-button": {
			name: "清除按钮",
			description: "那个小圆叉：清空输入框、摘掉标签，或把图片从上传里撤下来。",
			props: {
				label: { description: "它清除的是什么。按钮只有一个叉没有文字，没有这项就什么也说明不了。" },
				size: { description: "按钮和叉的大小。" },
				treatment: { description: "页面上用标准，彩色或图片上用背景之上，深色表面上用固定白。" },
				quiet: { description: "指针移上去之前不画圆形背景。" },
				disabled: { description: "按钮按不动。" },
			},
			presets: { default: "默认", quiet: "安静", overBackground: "在背景之上", disabled: "禁用" },
		},
		checkbox: {
			name: "复选框",
			description: "一个取勾选、未勾选或两者之间的方框。旁边的文字也是控件的一部分：点文字也能勾上。",
			props: {
				label: { description: "方框旁边的文字。" },
				size: { description: "方框及其文字的大小。" },
				checked: { description: "方框已勾选。" },
				indeterminate: { description: "既非勾选也非未勾选：下属只勾了一部分时，父级方框显示的横线。" },
				emphasized: { description: "当这个选择分量较重时使用的强调色对勾。" },
				invalid: { description: "勾或不勾的当前状态不合要求。" },
				readOnly: { description: "看得到、读得出，但改不了。与禁用不同，它仍留在 Tab 顺序里。" },
				disabled: { description: "方框勾不动，键盘也会跳过。" },
				name: { description: "表单提交时用的名称。" },
				value: { description: "勾选时表单提交的值。" },
			},
			presets: { default: "默认", checked: "已勾选", indeterminate: "半选", disabled: "禁用" },
		},
		card: {
			name: "卡片",
			description: "页面上的一样东西——一个文件、一个项目、一个人——配上它的图、名字和一两句说明。",
			props: {
				title: { description: "卡片的名字，第一行字。" },
				subtitle: { description: "名字下面的第二行：类型、大小、日期。" },
				description: { description: "关于卡片所代表之物的一两句话。" },
				coverPhoto: { description: "顶部横过去的图；卡片横放时改放在旁边。" },
				footer: { description: "正文下方的小字。卡片横放时 Spectrum 不画它。" },
				variant: { description: "标准把卡片画成带边框的面；安静去掉边框。" },
				orientation: { description: "竖着放，图在字上方；或横着放，图在字旁边。" },
				selectable: { description: "卡片可被选中：它响应点击和回车，并说明自己是什么。" },
				selected: { description: "卡片已被选中。" },
				dropTarget: { description: "有东西正被拖到卡片上。" },
			},
			presets: { default: "默认", quiet: "安静", horizontal: "横放", selectable: "已选中" },
			slots: { preview: "用来代替封面图的图。", actions: "标题旁的按钮。", default: "其余内容，放在正文下方。" },
		},
		"button-group": {
			name: "按钮组",
			description: "对话框、表单或卡片末尾的那几个按钮——属于同一组、被当作一个整体来读的按钮。",
			props: {
				size: { description: "按钮之间间隔的大小。按钮自身的大小由按钮各自决定。" },
				vertical: { description: "把按钮竖着排成一列，宽度统一为最宽的那个。" },
				alignment: { description: "地方有余时按钮靠在哪一侧。" },
				label: { description: "这组按钮是做什么的，会先被读出来。" },
			},
			presets: { default: "默认", vertical: "竖排", end: "靠末端", compact: "紧凑" },
			slots: { default: "各个按钮。" },
			demo: { save: "保存", cancel: "取消" },
		},
		"audio-player": {
			name: "音频播放器",
			description: "播放声音，并带上所需的控件：播放与暂停、进度条、时间、音量和速度。",
			props: {
				src: { description: "要播放的声音。audio 元素能加载的都行：文件、流、data URI。" },
				label: { description: "正在播放的内容，显示在控件上方。没什么可写时就不显示。" },
				size: { description: "播放器及其文字的大小。" },
				download: { description: "在其他控件旁提供声音的下载。" },
				loop: { description: "播完后从头再来。" },
				autoplay: { description: "声音可以播放就开始。浏览器只在静音时允许这样。" },
				disabled: { description: "控件还在，但按不动。" },
				playing: { description: "声音是否正在播放。按播放按钮也会回到这里。" },
				muted: { description: "是否静音。原本的音量仍然保留。" },
				volume: { description: "音量，从 0 到 1。" },
				rate: { description: "播放速度。1 为原速。" },
			},
			presets: { default: "默认", labelled: "带标签", large: "大", disabled: "禁用" },
		},
		"action-menu": {
			name: "操作菜单",
			description: "一个按钮，按下后打开一份简短的操作列表。各行是它的子元素；选中一行会说明选了哪一项，并关闭菜单。",
			props: {
				size: { description: "按钮与各行的大小。" },
				label: { description: "按钮的用途。它只有图标没有文字，没有这项就什么也说明不了。" },
				icon: { description: "按钮上的图标。操作菜单几乎都用三个点。" },
				alignment: { description: "菜单与按钮的哪一边对齐。" },
				quiet: { description: "在指针移上去之前不画按钮的背景。" },
				disabled: { description: "按钮按不动，菜单也打不开。" },
				open: { description: "菜单是否显示。以其他方式关闭也会回到这里。" },
			},
			presets: { default: "默认", open: "打开", quiet: "安静", disabled: "禁用" },
			demo: { rename: "重命名", duplicate: "复制", rulers: "显示标尺", delete: "删除" },
			slots: { default: "各行，写作 `<ActionMenuItem>` 子元素。" },
		},
		accordion: {
			name: "手风琴",
			description:
				"一摞可折叠的区块：每一块都是一个可按下的标题，以及它藏起来的内容。区块是它的子元素，各自记着自己是否展开。",
			props: {
				size: { description: "标题的尺寸，以及它所占的空间。" },
				density: { description: "每个标题占多少空间。regular 是 Spectrum 原本的值。" },
				single: { description: "打开一个就关掉其它，适合一次只读一段的清单。" },
				disabled: { description: "让所有区块停用。单个区块也可以单独停用。" },
			},
			presets: { default: "默认", single: "一次一个", compact: "紧凑", spacious: "宽松", disabled: "已停用" },
			demo: {
				shippingLabel: "配送",
				shipping: "三天送达；在收银台说一声，也可以次日达。",
				returnsLabel: "退货",
				returns: "三十天内无需理由，只要连同原包装一起寄回。",
				warrantyLabel: "保修",
				warranty: "自发货之日起两年，含零件与工时。",
			},
			slots: { default: "各区块，作为 `<AccordionItem>` 子元素。" },
		},
		"asset-list": {
			name: "素材列表",
			description:
				"一份清单：文件、文件夹、声音、图片，各自带着名字和类型。它是一棵树——文件夹那一行容纳它下面的行。行就是它的子元素。",
			props: {
				label: { description: "这是一份关于什么的清单。没有名称的树，屏幕阅读器无从提示。" },
				selectable: { description: "为每一行加上勾选框，用于需要选取的清单。" },
			},
			presets: { default: "默认", selectable: "可选取" },
			demo: { report: "报告.pdf", photos: "照片", picture: "boat.jpg", track: "主题.wav" },
			slots: { default: "各行，作为 `<AssetListItem>` 子元素。文件夹的行又以其子元素为内容。" },
		},
		"asset-card": {
			name: "素材卡片",
			description:
				"图库里的一件东西：它的图、它的名字，以及值得一提的内容。可被选中的卡片是一个控件——它只报告被选中，含义交给应用决定。",
			props: {
				title: { description: "这件东西的名字。" },
				detail: { description: "名字旁的小字：文件类型、大小、日期。" },
				content: { description: "标题下的一两行。子元素会取代它。" },
				kind: { description: "没有图片时它代表什么：文件或文件夹。" },
				src: { description: "图片。" },
				selection: { description: "如何显示选中：角上的标记、按选中顺序的编号，或仅加一层色调并把图画小一些。" },
				selected: { description: "这张卡片是否被选中。" },
				order: { description: "在选中顺序中的位置，用于编号方式。0 表示不编号。" },
				dropTarget: { description: "有东西正被拖到卡片上。" },
			},
			presets: {
				default: "默认",
				checkbox: "已选，带标记",
				ordered: "已选，带编号",
				highlight: "已选，高亮",
				folder: "文件夹",
			},
			slots: { default: "关于这件东西的说明，用以代替文字。" },
			events: { select: "卡片被选中或取消选中。detail 是新的状态。" },
		},
		asset: {
			name: "素材",
			description:
				"打开之前它长什么样：一张它的图片，或者在没有图片时画出的文件或文件夹。它会填满给它的框，所以尺寸由框决定。",
			props: {
				kind: { description: "素材代表什么。图片直接显示；文件与文件夹用图形画出。" },
				src: { description: "图片内容。没有可显示的内容时退回文件图形。" },
				label: { description: "图片画的是什么。名称旁边的文件或文件夹属于装饰，除非在此说明，否则不朗读。" },
			},
			presets: { image: "图片", file: "文件", folder: "文件夹", empty: "没有内容的图片" },
		},
		"action-bar": {
			name: "操作栏",
			description:
				"选中内容后滑入的横栏：说明选中了多少，并给出可以对它们做的事。这些操作是它的子元素，通常是一个操作组。",
			props: {
				open: { description: "让横栏滑入。关闭时它没有高度，里面的东西也无法触及。" },
				selection: { description: "选中了什么，用文字表示：“已选择 2 项”。计数由应用负责，显示由横栏负责。" },
				label: { description: "横栏的无障碍名称。没有它就退回使用选择文字，而那会随数量变化。" },
				closeLabel: { description: "关闭按钮的无障碍名称。" },
				emphasized: { description: "更深色的横栏，适合浮在内容之上时。" },
				sticky: { description: "页面滚动时贴在容器底部。" },
				fixed: { description: "相对视口固定，而非相对容器。" },
				flexible: { description: "填满可用宽度，而不保持横栏自身的最大宽度。" },
			},
			presets: { default: "默认", emphasized: "强调", flexible: "弹性宽度", closed: "已关闭" },
			demo: { edit: "编辑", copy: "复制", delete: "删除" },
			slots: { default: "可以对选中内容做的事，通常是 `<ActionGroup>`。" },
			events: { close: "关闭按钮被按下。请清除选择——横栏不会代劳。" },
		},
		breadcrumbs: {
			name: "面包屑",
			description:
				"页面所处位置的路径：上层的每一步，最后是页面本身。它是一个导航地标，内含一串面包屑，而面包屑就是它的子元素。",
			props: {
				label: { description: "导航地标的名称。页面上若有多处导航，没有它屏幕阅读器便无从分辨。" },
				compact: { description: "更小的字号与更紧的间距，适合放在面板里而非页面上方的路径。" },
				multiline: { description: "允许路径换行，并把当前页面单独放在一行。" },
				size: { description: "路径文字的尺寸。simba 自有的扩展：Spectrum 的面包屑只有一种尺寸。" },
				separator: { description: "两个面包屑之间放什么。simba 自有的扩展；Spectrum 画的是尖角符号。" },
			},
			presets: { default: "默认", compact: "紧凑", multiline: "多行", large: "大", slash: "斜杠分隔" },
			demo: { home: "首页", reports: "报表", year: "2026", quarter: "第三季度" },
			slots: { default: "面包屑，作为 `<BreadcrumbItem>` 子元素。最后一个标记 `current`。" },
		},
		"action-group": {
			name: "操作组",
			description:
				"一行——或一列——归属在一起的操作按钮，也就是工具栏。按钮是它的子元素，各自保有自己的状态；组负责排列、为整体命名，并让方向键在按钮之间移动。",
			props: {
				label: { description: "组的无障碍名称。只有图标的工具栏若没有它，就无法说明自己是什么。" },
				size: { description: "组内间距的尺寸。请给按钮相同的尺寸。" },
				role: { description: "工具栏是一组作用于某物的控件，并响应方向键；组只是一个容器。" },
				vertical: { description: "把按钮排成一列而非一行。" },
				compact: { description: "把按钮连成一个共用轮廓，之间没有空隙。" },
				quiet: { description: "在指针悬停之前去掉按钮的背景。" },
				justified: { description: "拉伸按钮以填满整行。" },
				showLabels: {
					description:
						"在图标之外同时显示按钮文字。这是本演示的开关，并非组的属性——实际由每个按钮用 `hideLabel` 自行决定。",
				},
			},
			presets: {
				default: "默认",
				compact: "紧凑",
				quiet: "低调",
				vertical: "纵向",
				justified: "两端对齐",
				withText: "带文字",
				withTextCompact: "带文字，紧凑",
			},
			demo: { bold: "加粗", italic: "斜体", underline: "下划线" },
			slots: { default: "组中的按钮，每个都带 `item`。" },
		},
		"field-label": {
			name: "字段标签",
			description:
				"为字段命名的小号文字，以及表示必填的星号。给它一个要标注的字段时渲染为 <label>，作为独立文字时渲染为 <span>，例如操作栏里的计数。",
			props: {
				label: { description: "文字。需要的不止是一段字符串时，可由子元素取代。" },
				forId: { description: "所标注表单控件的 id。有它就是 `<label for>`，没有就是 `<span>`。" },
				size: { description: "文字的尺寸，与所命名的字段相称。" },
				side: { description: "把标签放在字段旁边而非上方，向左或向右对齐。" },
				required: { description: "显示星号。也要把字段本身标为必填——这里只是标记。" },
				disabled: { description: "淡化标签，用于已停用的字段。" },
			},
			presets: {
				default: "默认",
				required: "必填",
				beside: "字段旁边",
				standing: "独立文字",
				disabled: "已停用",
			},
			slots: { default: "标签的内容，用以代替文字。" },
		},
		"close-button": {
			name: "关闭按钮",
			description: "用来关闭对话框、消息提示或操作栏的叉号。它不带文字，因此由标签代为朗读。",
			props: {
				size: { description: "按钮的尺寸，与它所在的位置相称。" },
				static: {
					description: "为彩色背景或照片固定颜色，在那些背景上主题自身的颜色无法辨认。",
				},
				disabled: { description: "使按钮停用，指针和键盘都无法操作。" },
				label: { description: "无障碍名称。按钮不显示文字，屏幕阅读器只能依靠它。" },
			},
			presets: {
				default: "默认",
				small: "小",
				staticWhite: "深色背景上",
				staticBlack: "浅色背景上",
				disabled: "已停用",
			},
			events: { click: "按钮被按下。" },
		},
		"action-button": {
			name: "操作按钮",
			description:
				"操作按钮是工具栏和操作组里的小按钮。与普通按钮不同，它自身带有选中状态，适合“加粗”“列表视图”“显示网格”这类用途。",
			props: {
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
				treatment: {
					description: "填充，或安静样式——悬停前没有背景。",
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
				look: { description: "填充或描边，与按钮一致。与使其变安静的 `treatment` 互相独立。" },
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
				item: { description: "把该按钮标记为 `<ActionGroup>` 的一项，组才能据此调整它的形状与间距。" },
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
		},
		avatar: {
			name: "头像",
			description: "头像表明某个人：他的照片，或没有照片时的姓名首字母。状态点可以表示是否在线，并且该状态也会被读出。",
			props: {
				name: {
					description: "这个人。没有照片时用作首字母，同时作为头像的无障碍名称。",
				},
				src: {
					description: "照片。没有时会用 `name` 的首字母，颜色由名字决定，因此同一个人在各处颜色一致。",
					placeholder: "例如 /people/ada.jpg",
				},
				size: {
					description: "头像尺寸。",
				},
				status: {
					description: "在线状态点。它也会加入无障碍名称，因为仅凭彩色圆点对看不见的人毫无意义。",
				},
				href: {
					description: "让头像成为指向该地址的链接。",
					placeholder: "例如 /people/ada",
				},
				disabled: {
					description: "让头像变暗并移除链接。",
				},
			},
			presets: {
				initials: "首字母",
				picture: "照片",
				online: "在线",
				busy: "忙碌",
				link: "作为链接",
				pictureLink: "图片链接",
				small: "小号",
				disabled: "已禁用",
			},
		},
		badge: {
			name: "徽章",
			description:
				"徽章用很小的篇幅标出状态或类别：标题旁的状态、卡片上的计数。六种语义变体带有含义，颜色本身没有，因此不要只靠颜色传达信息。",
			props: {
				label: {
					description:
						'徽章文字。写作标签内容（`<Badge> "草稿"`）或 `label=`。只有图标而没有文字时，它会成为无障碍名称。',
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
				hideLabel: { description: "仅图标徽章。保留 `label`，以便屏幕阅读器能读出它。" },
				fixed: {
					description: "将徽章固定到容器的某条边，用于卡片或图片上的徽章。",
				},
			},
			presets: {
				default: "默认",
				shipped: "已发出",
				failed: "失败",
				notice: "需复核",
				category: "类别",
				large: "大号强调",
				iconOnly: "仅图标",
			},
		},
		button: {
			name: "按钮",
			description:
				"按钮让用户执行操作或进行导航。在一个视图中,为最重要的操作使用一个强调色按钮,其余操作使用主要或次要按钮。",
			props: {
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
		},
		icon: {
			name: "图标",
			description:
				"按名称指定的 Spectrum 工作流图标,以当前文本颜色绘制。当图标本身就能表达含义时,请提供标签;当旁边的文字已表达相同含义时,请将标签留空。",
			props: {
				name: {
					description: "工作流图标名称(`Edit`、`Delete`、`Star` 等)。图标字段会建议所有可用的名称。",
					placeholder: "例如 Edit",
				},
				size: {
					description: "Spectrum 图标大小。",
				},
				label: {
					description: "无障碍名称。留空:图标将作为装饰性元素,对屏幕阅读器隐藏。",
					placeholder: "例如 Favorite",
				},
				flipRtl: {
					description: "在从右到左的页面中镜像图标(适用于箭头等方向相关的图标)。",
				},
			},
			presets: {
				default: "默认",
				largeLabelled: "大号,带标签",
				directionAware: "方向感知",
				small: "小号",
			},
		},
		"progress-circle": {
			name: "进度圆环",
			description:
				"显示某项内容正在加载,或操作已进行到什么程度。当持续时间未知时为不确定状态;当有值(0–100)时则显示该值。",
			props: {
				size: {
					description: "圆环的大小。",
				},
				color: {
					description: "颜色:Spectrum 的灰底蓝色,或 `current` 使用周围的文字颜色(图片上、彩色背景上、按钮内)。",
				},
				indeterminate: {
					description: "旋转而不显示具体数值。只要未设置 `value`,也会是这种状态。",
				},
				value: {
					description: "0 到 100 的进度。当持续时间未知时请省略此项(或设置 `indeterminate`)。",
				},
				label: {
					description: "进度条的无障碍名称。",
				},
			},
			presets: {
				default: "默认",
				loadingIndeterminate: "加载中(不确定)",
				almostDone: "即将完成",
				overAnImage: "图片之上",
			},
		},
	},
	themePage: {
		title: "主题工作室",
		description: "为你的应用打造主题：覆盖任意 Spectrum 变量，在两种配色下查看真实组件，并作为一个文件带走。",
		themes: "主题",
		newTheme: "新建主题",
		newName: "新建主题",
		deleteTheme: "删除",
		drop: "将主题文件拖到此处，或点击选择",
		imported: "已向“%{name}”读入 %{count} 条覆盖。",
		importEmpty: "该文件中没有覆盖。",
		preview: "效果预览",
		previewHelp: "同样的组件在两种配色下。限定配色的覆盖只会出现在其中一侧。",
		variables: "全部变量",
		variablesHelp: "本页声明的全部变量。展开可查看它由什么构成、会影响哪些组件，并分别为两种配色赋值。",
		onlyOverridden: "仅我更改的",
		found: "%{count} 个变量",
		overridden: "已更改",
		default: "默认值",
		affects: "影响",
		affectsNone: "没有组件读取它。",
		contrast: "对比度",
		revert: "恢复默认",
		scheme: {
			light: "浅色",
			dark: "深色",
		},
		sample: {
			title: "邀请团队成员",
			text: "我们会发送一封带加入链接的邮件。之后可以更改其角色。",
			field: "邮箱",
			fieldValue: "sam@example.com",
			save: "发送邀请",
			cancel: "取消",
			primary: "主要",
			done: "完成",
			careful: "注意",
			star: "已加星标",
			progress: "已完成三分之二",
			edit: "编辑",
			copy: "复制",
			delete: "删除",
			working: "进行中",
		},
	},

	themeStudio: {
		formatImba: "Imba",
		formatCss: "CSS",
		title: "主题",
		help: "为任意 Spectrum 变量设置新值。创建过程中整个站点都会显示你的主题，并可导出为一个可直接放入应用的文件。",
		variable: "变量",
		value: "值",
		scope: "适用于",
		useCurrent: "使用当前颜色",
		add: "加入主题",
		empty: "还没有任何覆盖。在上方指定变量并赋值，整个站点都会随之变化。",
		remove: "移除 %{name}",
		name: "主题名称",
		format: "文件格式",
		download: "下载",
		clear: "清空主题",
		setToken: "将 %{name} 设为当前颜色",
		scopes: {
			all: "两种配色",
			light: "仅浅色",
			dark: "仅深色",
		},
	},

	preview: {
		default: "默认",
		view: "视图",
		viewCards: "交互",
		viewPresets: "全部预设",
		hideCode: "隐藏代码",
		code: "代码",
		presets: "%{name} 的预设",
		description:
			"simba 中的每个组件。切换预设可查看其变体,打开代码可复制,或前往组件页面查看全部选项。顶部的主题切换器在此处同样适用。",
	},
	codeBlock: {
		copied: "已复制",
		copy: "复制",
	},
	mods: {
		help: "Spectrum 会在读取自身 token 之前先读取这些自定义属性。将它们设置在标签上(如下所示)或任意祖先元素上,即可在不覆盖 Spectrum 选择器的情况下重新设置样式。",
		filter: "筛选,例如 radius",
		property: "自定义属性",
		current: "当前值",
		override: "覆盖",
		value: "值",
		overrideName: "覆盖 %{name}",
		none: "没有匹配的自定义属性。",
	},
	iconPicker: {
		none: "没有匹配的图标",
		loading: "正在加载图标…",
	},
	editor: {
		notBuilt: "代码编辑器尚未构建:请运行 `bun run build`",
		failed: "编辑器加载失败: %{error}",
		loading: "正在加载编辑器…",
	},
	getStarted: {
		description:
			"采用 Adobe Spectrum 风格的 Imba 组件。每个组件由三个 Imba 文件组成:标签、复制到 Imba 中的 Spectrum CSS(.styles.imba),以及包含其全部数据的 mobx-state-tree store(.store.imba)。在现有的 Imba + Bun 项目中,这些步骤大约需要 10 分钟。",
		toc: "本页内容",
		terminal: "终端",
		sections: {
			install: "1. 安装",
			compile: "2. 从 node_modules 编译 Imba",
			theme: "3. 应用主题",
			icons: "4. 提供图标服务",
			button: "5. 添加一个按钮",
			store: "6. 用 store 驱动它",
			restyle: "7. 重新设置样式",
		},
		install: {
			registry:
				"该包发布在 GitHub Packages 上,名为 `@illogikal/simba`。请将 `@illogikal` 作用域指向 GitHub 的注册表,并在 `GITHUB_TOKEN` 中使用具备读取包权限(`read:packages`)的 GitHub token:",
			manager: "包管理器",
			alias: "然后以其普通名称安装,这样每处导入都会是 `simba/…`:",
		},
		compile: {
			browser:
				"该包提供的是 Imba 源代码而非编译好的 JavaScript,因此您的构建流程也需要编译 `node_modules/simba` 内部的 .imba 文件。该包自带用于此目的的 Bun 插件(`simba/bun-plugin`);请在浏览器构建中使用它:",
			preload:
				"Bun 直接运行的代码(服务器、测试)也需要该插件,可通过 `bunfig.toml` 中列出的预加载文件(`preload = ['./preload.ts']`)引入:",
		},
		theme: {
			apply:
				"导入该包即可获得 Spectrum token。`theme.apply!` 会在 <html> 上设置颜色、缩放和方向的类名,并使其与(保存在 localStorage 中的)主题 store 保持同步。",
			manual: "如果不使用 `theme.apply!`,您可以自行在 <html> 上设置这些类名:",
			strings:
				"组件自带几个词：ProgressCircle 的标签，以及等待中的 Button 加在名称后的词（“保存 处理中”）。它们是英文的；在创建 store 之前，按应用的语言设置一次：",
		},
		icons: {
			serve:
				"图标为 Spectrum 工作流图标,按名称从 `/icons/<Name>.svg` 加载。可以从该包中提供服务(文档服务器也是这样做的),或使用 `setIconBaseUrl(url)` 让组件指向其他位置。",
		},
		button: {
			attributes: "属性的使用方式与任何 Imba 标签相同。每个组件页面都配有编辑器:可在那里更改选项并复制代码。",
			next: "[打开 Button 页面](/components/button) · [预览所有组件](/preview)",
		},
		store: {
			intro:
				"一个组件的全部数据都存放在 mobx-state-tree store 中。传入您自己的 store,并可从任意位置修改它:按钮会随之重新渲染。无效的值会被忽略,因此 store 中始终保存着 Spectrum 可以绘制的内容。",
		},
		restyle: {
			mods: "在组件或任意祖先元素上设置 Spectrum 的 --mod-* 自定义属性。每个组件页面都会在 Mods 下列出这些属性及其当前值。如需在整个应用范围内更改,请覆盖这些 token;[CSS 变量](/variables)页面列出了全部变量。",
		},
	},
	usedBy: {
		label: "使用者",
		help: "读取该变量、或读取最终解析到它的变量的组件会列在这里：也就是说，只要没有设置更具体的变量，组件用的就是它。",
	},

	variables: {
		details: "%{name} 的详情",
		description:
			"本页列出了当前主题下每个 Spectrum token 及其值。点击名称即可复制 var(--name)。在全局 CSS 中覆盖它们可重新设置整个应用的样式;组件页面列出了每个组件各自的 --mod-* 属性。",
		search: "搜索名称和值,例如“gray 800”或“button”",
		searchLabel: "搜索变量",
		definedIn: "定义于",
		all: "全部",
		groups: {
			global: "全局",
			light: "浅色",
			dark: "深色",
			medium: "中等缩放",
			large: "较大缩放",
		},
		kindsLabel: "类型",
		kinds: {
			color: "颜色",
			size: "尺寸",
			duration: "时长",
			opacity: "不透明度",
			font: "字体",
			other: "其他",
		},
		onlyReferences: "仅显示引用",
		showChain: "显示 var() 链",
		count: {
			one: "共 %{total} 个变量中的 %{count} 个",
			other: "共 %{total} 个变量中的 %{count} 个",
		},
		clear: "清除筛选",
		section: "%{name} (%{count})",
		copyTitle: "复制 var(…)",
		copied: "已复制 var()",
		more: "显示更多(还剩 %{count} 个)",
		none: "没有变量匹配这些筛选条件。",
	},
	colorReadout: {
		hue: "色相",
		saturation: "饱和度",
		value: "明度",
		chroma: "彩度",
		lightness: "亮度",
		alpha: "透明度",
	},
	colorStudio: {
		description:
			"选择一种颜色,探索其和谐色,从图片中提取颜色,并收集调色板。点击任意色块可将其添加到调色板;点击调色板中的颜色可对其进行编辑。调色板会保存在此浏览器中。",
		addColor: "将 %{color} 添加到调色板",
		area: "饱和度和亮度",
		areaValue: "饱和度 %{saturation}%,亮度 %{brightness}%",
		picker: "拾色器",
		pick: "选取",
		hue: "色相 %{value}°",
		opacity: "不透明度 %{value}%",
		value: "颜色值",
		invalid: "不是有效颜色",
		format: "格式",
		add: "添加到调色板",
		copied: "已复制",
		copy: "复制",
		harmoniesTitle: "和谐色",
		harmonies: {
			analogous: "类似色",
			monochrome: "单色",
			splitComplement: "分裂互补色",
			triad: "三角色",
			tetrad: "四角色",
			complement: "互补色",
		},
		counts: {
			analogousResults: "颜色数",
			analogousSlices: "间隔",
			monochromeResults: "颜色数",
		},
		tokensAndImage: "Spectrum token 与图片",
		nearest: "最接近的 Spectrum 颜色",
		nearestHelp: "在此主题下与当前颜色最接近的 Spectrum 色阶 token。点击其中一个即可复制 var(…)。",
		copiedVar: "已复制 var()",
		fromImage: "来自图片的颜色",
		imageAlt: "用于提取颜色的图片",
		drop: "将图片拖放到此处,或点击选择一张图片",
		removeImage: "移除图片",
		paletteTitle: "调色板",
		palette: "调色板 (%{count})",
		copyList: "复制列表",
		copyCss: "复制为 CSS 变量",
		clear: "清空",
		editTitle: "编辑此颜色",
		edit: "编辑 %{color}",
		remove: "移除 %{color}",
		empty: "暂无内容。点击色块或“添加到调色板”。",
	},
	parse: {
		unclosedString: "字符串未闭合",
		literalOnly: "此处只能编辑字面量值",
		unknown: '未知值 "%{name}" 已被忽略',
		twice: '"%{name}" 被设置了两次;以最后一次为准',
		unclosedCall: "create%{tag}Store 之后的 ( 未闭合",
		unclosedValues: "store 的值中 { 未闭合",
		unexpectedInValues: 'store 的值中出现意外的 "%{char}"',
		expectedPair: '%{name}: 需要 "name: value" 的形式',
		noTag: "未找到 <%{tag}> 标签",
		unclosedStyle: "样式块 [ 未闭合",
		unclosedHandler: "事件处理函数里的 ( 没有闭合",
		unexpected: '意外的 "%{char}"',
		unclosedTag: "<%{tag}> 缺少闭合的 >",
		noContent: "<%{tag}> 不接受文本内容",
		unclosedContent: "> 之后的字符串未闭合",
		contentString: "> 之后的内容必须是带引号的字符串",
	},
	formSubmit: {
		description:
			"一个表单,它的提交按钮会经历真实表单遇到的所有状态:发送时等待,然后是已发送、部分发送或失败;并说明如何处理字段错误、重试、超时、重复发送、离线、请求频率限制、会话过期、取消和离开页面。这一切都基于按钮的 `run`。",
		sections: {
			demo: "试一试",
			how: "工作原理",
			validation: "字段错误",
			errors: "错误与重试",
			timeout: "服务器慢、超时和取消",
			duplicates: "重复发送",
			offline: "离线",
			limits: "频率限制与会话过期",
			partial: "部分发送",
			leaving: "离开页面",
			code: "代码",
		},
		demo: {
			intro: "选择模拟服务器的行为,填写表单并按“发送”(或回车)。下方的日志会列出服务器收到的每个请求。",
			server: "服务器",
			pretendOffline: "模拟离线",
			modes: {
				ok: "正常响应",
				partial: "只成功一部分",
				rejects: "拒绝该邮箱",
				flaky: "失败一次后响应",
				fails: "一直失败",
				slow: "太慢",
				limited: "返回:请求过多",
				expired: "返回:会话已过期",
			},
			name: "姓名",
			email: "电子邮件",
			send: "发送",
			sent: "已发送",
			partlySent: "部分发送",
			failed: "失败",
			pending: "正在发送",
			stillSending: "仍在发送…",
			wait: "{seconds} 秒后重试",
			cancel: "取消",
			errors: {
				nameRequired: "请输入你的姓名。",
				emailRequired: "请输入你的电子邮件地址。",
				emailInvalid: "请输入类似 name@example.com 的电子邮件地址。",
				emailTaken: "这个电子邮件地址已经在列表中。",
			},
			thanks: "谢谢,%{name}!你的消息已发送。",
			partialWhy: "确认邮件没能发出",
			partial: "谢谢,%{name}!你的消息已发送,但%{why}。",
			cancelled: "已取消发送。按“发送”再试一次。",
			offline: "你已离线。恢复联网后,消息会自动发送。",
			timedOut: "服务器响应超过了 %{seconds} 秒。请再按一次“发送”:即使第一次其实已经送达,也不会被保存两次。",
			limited: "尝试次数过多。按钮会倒计时,直到可以再次发送。",
			expired: "你的会话已过期。你的消息还在。",
			logIn: "重新登录",
			loggedIn: "你已重新登录。请按“发送”。",
			failedAll: "尝试了 %{tries} 次仍未发送成功:服务器出错了。你输入的内容都还在,请稍后再试。",
			logTitle: "服务器收到的内容",
			logEmpty: "还没有。",
			log: {
				stored: "%{name}:已保存(第 %{attempt} 次尝试)",
				repeat: "%{name}:已保存消息的重复,已忽略(第 %{attempt} 次尝试)",
				rejected: "%{name}:被拒绝,邮箱已被使用(422)",
				error: "%{name}:服务器错误,未保存任何内容(503,第 %{attempt} 次尝试)",
				limited: "%{name}:请求过多(429)",
				expired: "%{name}:未登录(401)",
			},
		},
		how: {
			store:
				"为提交按钮准备一个按钮 store:`type: 'submit'` 让字段中按回车即可提交,并为每种状态设置标签(`successLabel`、`errorLabel` 等)。",
			submit: "表单的 `@submit.prevent` 处理函数先检查字段,再调用 `send.run(task)`;`task` 负责发送并返回一个 Promise。",
			pending:
				"`task` 运行期间按钮处于等待状态:显示加载圈,标签仍可见,点击和回车会被忽略。用 `<fieldset disabled=send.pending>` 锁定字段;按钮放在它外面以保持焦点。",
			success: "`task` 完成后,按钮显示成功(绿色、对勾、`successLabel`)`successDuration` 毫秒(默认 2000),然后恢复正常。",
		},
		validation: {
			body: "发送前先检查字段。在表单上加 `novalidate`,用你自己的提示代替浏览器的提示:把每条提示放在对应字段下方,用 `aria-invalid` 和 `aria-describedby` 标记该字段,把焦点移到第一个有问题的字段,并且不要调用 `run`。服务器仍可能拒绝某个字段(“拒绝该邮箱”):抛出带 `fields` 的错误(或名为 `ValidationError` 的错误),`run` 会让按钮恢复正常而不是显示“失败”,提示就能显示在对应的字段上。字段一被编辑,就清除它的提示。",
		},
		errors: {
			body: "如果 `task` 抛出错误或其 Promise 被拒绝,按钮会显示错误 `errorDuration` 毫秒(红色、警告图标和 `errorLabel`),`run` 会把错误继续抛出,方便你说明出了什么问题(并保留已输入的内容)。设置了 `retries` 时,它会先重试:等待 `retryDelay` 毫秒,之后每次翻倍。但只重试值得再试的错误:网络故障和 5xx 响应,或带 `retryable: true` 的错误。被拒绝的请求(4xx)会立即失败,因为再试也会同样失败。“失败一次后响应”演示了成功的重试;“一直失败”演示了重试次数用完的情况。",
		},
		timeout: {
			body: "`timeout`(毫秒)为每次尝试设置期限:超过期限后 `run` 不再等待,按钮显示错误(一个名为 `TimeoutError` 的 Error)。在此之前,`slowAfter` 和 `slowLabel` 会显示“仍在发送…”,免得有人刷新页面。`send.cancel()` 可以手动停止,用于“取消”按钮:按钮恢复正常,`run` 以 `AbortError` 拒绝。两者都会中止 `task` 收到的 `signal`;把它传给 `fetch`,请求也会一起停止。",
		},
		duplicates: {
			body: "超时的请求可能其实已经送达:在演示中,“太慢”会在 10 秒后保存消息,尽管按钮 6 秒时就放弃了。如果用户随后再按一次“发送”,服务器就会保存两次。给每条消息一个幂等键,并随每个请求发送(`Idempotency-Key` 请求头);`run` 会把一个键传给 `task`(每次重试都相同),也可以用 `run(task, key: key)` 传入你自己的键。在消息保存成功之前一直保留这个键,消息改变时再生成新键;服务器会忽略已经保存过的键。看看日志:第二次发送显示为重复,而不是第二条消息。",
		},
		offline: {
			body: "当浏览器知道自己离线时(`navigator.onLine` 为 false),`run` 会立即以 `OfflineError` 失败,而不是等到超时,按钮也会恢复正常:并没有出错。告诉用户这一点,保留消息,并在 `online` 事件触发时自动发送。演示中的“模拟离线”也是这样:取消勾选,等待中的消息就会发出。",
		},
		limits: {
			body: "429 响应(请求过多)通常会说明需要等待多久(`Retry-After`)。抛出带 `retryAfter`(秒)的错误,按钮就会锁定,并在 `waitLabel` 中倒计时(“{seconds} 秒后重试”)。401(会话过期)不是消息本身的失败:给错误加上 `quiet: true`,按钮就不会变红;保留已输入的内容,让用户重新登录(这里是“重新登录”),然后再发送。",
		},
		partial: {
			body: "有时主要操作成功了,别的操作却没有:消息保存了,确认邮件没发出去。让 `task` 以 `{ warning: … }` 完成,按钮就会显示警告(黄色、警告图标、`warningLabel`);`run` 会返回你的结果,所以请说明哪一步没成功。",
		},
		leaving: {
			body: "如果页面在有输入内容或正在发送时被关闭,请先询问:一个调用 `preventDefault()` 的 `beforeunload` 监听器会让浏览器显示“离开此网站?”的提示。如果表单本身消失了(切换到应用中的其他页面),在 `unmount` 中调用 `send.cancel()` 来停止请求;使用 `action=` 的按钮会自动这样做。",
		},
		code: {
			action:
				"对于不在表单中的按钮,`action=` 一行就能做到同样的事:`<Button action=(do(signal) await save(signal)) successLabel='Saved'> \"Save\"`。 不要在 `type='submit'` 的按钮上使用 `action=`:点击还会提交表单,工作会执行两次。在表单中,像上面那样使用 `type: 'submit'` 并在 `@submit` 中调用 `run`;两者同时设置时,开发时按钮会发出警告。",
		},
	},
	library: { loading: "加载中…", pending: "处理中" },
	why: {
		kb: "%{size} kB",
		toc: "本页内容",
		hero: {
			eyebrow: "为什么选 simba + Imba",
			title: "Spectrum 品质的应用，只需一小部分代码。",
			sub: "simba 把 Adobe Spectrum 的设计和无障碍能力做成 Imba 组件，每个组件都有自己的 store。你写的代码比 React 少，发布的体积比 React + React Spectrum 小，按钮的难点（等待、超时、重试、屏幕阅读器播报）也都已经做好。",
			start: "开始使用",
			components: "查看组件",
			note: "本页的每个数字都是 %{date} 用 `bun run why:numbers` 测得的；出处列在最后。",
		},
		sections: {
			reasons: "加入狮群的三个理由",
			compare: "并排对比",
			demo: "试一试",
			included: "开箱即有",
			table: "对比",
			tradeoffs: "坦诚的取舍",
			start: "开始使用",
			sources: "出处",
			setup: "从零到能运行的应用",
		},
		reasons: {
			less: {
				title: "代码更少",
				body: "Imba 编译成普通的 JavaScript，标记、逻辑和样式写在同一种缩进语法里：没有 JSX，没有 hooks，没有依赖数组。这种灵活性让新逻辑和新组件搭起来很快：一个带状态、事件和样式的标签只是一个文件里的几行，下一个人要读懂的行数也更少。每个 simba 组件把数据放在一个带类型的 store 里，你可以在任何地方修改它，组件随之更新。",
				proof:
					"一个带 Express 服务器的完整计数器应用：Imba 是 %{imbaFiles} 个文件、%{imbaLines} 行，React 是 %{reactFiles} 个文件、%{reactLines} 行。一个从等待变为完成的发送按钮：simba 是 %{simba} 行，React + React Spectrum 是 %{rs} 行。",
			},
			spectrum: {
				title: "内置 Spectrum",
				body: "组件使用 Adobe Spectrum 自己的 CSS 和设计 token，并转换成 Imba，所以在浅色、深色和高对比度下的外观和行为都与 Spectrum 一致。焦点环、实时区域和减少动态效果都已包含，axe 会检查文档的每一页。",
				proof: "本页由 simba 的 Button 和 Spectrum token 构成。在页头或下方演示里切换主题，所有内容都会跟着变。",
			},
			light: {
				title: "该轻的地方很轻",
				body: "Imba 没有虚拟 DOM：它把标签树编译成记忆化的 DOM，只更新变化的部分。它自己的打包工具只保留你用到的运行时：在计数器应用里，体积和 Svelte 差不多，是 Vue 的一半、React 的五分之一；只有 Solid 更小。simba 按组件引入 Spectrum 的 CSS，而不是整个库。",
				proof:
					"计数器应用的 JS 用 Imba 是 %{imbaSize}，用 React 是 %{reactSize}（gzip）。发送按钮应用的下载量（JS + CSS）用 simba 是 %{simbaSize}，用 React + React Spectrum 是 %{rsSize}：少 %{saved}%。",
			},
		},
		compare: {
			intro:
				"同一个功能的两种写法：一个 Spectrum 按钮，发送时显示加载指示，然后显示带对勾的“已发送”或带警告的“失败”，%{seconds} 秒后放弃，并把结果告诉屏幕阅读器。两个文件都能编译运行，正是本页测量的那两个。",
			simba: "Imba + simba",
			react: "React + React Spectrum",
			lines: "%{count} 行",
			note: "公平地说：React 文件是一个写一次就能复用的组件。simba 的 Button 已经内置了它，还有重试、“仍在发送…”提示、频率限制、离线处理和取消，每一项在 React 里都要再写代码。",
		},
		demo: {
			intro: "这是真正的 Button，不是图片。选择模拟服务器的行为，按下按钮，再在深色模式下试试。",
			outcome: "服务器",
			outcomes: {
				success: "正常响应",
				error: "失败",
				timeout: "从不响应（%{seconds} 秒后放弃）",
			},
			variant: "变体",
			treatment: "样式",
			theme: "主题",
			send: "发送",
			sending: "发送中…",
			sent: "已发送",
			failed: "失败",
			code: "这个按钮的代码",
		},
		included: {
			stores: {
				title: "每个组件一个 store",
				body: "每个组件的数据都在一个 mobx-state-tree store 里。通过属性、代码或其他组件设置它，组件随之更新。",
			},
			states: {
				title: "等待、成功、错误",
				body: "`action=` 在按钮等待时运行你的函数，然后显示结果。重试、超时、“仍在发送…”、频率限制和取消都是选项，不需要你写代码。",
			},
			a11y: {
				title: "无障碍",
				body: "结果通过实时区域播报，高对比度和减少动态效果都已处理，axe 会检查文档的每一页和每个标签页。",
			},
			i18n: {
				title: "5 种语言的文档",
				body: "本文档有英语、德语、西班牙语、日语和中文版本，并为中文、日语和韩语提供排版设置。在页头选择。",
			},
			playground: {
				title: "演练场",
				body: "每个组件页面都有实时预览、选项、双向代码编辑器和 Spectrum 的 `--mod-*` 覆盖项。",
			},
			types: {
				title: "带类型的 store",
				body: "`bun run types` 为每个 store 生成 TypeScript 类型，编辑器可以补全选项并发现拼写错误。",
			},
			tests: {
				title: "测试",
				body: "单元测试、Chromium 端到端测试、axe 以及浅色、深色和 Express 下的颜色快照，会在发布前发现回归。",
			},
		},
		table: {
			caption:
				"前三行是我们对同一个带 Express 服务器的计数器应用的测量，各用框架自己的工具构建（`tools/why/setup`）；其余内容来自各项目的文档，链接见出处。",
			what: "项目",
			frameworks: {
				imba: "Imba + simba",
				react: "React",
				vue: "Vue",
				svelte: "Svelte",
				solid: "Solid",
			},
			rows: {
				files: "计数器应用，文件数",
				lines: "计数器应用，行数",
				size: "计数器应用，JS（gzip）",
				rendering: "页面如何更新",
				styling: "样式",
				state: "状态",
				learning: "学习曲线",
				ecosystem: "生态",
			},
			cells: {
				imba: {
					rendering: "记忆化 DOM，编译生成；没有虚拟 DOM",
					styling: "标签里的 `css`，作用域限定在文件或标签，支持简写",
					state: "普通字段；每个 simba 组件一个带类型的 store",
					learning: "新语法，JavaScript 的语义",
					ecosystem: "小；普通 JavaScript 包都能用",
				},
				react: {
					rendering: "重新渲染组件，再把变化提交到 DOM",
					styling: "自选：CSS Modules、CSS-in-JS、Tailwind 等",
					state: "Hooks；更多需求用 Redux、Zustand 等",
					learning: "JSX 上手快；hooks、effects 和记忆化要花更久",
					ecosystem: "最大",
				},
				vue: {
					rendering: "虚拟 DOM，由模板编译器优化",
					styling: "单文件组件里带作用域的 `<style>`",
					state: "响应式 ref；Pinia",
					learning: "平缓；模板就是 HTML",
					ecosystem: "大",
				},
				svelte: {
					rendering: "编译成直接更新 DOM 的代码",
					styling: "组件里带作用域的 `<style>`",
					state: "Runes（`$state`）和 store",
					learning: "平缓；接近 HTML",
					ecosystem: "中等，正在增长",
				},
				solid: {
					rendering: "细粒度信号；没有虚拟 DOM",
					styling: "自选",
					state: "信号和 store",
					learning: "和 React 一样的 JSX，但组件只运行一次",
					ecosystem: "小",
				},
			},
		},
		tradeoffs: {
			intro: "simba 还年轻，Imba 也不是 React。下面是代价，以及应对办法。",
			ecosystem: {
				title: "生态和社区更小",
				body: "教程更少，网上的答案更少，遇到过同样问题的人也更少。",
				fix: "应对办法：Imba 编译成 JavaScript，可以引入任何不依赖 React 的 npm 包（日期、图表、校验）。把 `COMPONENT_NOTES.md` 和本文档放在手边，并在 Imba 的 Discord 社区提问。",
			},
			alpha: {
				title: "Imba 2 仍是 alpha 版",
				body: "Imba 2 自 2019 年起以 2.0.0-alpha 版本发布；本仓库使用 %{version}。任何一次发布都可能带来变化。",
				fix: "应对办法：像本仓库一样锁定确切版本，有计划地升级。单元、端到端、axe 和颜色快照测试会显示哪些地方变了。",
			},
			hiring: {
				title: "招聘",
				body: "简历上写着 Imba 的开发者不多。",
				fix: "应对办法：招聘 JavaScript 开发者。Imba 保留了 JavaScript 的语义，新的只是语法和标签。第一个组件结对完成；`COMPONENT_NOTES.md` 里的步骤让每个新组件保持一致。",
			},
			libraries: {
				title: "现成组件更少",
				body: "simba 目前有 %{count} 个组件（Button、Icon、ProgressCircle）。React 有成套的数据表格、日期选择器和富文本编辑器库。",
				fix: "应对办法：把普通 JavaScript 库或 Web Component 包进一个标签，或者用 `bun run new <name>` 添加组件，它会生成标签、store、样式、文档和预览。",
			},
			react: {
				title: "什么时候 React 仍是更好的选择",
				body: "如果你要和 React Native 共享代码、已经有大型 React 代码库、应用核心依赖只支持 React 的库，或者想用 Next.js 这样的框架做服务端渲染，就选 React。simba 适合小团队看重更少代码和 Spectrum 设计的新 Web 应用。",
			},
		},
		start: {
			intro:
				"simba 发布在 GitHub Packages。把 @illogikal 作用域指向它（指南里有方法），用简单的包名安装，然后渲染你的第一个按钮：",
			more: "[开始使用](/get-started) 指南介绍了注册表令牌、Bun 插件、主题和图标。",
		},
		sources: {
			measured:
				"我们的数字：`bun run why:numbers` 用各框架自己的工具安装并构建 `tools/why/setup` 里的每一套，并用 Bun 打包发送按钮（压缩，生产构建）；体积为 gzip 9 级；最近一次运行在 %{date}。simba 的发送按钮用 Bun 打包，目前仍包含 Imba 的完整运行时；用 Imba 自己的构建会更小。simba 的图标在显示时以小 SVG 文件加载，不计入。示例文件写得很紧凑，没有经过格式化工具；用 Prettier 格式化后 React 的文件会更长。",
			docs: "本文档本身（含全部五种语言）为 %{js} 的 JS 和 %{css} 的 CSS（gzip）；代码编辑器只在用到它的页面加载。",
			links: {
				imbaRendering: "Imba：渲染与记忆化 DOM",
				imbaCss: "Imba：样式",
				imbaVersions: "npm 上的 Imba 版本",
				react: "React：渲染和提交",
				vue: "Vue：渲染机制",
				svelte: "Svelte：概览",
				solid: "Solid：响应式入门",
				spectrum: "Adobe Spectrum 设计系统",
				npmtrends: "npm 下载量对比，实时（npm trends）",
				imbaFullStack: "Imba：用 Express 构建全栈应用",
				vite: "Vite：快速开始",
				express: "Express",
			},
		},
		setup: {
			intro:
				"整个应用，包括服务器：一个由 Express 提供的点击计数器，按各框架推荐的方式搭建。Imba 用一个工具构建服务器和客户端；其他框架用 Vite 加框架自己的插件。这就是你要写的全部文件，每一套都能构建并运行。",
			compareWith: "对比对象",
			summary: "%{files} 个文件 · %{lines} 行 · %{size} JS",
			dev: "开发时，`imba -w server.imba` 在一个进程里运行 Express 并重新构建客户端。用 Vite 时，要在 Express 旁边运行它的开发服务器，或者在服务器里接入 Vite 的中间件模式，代码会更多。",
		},
	},
};

export default zh;
