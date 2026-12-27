// <infield-button> in ja. Keys follow infield-button.en.ts; tools/docs-registry.ts assembles them.
export default {
	name: "入力欄内ボタン",
	description: "入力欄の端につながったボタン。一覧を開く山形、数を上げ下げする二つ半分、伏せ字を見せる目。",
	props: {
		icon: {
			description: "どのワークフローアイコンを描くか。",
		},
		label: {
			description: "何をするボタンか。アイコンが見えない人のために。",
		},
		position: {
			description:
				"入力欄のどの辺につながるか。その辺は角を立てたままになる。上と下は数の上げ下げの二つ半分、単独なら四隅とも丸いまま。",
		},
		size: {
			description: "乗る入力欄に合わせたボタンの大きさ。",
		},
		quiet: {
			description: "背景とつなぎ目をなくし、入力欄の上にアイコンだけを残す。",
		},
		controls: {
			description: "結びついている入力欄の id。読み上げのために。",
			placeholder: "乗っている入力欄の id",
		},
		disabled: {
			description: "無効。ポインターもキーボードも押下も受け付けない。",
		},
	},
	presets: {
		standalone: "単独",
		onTheLeft: "左側",
		default: "既定",
		stepperUp: "数の上げ下げの片方",
		quiet: "控えめ",
		large: "大",
		disabled: "無効",
	},
	events: {
		click: "ボタンが押された。",
	},
};
