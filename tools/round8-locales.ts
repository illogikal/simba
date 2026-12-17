/**
 * One-off: writes this round's new words — the shared `validation` and `fullWidth` props, the
 * combo box's multiple selection, the cycle button's colour and indeterminate state, the date
 * picker's picking flag — into all five locale files, plus the new enum labels.
 * Run with `bun run tools/round8-locales.ts`.
 */
import { readFileSync, writeFileSync } from "node:fs";
import { join, resolve } from "node:path";

const localeDir = join(resolve(import.meta.dir, ".."), "apps/docs/src/i18n/locales");

type Prop = string | { description: string; placeholder?: string };

/** Per language: the props to add or replace, by component, and the presets. */
type Round = {
	values: Record<string, string>;
	props: Record<string, Record<string, Prop>>;
	presets: Record<string, Record<string, string>>;
	/** props that no longer exist and should go */
	stale: Record<string, string[]>;
};

const VALIDATION: Record<string, string> = {
	en: "Whether what the field holds has been checked, and how it came out.",
	de: "Ob der Inhalt geprüft wurde – und wie es ausging.",
	es: "Si lo que hay en el campo se ha comprobado, y cómo salió.",
	ja: "入力内容を検査したかどうかと、その結果。",
	zh: "字段里的内容是否已检查过，以及结果如何。",
};

const FULL_WIDTH: Record<string, string> = {
	en: "Fill the column the field is in, rather than its own width.",
	de: "Füllt die Spalte, in der das Feld steht, statt seiner eigenen Breite.",
	es: "Ocupa toda la columna en la que está el campo, en vez de su propio ancho.",
	ja: "自分の幅ではなく、置かれた列いっぱいに広がります。",
	zh: "占满所在的一列，而不是只用自身宽度。",
};

