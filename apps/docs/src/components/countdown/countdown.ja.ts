// <countdown> in ja. Keys follow countdown.en.ts; tools/docs-registry.ts assembles them.
export default {
	name: "カウントダウン",
	description:
		"ある時点までの残りを単位ごとに数えます。公開までの日数、キックオフまでの分、あるいは出来事からの経過時間。",
	props: {
		to: {
			placeholder: "2027-01-01T00:00:00Z",
			description: "数える先の時点（日付と時刻）。",
		},
		units: {
			placeholder: "days,hours,minutes,seconds",
			description: "見せる単位をコンマ区切りで。いちばん大きい単位より上の分は、その単位に繰り入れます。",
		},
		now: {
			description: "時計。タグが刻みごとに現在時刻を書き込みます。",
		},
		interval: {
			description: "刻む間隔（ミリ秒）。",
		},
		countUp: {
			description: "時点を過ぎたら、どれだけ経ったかを数え続けます。",
		},
		agoWord: {
			description: "時点を過ぎたあと、数字のうしろに置く語（「3 日前」）。",
		},
		pad: {
			description: "どの数字も 2 桁に揃えます。",
		},
		labels: {
			description: "数字の下に単位を出します。",
		},
		locale: {
			placeholder: "ja-JP",
			description: "単位名の言語。空なら読み手の言語。",
		},
		running: {
			description: "時計が動いています。止めると数字はそのまま。",
		},
	},
	presets: {
		default: "既定",
		short: "時・分・秒",
		long: "年と月",
		bare: "数字だけ",
	},
	events: {
		finish: "時点に達しました。detail に数えていた時点が入ります。",
	},
};
