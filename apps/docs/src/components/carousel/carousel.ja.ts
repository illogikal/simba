// <carousel> in ja. Keys follow carousel.en.ts; tools/docs-registry.ts assembles them.
export default {
	name: "カルーセル",
	description: "一枚だけが見えるスライドの帯。押しても、払っても、時計仕掛けでも動く。",
	props: {
		index: {
			description: "どのスライドが見えているか。0 から数える。",
		},
		count: {
			description: "スライドの枚数。カルーセルが自分の子を数える。",
		},
		perView: {
			description: "同時に見えるスライドの数。二枚以上にすると、一枚ずつ送る棚になる。",
		},
		autoplay: {
			description:
				"ひとりでに進む。ポインタが重なっている間、キーボードが中にある間、タブが背面にある間は止まり、動きを控えたい読者には初めから動かない。",
		},
		interval: {
			description: "各スライドを出しておく時間。ミリ秒。",
		},
		motion: {
			description:
				"自動で動くときの動き方。ステップは各スライドを静止させてから次へ移ります。連続は止まることなく、ロゴの列のように一定の速さで流れ続けます。",
		},
		speed: {
			description:
				"スライド 1 枚分の移動にかける時間。0 のときはブラウザー自身のなめらかなスクロールに任せます。それ以外の数値は移動にかける時間なので、大きいほど遅くなります。",
		},
		loop: {
			description: "終わりを越えると初めへ戻る。",
		},
		arrows: {
			description: "両脇の矢印。",
		},
		dots: {
			description: "下に並ぶ点。",
		},
		label: {
			description: "このカルーセルが何のためのものか。単独で出会う読者に向けたもの。",
		},
		previousLabel: {
			description: "戻る矢印の名前。",
		},
		nextLabel: {
			description: "進む矢印の名前。",
		},
	},
	presets: {
		default: "既定",
		shelf: "三枚ずつ",
		autoplay: "ひとりでに動く",
		drifting: "流れ続ける",
		slowStep: "ゆっくりしたステップ",
		bare: "矢印なし",
	},
	slots: {
		default: "スライド。",
	},
	events: {
		change: "押下・払い・時計仕掛けのいずれかで別のスライドが出た。詳細にどれかが入る。",
	},
	demo: {
		slide: "スライド",
	},
};
