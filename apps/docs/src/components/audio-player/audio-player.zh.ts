// <audio-player> in zh. Keys follow audio-player.en.ts; tools/docs-registry.ts assembles them.
export default {
	name: "音频播放器",
	description: "播放声音，并带上所需的控件：播放与暂停、进度条、时间、音量和速度。",
	props: {
		src: {
			description:
				"要播放的声音。audio 元素能加载的都行：文件、流、data URI。 也可以把自己的音频拖到字段下方的框中：仅在此页面播放，不会上传或保存。",
		},
		label: {
			description: "正在播放的内容，显示在控件上方。没什么可写时就不显示。",
		},
		size: {
			description: "播放器及其文字的大小。",
		},
		download: {
			description: "在其他控件旁提供声音的下载。",
		},
		loop: {
			description: "播完后从头再来。",
		},
		autoplay: {
			description: "声音可以播放就开始。浏览器只在静音时允许这样。",
		},
		disabled: {
			description: "控件还在，但按不动。",
		},
		playing: {
			description: "声音是否正在播放。按播放按钮也会回到这里。",
		},
		muted: {
			description: "是否静音。原本的音量仍然保留。",
		},
		volume: {
			description: "音量，从 0 到 1。",
		},
		rate: {
			description: "播放速度。1 为原速。",
		},
		waveform: {
			description:
				"在进度条上方绘制音频波形，已播放部分使用强调色。点击即可跳转。音频必须是页面可以获取的（同一网站，或允许获取的网站）。",
		},
	},
	presets: {
		default: "默认",
		labelled: "带标签",
		large: "大",
		disabled: "禁用",
		waveform: "显示波形",
	},
};