const ROUNDS: Record<string, Round> = {
	en: {
		values: { valid: "Checked and right", invalid: "Checked and wrong", none: "Not checked" },
		props: {
			checkbox: { validation: VALIDATION.en as string, fullWidth: FULL_WIDTH.en as string },
			"color-area": { validation: VALIDATION.en as string },
			"color-slider": { validation: VALIDATION.en as string, fullWidth: FULL_WIDTH.en as string },
			"color-wheel": { validation: VALIDATION.en as string },
			"combo-box": {
				validation: VALIDATION.en as string,
				fullWidth: FULL_WIDTH.en as string,
				multiple: "Pick more than one. The list stays open as rows are ticked, and the field says how many are picked.",
				values: { placeholder: "fr,jp", description: "Everything picked, as a comma-separated list of values." },
				selectedWord: 'The word after the count once several rows are picked ("3 selected").',
			},
			"date-picker": {
				validation: VALIDATION.en as string,
				fullWidth: FULL_WIDTH.en as string,
				pickingEnd: "Whether the next day picked is the far end of the range rather than its start.",
			},
			dial: { validation: VALIDATION.en as string },
			"cycle-button": {
				indeterminate:
					"Neither state: the dash a button wears when what it switches is half on. The next press settles it.",
				variant: "The button's colour, for when what it switches is the thing that went right or wrong.",
			},
		},
		presets: {
			checkbox: { valid: "Checked and right", invalid: "Checked and wrong" },
			"combo-box": { multiple: "Several at once", valid: "Checked and right" },
			"date-picker": { invalid: "Checked and wrong" },
			dial: { invalid: "Checked and wrong" },
			"cycle-button": { success: "In the success colour", mixed: "Half on" },
		},
		stale: { checkbox: ["invalid"], "combo-box": ["invalid"], "date-picker": ["invalid"] },
	},
	de: {
		values: { valid: "Geprüft und richtig", invalid: "Geprüft und falsch", none: "Nicht geprüft" },
		props: {
			checkbox: { validation: VALIDATION.de as string, fullWidth: FULL_WIDTH.de as string },
			"color-area": { validation: VALIDATION.de as string },
			"color-slider": { validation: VALIDATION.de as string, fullWidth: FULL_WIDTH.de as string },
			"color-wheel": { validation: VALIDATION.de as string },
			"combo-box": {
				validation: VALIDATION.de as string,
				fullWidth: FULL_WIDTH.de as string,
				multiple:
					"Mehreres auswählen. Die Liste bleibt offen, während Zeilen angehakt werden, und das Feld sagt, wie viele es sind.",
				values: { placeholder: "fr,jp", description: "Alles Ausgewählte, als Liste von Werten mit Kommas." },
				selectedWord: "Das Wort hinter der Zahl, sobald mehrere Zeilen gewählt sind („3 ausgewählt“).",
			},
			"date-picker": {
				validation: VALIDATION.de as string,
				fullWidth: FULL_WIDTH.de as string,
				pickingEnd: "Ob der nächste gewählte Tag das andere Ende des Zeitraums ist statt sein Anfang.",
			},
			dial: { validation: VALIDATION.de as string },
			"cycle-button": {
				indeterminate:
					"Kein Zustand: der Strich, den ein Knopf trägt, wenn das Geschaltete halb an ist. Der nächste Druck legt ihn fest.",
				variant: "Die Farbe des Knopfs – für das, was gut oder schief gegangen ist.",
			},
		},
		presets: {
			checkbox: { valid: "Geprüft und richtig", invalid: "Geprüft und falsch" },
			"combo-box": { multiple: "Mehrere auf einmal", valid: "Geprüft und richtig" },
			"date-picker": { invalid: "Geprüft und falsch" },
			dial: { invalid: "Geprüft und falsch" },
			"cycle-button": { success: "In der Erfolgsfarbe", mixed: "Halb an" },
		},
		stale: { checkbox: ["invalid"], "combo-box": ["invalid"], "date-picker": ["invalid"] },
	},
	es: {
		values: { valid: "Comprobado y correcto", invalid: "Comprobado y erróneo", none: "Sin comprobar" },
		props: {
			checkbox: { validation: VALIDATION.es as string, fullWidth: FULL_WIDTH.es as string },
			"color-area": { validation: VALIDATION.es as string },
			"color-slider": { validation: VALIDATION.es as string, fullWidth: FULL_WIDTH.es as string },
			"color-wheel": { validation: VALIDATION.es as string },
			"combo-box": {
				validation: VALIDATION.es as string,
				fullWidth: FULL_WIDTH.es as string,
				multiple: "Elegir más de uno. La lista sigue abierta mientras se marcan filas, y el campo dice cuántas van.",
				values: { placeholder: "fr,jp", description: "Todo lo elegido, como lista de valores separados por comas." },
				selectedWord: "La palabra que sigue al número cuando hay varias filas elegidas («3 seleccionados»).",
			},
			"date-picker": {
				validation: VALIDATION.es as string,
				fullWidth: FULL_WIDTH.es as string,
				pickingEnd: "Si el próximo día elegido es el otro extremo del intervalo en vez de su principio.",
			},
			dial: { validation: VALIDATION.es as string },
			"cycle-button": {
				indeterminate:
					"Ningún estado: la raya que lleva un botón cuando lo que cambia está a medias. La siguiente pulsación lo asienta.",
				variant: "El color del botón, para cuando lo que cambia es lo que salió bien o mal.",
			},
		},
		presets: {
			checkbox: { valid: "Comprobado y correcto", invalid: "Comprobado y erróneo" },
			"combo-box": { multiple: "Varios a la vez", valid: "Comprobado y correcto" },
			"date-picker": { invalid: "Comprobado y erróneo" },
			dial: { invalid: "Comprobado y erróneo" },
			"cycle-button": { success: "En el color de éxito", mixed: "A medias" },
		},
		stale: { checkbox: ["invalid"], "combo-box": ["invalid"], "date-picker": ["invalid"] },
	},
	ja: {
		values: { valid: "検査して問題なし", invalid: "検査して誤り", none: "未検査" },
		props: {
			checkbox: { validation: VALIDATION.ja as string, fullWidth: FULL_WIDTH.ja as string },
			"color-area": { validation: VALIDATION.ja as string },
			"color-slider": { validation: VALIDATION.ja as string, fullWidth: FULL_WIDTH.ja as string },
			"color-wheel": { validation: VALIDATION.ja as string },
			"combo-box": {
				validation: VALIDATION.ja as string,
				fullWidth: FULL_WIDTH.ja as string,
				multiple: "複数選べます。チェックしてもリストは開いたままで、欄には選んだ数が出ます。",
				values: { placeholder: "fr,jp", description: "選ばれたものすべて。値をコンマ区切りで。" },
				selectedWord: "複数選んだときに数の後ろに付く語（「3 件選択」）。",
			},
			"date-picker": {
				validation: VALIDATION.ja as string,
				fullWidth: FULL_WIDTH.ja as string,
				pickingEnd: "次に選ぶ日が期間の終わりか、始まりか。",
			},
			dial: { validation: VALIDATION.ja as string },
			"cycle-button": {
				indeterminate: "どちらでもない状態。切り替える対象が半分だけのときに出す横線で、次に押すと確定します。",
				variant: "ボタンの色。切り替える対象がうまくいった／いかなかったことを示すときに。",
			},
		},
		presets: {
			checkbox: { valid: "検査して問題なし", invalid: "検査して誤り" },
			"combo-box": { multiple: "複数選択", valid: "検査して問題なし" },
			"date-picker": { invalid: "検査して誤り" },
			dial: { invalid: "検査して誤り" },
			"cycle-button": { success: "成功の色で", mixed: "半分だけ" },
		},
		stale: { checkbox: ["invalid"], "combo-box": ["invalid"], "date-picker": ["invalid"] },
	},
	zh: {
		values: { valid: "已检查，没问题", invalid: "已检查，有错", none: "未检查" },
		props: {
			checkbox: { validation: VALIDATION.zh as string, fullWidth: FULL_WIDTH.zh as string },
			"color-area": { validation: VALIDATION.zh as string },
			"color-slider": { validation: VALIDATION.zh as string, fullWidth: FULL_WIDTH.zh as string },
			"color-wheel": { validation: VALIDATION.zh as string },
			"combo-box": {
				validation: VALIDATION.zh as string,
				fullWidth: FULL_WIDTH.zh as string,
				multiple: "可以多选。勾选时列表保持打开，字段里显示已选了几项。",
				values: { placeholder: "fr,jp", description: "已选中的全部内容，用逗号分隔的值。" },
				selectedWord: "选中多项时跟在数字后面的词（“3 项已选”）。",
			},
			"date-picker": {
				validation: VALIDATION.zh as string,
				fullWidth: FULL_WIDTH.zh as string,
				pickingEnd: "下一次选的日子是这一段的末尾，还是开头。",
			},
			dial: { validation: VALIDATION.zh as string },
			"cycle-button": {
				indeterminate: "两种状态之外：所切换的东西只有一半打开时显示的横线，再按一次就定下来。",
				variant: "按钮的颜色，用在所切换的东西成功或出错的时候。",
			},
		},
		presets: {
			checkbox: { valid: "已检查，没问题", invalid: "已检查，有错" },
			"combo-box": { multiple: "一次选多个", valid: "已检查，没问题" },
			"date-picker": { invalid: "已检查，有错" },
			dial: { invalid: "已检查，有错" },
			"cycle-button": { success: "成功色", mixed: "半开" },
		},
		stale: { checkbox: ["invalid"], "combo-box": ["invalid"], "date-picker": ["invalid"] },
	},
};

