// <calendar> in ja. Keys follow calendar.en.ts; tools/docs-registry.ts assembles them.
export default {
	name: "カレンダー",
	description: "選ぶための一か月。一日、続いた何日か、あるいは離れた何日か。",
	props: {
		value: {
			description: "選んだ日、または期間の手前の端。YYYY-MM-DD で表す。",
		},
		end: {
			description: "期間の向こう側の端。",
		},
		range: {
			description: "続いた何日かを選ぶ。最初の押下で始まり、二度目で閉じる。",
		},
		multiple: {
			description: "離れた何日かを選ぶ。選んである日を押すと外れる。",
		},
		month: {
			description: "表示している月。空なら選んだ日、なければ今日に従う。",
		},
		values: {
			description: "複数選べるときに選ばれているすべての日。",
		},
		disabledDays: {
			description: "範囲の内側でも選べない日。すでに埋まっている日や、休みの日。",
		},
		cursor: {
			description: "格子の中でキーボードが当たっている日。",
		},
		hovered: {
			description: "期間が向こう側の端を待っている間、ポインタが重なっている日。",
		},
		pickingEnd: {
			description: "次の押下が新しい期間を始めるのではなく、向こう側の端を決めるかどうか。",
		},
		today: {
			description: "どの日を今日として描くか。空なら時計を読む。",
		},
		min: {
			description: "選べる最も早い日。",
		},
		max: {
			description: "選べる最も遅い日。",
		},
		locale: {
			description: "月と曜日を書く言語と、週の始まりの曜日。空なら読者のもの。",
		},
		size: {
			description: "格子と文字の大きさ。",
		},
		label: {
			description: "このカレンダーが何のためのものか。格子だけに出会う読者に向けたもの。",
		},
		years: {
			description: "一年ずつ動かす二組目の矢印。",
		},
		buttons: {
			description: "格子の下に並ぶボタン。",
		},
		todayLabel: {
			description: "今日へ戻るボタンの名前。",
		},
		clearLabel: {
			description: "選択を取り消すボタンの名前。",
		},
		selectionLabel: {
			description: "選んだ日へ戻るボタンの名前。",
		},
		disabled: {
			description: "読むためのカレンダーで、答えるためのものではない。",
		},
		readOnly: {
			description: "表示している日は変えられないが、淡くは描かない。",
		},
	},
	presets: {
		default: "既定",
		range: "続いた何日か",
		multiple: "離れた何日か",
		bounded: "範囲つき",
		withButtons: "ボタンつき",
		disabled: "無効",
	},
	events: {
		change: "日が選ばれた、または選択が外された。詳細にその日、向こう側の端、選ばれているすべての日が入る。",
		month: "別の月を表示した。",
	},
};
