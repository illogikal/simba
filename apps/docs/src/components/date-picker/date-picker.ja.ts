// <date-picker> in ja. Keys follow date-picker.en.ts; tools/docs-registry.ts assembles them.
export default {
	name: "日付ピッカー",
	description:
		"下にカレンダーのつく入力欄。1 日でも期間でも選べます。日付は時刻もタイムゾーンもない素の日として出入りします。",
	props: {
		withTime: {
			description:
				"日付に加えて時刻も入力させます。時刻フィールドはカレンダーの下に出て、フィールドには両方が表示されます。",
		},
		time: {
			description: "時刻。24 時間制の HH:MM で指定し、読み手の言語の書き方で表示されます。",
		},
		endTime: {
			description: "期間の終わりの時刻。HH:MM で指定します。",
		},
		required: {
			description:
				"日付の選択が必須です。ラベルに Spectrum のアスタリスクが付き、フィールドは必須として読み上げられます。",
		},
		value: {
			placeholder: "2027-03-10",
			description: "選ばれた日。",
		},
		end: {
			placeholder: "2027-03-17",
			description: "期間を選ぶときの終わりの日。",
		},
		range: {
			description: "1 日ではなく 2 日を選びます。",
		},
		month: {
			description: "カレンダーが見せている月。",
		},
		cursor: {
			description: "矢印キーがいる日。",
		},
		today: {
			description: "今日がどの日か。タグがマウント時に入れます。",
		},
		min: {
			placeholder: "2027-01-01",
			description: "選べるいちばん早い日。",
		},
		max: {
			placeholder: "2027-12-31",
			description: "選べるいちばん遅い日。",
		},
		locale: {
			placeholder: "ja-JP",
			description: "月名・曜日・欄の言語。空なら読み手の言語。",
		},
		label: {
			placeholder: "開始",
			description: "何の欄か。",
		},
		placeholder: {
			placeholder: "日を選ぶ",
			description: "空のときに出す文字。",
		},
		size: {
			description: "欄の大きさ。",
		},
		quiet: {
			description: "枠を消して下の 1 本線だけにします。",
		},
		disabled: {
			description: "使えなくなり、キーボードも飛ばします。",
		},
		readOnly: {
			description: "日は読めますが、変えられません。",
		},
		open: {
			description: "カレンダーが開いています。",
		},
		validation: {
			description: "入力内容を検査したかどうかと、その結果。",
		},
		fullWidth: {
			description: "自分の幅ではなく、置かれた列いっぱいに広がります。",
		},
		pickingEnd: {
			description: "次に選ぶ日が期間の終わりか、始まりか。",
		},
		hovered: {
			description:
				"期間の終わりがまだ決まっていないあいだ、ポインタが乗っている日。押したときに選ばれる範囲を先に見せます。",
		},
		disabledDays: {
			description: "範囲の内側でも選べない日。すでに埋まっている日。",
		},
		multiple: {
			description: "欄向けではない。離れた何日かを選ぶのはカレンダーの役目。",
		},
		values: {
			description: "選ばれているすべての日。複数選べるカレンダーだけが使う。",
		},
		helpText: {
			description: "下に添える文言。ラベルだけでは足りないことを書く。",
		},
		errorText: {
			description: "不正なあいだ、その代わりに出す文言。",
		},
	},
	presets: {
		dateTime: "日付と時刻",
		required: "必須",
		default: "既定",
		range: "期間",
		bounded: "1 か月のうち",
		german: "ドイツ語で",
		quiet: "静か",
		invalid: "検査して誤り",
	},
	events: {
		change:
			"日が選ばれました。detail に日と、期間ならその終わりが入ります。時刻付きのときは detail に時刻も入り、時刻フィールドからも送られます。",
		open: "カレンダーが開いた、または閉じました。",
	},
	slots: {
		contextualHelp:
			"ラベルの後ろ（ラベルの外）に表示される ContextualHelp（ⓘ）。そのボタンがフィールド名の一部として読み上げられないようにします。",
	},
};