const key = (name: string) => (/^[a-z][a-zA-Z0-9]*$/.test(name) ? name : JSON.stringify(name));

/** The body of `components.<id>`, as a [start, end) slice of the file. */
function componentBlock(text: string, id: string): [number, number] {
	const start = text.indexOf(`\n\t\t${key(id)}: {`);
	if (start < 0) throw new Error(`${id}: no block`);
	const end = text.indexOf("\n\t\t},\n", start);
	return [start, end];
}

function section(text: string, from: number, to: number, name: string): [number, number] {
	const start = text.indexOf(`\n\t\t\t${name}: {`, from);
	if (start < 0 || start > to) throw new Error(`${name}: no section`);
	const end = text.indexOf("\n\t\t\t},", start);
	return [start, end];
}

if (import.meta.main) {
	for (const [language, round] of Object.entries(ROUNDS)) {
		const path = join(localeDir, `${language}.ts`);
		let text = readFileSync(path, "utf8");

		for (const [id, props] of Object.entries(round.props)) {
			for (const [name, value] of Object.entries(props)) {
				const [from, to] = componentBlock(text, id);
				const [, propsEnd] = section(text, from, to, "props");
				const parts =
					typeof value === "string"
						? `description: ${JSON.stringify(value)}`
						: [
								...(value.placeholder ? [`placeholder: ${JSON.stringify(value.placeholder)}`] : []),
								`description: ${JSON.stringify(value.description)}`,
							].join(", ");
				const line = `\n\t\t\t\t${key(name)}: { ${parts} },`;
				// replace the prop if it is there, else add it at the end of the section
				const existing = new RegExp(`\n\t{4}${key(name)}: \\{[^\n]*`).exec(text.slice(from, to));
				if (existing) {
					const at = from + (existing.index ?? 0);
					text = text.slice(0, at) + line + text.slice(at + existing[0].length);
				} else {
					text = text.slice(0, propsEnd) + line + text.slice(propsEnd);
				}
			}
		}

		for (const [id, presets] of Object.entries(round.presets)) {
			for (const [name, label] of Object.entries(presets)) {
				const [from, to] = componentBlock(text, id);
				const [, presetsEnd] = section(text, from, to, "presets");
				const line = `\n\t\t\t\t${key(name)}: ${JSON.stringify(label)},`;
				const existing = new RegExp(`\n\t{4}${key(name)}: [^\n]*`).exec(text.slice(from, to));
				if (existing) {
					const at = from + (existing.index ?? 0);
					text = text.slice(0, at) + line + text.slice(at + existing[0].length);
				} else {
					text = text.slice(0, presetsEnd) + line + text.slice(presetsEnd);
				}
			}
		}

		for (const [id, names] of Object.entries(round.stale)) {
			for (const name of names) {
				const [from, to] = componentBlock(text, id);
				const existing = new RegExp(`\n\t{4}${key(name)}: \\{[^\n]*`).exec(text.slice(from, to));
				if (existing) {
					const at = from + (existing.index ?? 0);
					text = text.slice(0, at) + text.slice(at + existing[0].length);
				}
			}
		}

		// the enum labels
		const at = text.indexOf("\t\tvalues: {\n");
		const valuesEnd = text.indexOf("\n\t\t},", at);
		for (const [value, label] of Object.entries(round.values)) {
			const existing = new RegExp(`\n\t{3}${key(value)}: [^\n]*`).exec(text.slice(at, valuesEnd));
			if (!existing) {
				const start = at + "\t\tvalues: {\n".length;
				text = `${text.slice(0, start)}\t\t\t${key(value)}: ${JSON.stringify(label)},\n${text.slice(start)}`;
			}
		}

		writeFileSync(path, text);
		console.log(`${language}: written`);
	}
}
