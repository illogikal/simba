import { types } from 'mobx-state-tree'
import tinycolor from 'tinycolor2'
import { storeActions } from 'imba-spectrum-next/store-tag'
import { FORMATS, formatColor, harmonies as color_harmonies, toHex8 } from '../color-tools'

export const PALETTE_STORAGE_KEY = 'imba-spectrum-next:palette'

def clamp n, min, max
	Math.min(max, Math.max(min, Number(n) or 0))

# State of the Color studio: the current color (as #rrggbbaa), its display format, the
# harmony settings and the saved palette. The text field's draft and the colors taken
# from an image are volatile.
export const ColorStudioStore = types.model('ColorStudioStore', {
	color: types.optional(types.string, '#3b63fbff')
	format: types.optional(types.enumeration('ColorFormat', FORMATS), 'HEX')
	analogous_results: types.optional(types.number, 6)
	analogous_slices: types.optional(types.number, 30)
	monochrome_results: types.optional(types.number, 6)
	palette: types.array(types.string)
}).volatile(do
	{
		draft: null
		image_url: null
		image_colors: []
	}
).views(do(store)
	{
		get hsv
			tinycolor(store.color).toHsv!

		get hue
			Math.round(store.hsv.h)

		get alpha
			tinycolor(store.color).getAlpha!

		get opaque
			tinycolor(store.color).setAlpha(1).toHexString!

		get hue_color
			tinycolor(h: store.hsv.h, s: 1, v: 1).toHexString!

		get formatted
			formatColor(store.color, store.format)

		# what the text field shows: the user's draft while they type, else the color
		get text
			store.draft == null ? store.formatted : store.draft

		get draft_invalid
			store.draft != null and !toHex8(store.draft)

		get harmonies
			color_harmonies(store.color, {
				analogous: store.analogous_results
				slices: store.analogous_slices
				monochrome: store.monochrome_results
			})

		in_palette: do(color) store.palette.includes(toHex8(color))

		format_of: do(color) formatColor(color, store.format)

		get palette_text
			store.palette.map(do formatColor($1, store.format)).join('\n')

		get palette_css
			store.palette.map(do(c, i) "--palette-{i + 1}: {formatColor(c, store.format)};").join('\n')
	}
).actions(do(store)
	{
		...storeActions(store)
		# Any CSS color. Returns false (and keeps the current color) when it isn't one.
		setColor: do(value)
			const hex = toHex8(String(value or ''))
			return no unless hex
			store.color = hex
			store.draft = null
			yes
		# Text typed in the field: applied when valid, kept as a draft either way.
		type: do(text)
			store.draft = text
			const hex = toHex8(text)
			store.color = hex if hex
		finishTyping: do store.draft = null
		setHsv: do(h, s, v)
			const a = store.alpha
			store.color = tinycolor(h: clamp(h, 0, 360), s: clamp(s, 0, 1), v: clamp(v, 0, 1), a: a).toHex8String!
			store.draft = null
		setHue: do(h) store.setHsv(h, store.hsv.s, store.hsv.v)
		setAlpha: do(a)
			store.color = tinycolor(store.color).setAlpha(clamp(a, 0, 1)).toHex8String!
			store.draft = null
		setFormat: do(format) store.set('format', format)
		setCount: do(key, n) store.set(key, clamp(Math.round(n), 1, 60))
		add: do(value)
			const hex = toHex8(String(value or ''))
			store.palette.push(hex) if hex and !store.palette.includes(hex)
		remove: do(value) store.palette.remove(value)
		clearPalette: do store.palette.clear!
		setImage: do(url, colors)
			store.image_url = url
			store.image_colors = colors
		clearImage: do
			store.image_url = null
			store.image_colors = []
	}
)

# Creates the store with the palette saved in localStorage, and saves it on change.
export def createColorStudio storage = globalThis.localStorage
	let palette = []
	try
		palette = JSON.parse(storage..getItem(PALETTE_STORAGE_KEY) or '[]').filter(do toHex8(String($1)))
	catch
		palette = []
	ColorStudioStore.create(palette: palette.map(do toHex8($1)))
