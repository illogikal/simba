// <audio-player> in ja. Keys follow audio-player.en.ts; tools/docs-registry.ts assembles them.
export default {
	name: "オーディオプレーヤー",
	description: "音を再生し、そのための操作をひと通り備えます。再生と一時停止、シークバー、時間表示、音量、再生速度。",
	props: {
		src: {
			description:
				"再生する音。audio 要素が読み込めるものなら何でも（ファイル、ストリーム、データ URI）。 または、欄の下の枠に自分の音声をドロップしてください。このページでのみ再生され、アップロードも保存もされません。",
		},
		label: {
			description: "再生中のものを操作部の上に表示します。書くことがなければ省かれます。",
		},
		size: {
			description: "プレーヤーと文字の大きさ。",
		},
		download: {
			description: "ほかの操作と並べて、音をダウンロードできるようにします。",
		},
		loop: {
			description: "終わったら最初から繰り返します。",
		},
		autoplay: {
			description: "再生できるようになり次第始めます。ブラウザーは消音時しか許しません。",
		},
		disabled: {
			description: "操作は見えていますが、動かせません。",
		},
		playing: {
			description: "音が再生中かどうか。再生ボタンの操作もここに戻ります。",
		},
		muted: {
			description: "消音にしているかどうか。元の音量はそのまま覚えています。",
		},
		volume: {
			description: "音量。0 から 1 まで。",
		},
		rate: {
			description: "再生の速さ。1 は録音どおり。",
		},
		waveform: {
			description:
				"シークバーの上に音声の波形を描き、再生済みの部分をアクセントカラーで示します。押すとその位置に移動します。音声はページが取得できるもの（同じサイト、または許可しているサイト）である必要があります。",
		},
	},
	presets: {
		default: "既定",
		labelled: "ラベルあり",
		large: "大",
		disabled: "無効",
		waveform: "波形付き",
	},
};
