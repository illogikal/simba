import { types } from 'mobx-state-tree'
import { storeActions, storeFactory } from '../../lib/store-tag'
import { COLOR_FORMATS, COLOR_SPACES, colorDetail, formatColor, parseColor } from '../../lib/color'

export { COLOR_FORMATS, COLOR_SPACES } from '../../lib/color'

# How the editor picks the hue: a slider under the square, or a ring around it, as Adobe's own
# apps do. Both pick the same color; the ring takes more room and reads as one control.
export const COLOR_EDITOR_VARIANTS = ['area', 'wheel']

# Everything a ColorEditor shows: the color being edited, and which of its pieces are drawn.
#
# One color, written the way a page writes one (`value`), and read back into a hue and two
# positions for the area, the sliders and the ring every time it is drawn. Keeping the four of
# them as numbers of their own is how pickers end up showing four colors that have drifted apart.
export const ColorEditorStore = types.model('ColorEditorStore', {
	# The color, in any CSS syntax going in; written in `format` and `colorSpace` once picked.
	value: types.optional(types.string, '')
	# What it is a color of, read out with the group. A picker on its own on a page needs one.
	label: types.optional(types.string, '')
	# Which space the area and the sliders work in, and how a picked color is written.
	colorSpace: types.optional(types.enumeration('ColorEditorSpace', COLOR_SPACES), 'hsv')
	format: types.optional(types.enumeration('ColorEditorFormat', COLOR_FORMATS), 'hex')
	# A slider under the square, or a ring around it.
	variant: types.optional(types.enumeration('ColorEditorVariant', COLOR_EDITOR_VARIANTS), 'area')
	# Whether the color can be see-through: off, there is no alpha slider and a color that
	# arrives with transparency is kept at full strength.
	alpha: types.optional(types.boolean, yes)
	# The page's own colors, offered first: one per line or separated by commas.
	palette: types.optional(types.string, '')
	# Whether the reader may change the space, or it is the page's to decide.
	spacePicker: types.optional(types.boolean, no)
	# A button that picks a color from anywhere on the screen, where the browser has one
	# (Chrome and Edge do; Safari and Firefox don't, and there the button isn't drawn).
	eyedropper: types.optional(types.boolean, yes)
	# Remember the colors picked here and offer them again, newest first. Kept in the store
	# only: nothing is written to the browser, so a page decides for itself what to keep.
	recent: types.optional(types.boolean, no)
	# The remembered colors, newest first, one per line. A page can fill it to carry them over.
	recentColors: types.optional(types.string, '')
	# How many to remember.
	recentLimit: types.optional(types.number, 8)
	# How wide the square is (the ring is drawn around a square this wide).
	size: types.optional(types.string, '192px')
	disabled: types.optional(types.boolean, no)
}).views(do(store)
	{
		# The color the pieces sit on: what `value` holds, or Spectrum's blue while it holds
		# nothing, so the square opens somewhere rather than on black.
		get picked # type: import("../../lib/color").PickedColor
			parseColor(store.value, store.colorSpace) or { hue: 210, x: 1, y: 1, alpha: 1 }

		get isColor
			!!parseColor(store.value, store.colorSpace)

		get normalised
			const picked = parseColor(store.value, store.colorSpace)
			picked ? formatColor(store.kept(picked), store.colorSpace, store.format) : ''

		# a color with its transparency dropped when this editor has no alpha
		def kept picked
			store.alpha ? picked : { ...picked, alpha: 1 }

		get paletteColors # type: string[]
			store.palette.split(/[\n,]/).map(do $1.trim!).filter(do $1.length > 0)

		get recentList # type: string[]
			store.recentColors.split('\n').map(do $1.trim!).filter(do $1.length > 0)

		get showsRecent
			store.recent and store.recentList.length > 0

		# The ring is drawn a quarter wider than the square would be on its own, so the editor takes
		# about the same room either way; the wheel sizes the square in its hole to fit.
		get wheelSize
			"calc({store.size} * 1.25)"

		get detail # type: import("../../lib/color").ColorDetail & { value: string, color: string, colorSpace: string, recent: string[] }
			{
				...colorDetail(store.kept(store.picked), store.colorSpace, store.format)
				value: store.value
				color: store.normalised
				colorSpace: store.colorSpace
				recent: store.recentList
			}
	}
).actions(do(store)
	{
		...storeActions(store)

		# A color from any piece of the editor, or from outside it: written the one way.
		picks: do(color)
			const picked = typeof color == 'string' ? parseColor(color, store.colorSpace) : color
			return unless picked
			store.value = formatColor(store.kept(picked), store.colorSpace, store.format)
		# type: (color: string | import("../../lib/color").PickedColor) => unknown

		# The ring moved: a new hue, with the rest of the color where it was.
		turns: do(hue)
			return unless typeof hue == 'number' and Number.isFinite(hue)
			store.picks({ ...store.picked, hue: hue })
		# type: (hue: number) => unknown

		# A color the reader settled on goes to the front of the recent ones, once.
		remember: do(color)
			return unless store.recent
			const picked = parseColor(color or '', store.colorSpace)
			return unless picked
			const text = formatColor(store.kept(picked), store.colorSpace, store.format)
			const rest = store.recentList.filter(do $1.toLowerCase! != text.toLowerCase!)
			store.recentColors = [text, ...rest].slice(0, Math.max(0, store.recentLimit)).join('\n')
		# type: (color: string) => unknown
	}
)

# A ColorEditorStore from loose values (invalid ones are dropped instead of throwing).
export const createColorEditorStore = storeFactory(ColorEditorStore)
