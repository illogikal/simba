import { types } from 'mobx-state-tree'
import { storeActions, storeFactory } from '../../lib/store-tag'
import { COLOR_FORMATS, COLOR_SPACES, colorDetail, formatColor, parseColor } from '../../lib/color'
import { VALIDATION_STATES } from '../../lib/field'
import { variableNameIn } from '../../lib/css-vars'
import { COLOR_EDITOR_VARIANTS } from '../color-editor/color-editor.store'

export const COLOR_FIELD_SIZES = ['S', 'M', 'L', 'XL']

# What the field is for. 'color' is the whole thing; the other two hold one number each, because
# plenty of props are a hue or an opacity rather than a color, and a field that makes you write
# `hsl(210 100% 50%)` to say 210 is not helping.
export const COLOR_FIELD_MODES = ['color', 'hue', 'opacity']

# Everything a ColorField shows: a text field holding a color, with a swatch at the end of it
# that opens a picker.
#
# The field is a real text field, because a color is a thing people paste: `#663399` out of a
# brand document, `rebeccapurple` out of a stylesheet, an `rgb()` out of somewhere else. All of
# those are read (`parseColor` in lib/color.ts asks the browser, so a name the browser knows is
# a name this knows), and what comes back out is written one way — the `format`, in the
# `colorSpace` — so a page reading `value` gets one shape of answer rather than whatever was
# typed. The rewriting happens when the reader is finished with the field, not on the keystroke:
# a field that rewrites under the cursor cannot be typed in.
export const ColorFieldStore = types.model('ColorFieldStore', {
	# What the field holds. Written back in `format` once it parses and the reader has finished.
	value: types.optional(types.string, '')
	# Whether the field offers to empty itself. On, as on the DropZone: a field that holds
	# something the reader typed should let them take it back out. Off for a field that must
	# always hold something, where a cross would offer a state the page cannot accept.
	clearable: types.optional(types.boolean, yes)
	# the words above the field, and the ghost inside it
	label: types.optional(types.string, '')
	placeholder: types.optional(types.string, '')
	size: types.optional(types.enumeration('ColorFieldSize', COLOR_FIELD_SIZES), 'M')
	quiet: types.optional(types.boolean, no)
	sideLabel: types.optional(types.boolean, no)
	fullWidth: types.optional(types.boolean, no)
	disabled: types.optional(types.boolean, no)
	readOnly: types.optional(types.boolean, no)
	required: types.optional(types.boolean, no)
	# What the page says about it, which is its own business — a color can be a real color and
	# still be the wrong one. A color that does not parse is invalid whatever this says.
	validation: types.optional(types.enumeration('ColorFieldValidation', VALIDATION_STATES), 'neutral')
	helpText: types.optional(types.string, '')
	errorText: types.optional(types.string, '')
	# what the field is called when it is sent with a form
	name: types.optional(types.string, '')
	# Which space the picker works in and the value is normalised to, and the shape the value is
	# written in. Both are what the ColorArea and the ColorSlider already understand.
	colorSpace: types.optional(types.enumeration('ColorFieldSpace', COLOR_SPACES), 'hsv')
	format: types.optional(types.enumeration('ColorFieldFormat', COLOR_FORMATS), 'hex')
	# Whether a color here can be see-through. Off, the picker has no alpha slider and a color
	# that arrives with transparency is kept at full strength.
	alpha: types.optional(types.boolean, yes)
	# Colors offered in the picker before the area: the ones a page uses over and over, written
	# the way the SwatchGroup takes them — one per line, or separated by commas. Any color
	# `parseColor` reads will do.
	palette: types.optional(types.string, '')
	# Whether the reader may change the space in the picker, or it is the page's to decide.
	spacePicker: types.optional(types.boolean, yes)
	# How the picker picks the hue: a slider under the square ('area'), or a ring around it
	# ('wheel'), as Adobe's own apps do.
	variant: types.optional(types.enumeration('ColorFieldVariant', COLOR_EDITOR_VARIANTS), 'area')
	# A button in the picker that takes a color from anywhere on the screen, where the browser
	# has one (Chrome and Edge; elsewhere it isn't drawn).
	eyedropper: types.optional(types.boolean, yes)
	# Remember the colors picked here and offer them again in the picker, newest first. Kept in
	# the store only, so a page decides for itself whether to save them anywhere.
	recent: types.optional(types.boolean, no)
	# The remembered colors, newest first, one per line. A page can fill it to carry them over.
	recentColors: types.optional(types.string, '')
	# Whether a CSS variable may stand in for a color here. On, `var(--spectrum-blue-900)` is
	# a value this field accepts and keeps: the swatch shows what it comes out as on the page,
	# but the text stays the reference, because a page that writes one is asking to follow the
	# theme rather than to pin a color down. Picking from the picker replaces it, as it must.
	mode: types.optional(types.enumeration('ColorFieldMode', COLOR_FIELD_MODES), 'color')
	variables: types.optional(types.boolean, no)
	# A color to show in the swatch while the field is empty, and to open the picker on. It is
	# not a value and is never written back: it is for a field that stands for something that
	# already has a color — an override on a theme variable, say — so the reader can see what
	# they are about to change rather than a blank square.
	placeholderColor: types.optional(types.string, '')
	# What the variable above comes out as, and what it goes through on the way. A store cannot
	# read a stylesheet or ask an element what it computes to, so the tag works these out and
	# writes them here; everything that reasons about the color then has one place to look.
	resolved: types.optional(types.string, '')
	chain: types.optional(types.string, '')
	# Whether the picker is up. A page can open it; the swatch and the keyboard do too.
	open: types.optional(types.boolean, no)
}).views(do(store)
	{
		get sizeClass
			"spectrum-ColorField--size{store.size}"

		# The swatch sits inside the field with room around it, so it is a size down from the
		# field itself: one that matched the field's height would fill it edge to edge and read
		# as a block stuck on the end rather than a color in a box.
		get swatchSize
			store.size == 'S' ? 'XS' : (store.size == 'XL' ? 'M' : 'S')

		# The same idea for the clear button, except its smallest is S: handing it the swatch's
		# XS would be a size it does not have.
		get clearSize
			store.size == 'XL' ? 'L' : (store.size == 'L' ? 'M' : 'S')

		# The variable this field is pointing at, if it is pointing at one at all. `var(--a)`,
		# `var(--a, red)` and a bare `--a` all mean the same thing to anyone typing.
		# The two number modes behave as one wherever the difference does not matter.
		get isNumberMode
			store.mode != 'color'

		get numberMin
			0

		get numberMax
			store.mode == 'hue' ? 360 : 1

		get numberStep
			store.mode == 'hue' ? 1 : 0.01

		# What is in the field as a number, or nothing when it is not one. Out-of-range counts as
		# not one: 400 is not a hue, and saying so is more use than quietly making it 360.
		get numberValue
			return null unless store.isNumberMode
			const text = store.value.trim!
			return null if text == ''
			const n = Number(text)
			return null unless Number.isFinite(n)
			n >= store.numberMin and n <= store.numberMax ? n : null
		# type: () => number | null

		get isNumber
			store.numberValue != null

		get variableName
			store.variables ? (variableNameIn(store.value) or '') : ''

		get isVariable
			store.variableName != ''

		# The steps a variable goes through, for showing: ['--a', '--b'].
		get chainSteps # type: string[]
			store.chain ? store.chain.split('|') : []

		# Worth showing only when it is more than the variable the reader already typed.
		get showsChain
			store.isVariable and store.chainSteps.length > 1

		# The color the field is holding, or nothing when what is in it is not a color. This is
		# the one place the text is read, and everything else goes through it. A variable is read
		# through what it resolved to, so a reference behaves like the color it stands for.
		get picked
			# A hue is shown at full strength, which is what a hue slider shows. An opacity has no
			# color of its own, so it is shown over the placeholder color when there is one and
			# over black when there is not — the chequerboard behind the swatch does the rest.
			if store.isNumberMode
				const n = store.numberValue
				return null if n == null
				return { hue: n, x: 1, y: 1, alpha: 1 } if store.mode == 'hue'
				const over = parseColor(store.placeholderColor, store.colorSpace) or { hue: 0, x: 0, y: 0, alpha: 1 }
				return { ...over, alpha: n }
			parseColor(store.isVariable ? store.resolved : store.value, store.colorSpace)
		# type: () => import('../../lib/color').PickedColor | null

		get isColor
			!!store.picked

		# An empty field is not a wrong field — it is a field nobody has filled in yet, which is
		# what `required` is for.
		get isEmpty
			store.value.trim! == ''

		# Wrong because the page says so, or wrong because it is not a color.
		get isInvalid
			return store.validation == 'invalid' or (!store.isEmpty and !store.isNumber) if store.isNumberMode
			store.validation == 'invalid' or (!store.isEmpty and !store.isColor)

		get isValid
			store.validation == 'valid' and !store.isInvalid

		# What the swatch shows: the color, written the one way, or nothing to show at all. For a
		# variable this is what it came out as, which is the whole reason to show a swatch beside
		# a name that says nothing about its color.
		get swatchColor
			# In a number mode the value is a number, which is no use to a swatch: what it shows is
			# the color that number stands for — the hue at full strength, or the opacity over
			# whatever is behind it.
			if store.isNumberMode
				const picked = store.picked
				return picked ? formatColor(picked, store.colorSpace, 'hex') : store.placeholderShown
			store.normalised or store.placeholderShown

		# What the placeholder color comes out as, if it is a color at all.
		get placeholderShown
			const picked = parseColor(store.placeholderColor, store.colorSpace)
			picked ? formatColor(picked, store.colorSpace, store.format) : ''

		# The value as it will be written back: in `format`, in `colorSpace`, with its
		# transparency only if this field deals in transparency.
		get normalised
			# A number is written as a number. A hue has no use for a fraction of a degree, and an
			# opacity past two places is noise nobody can see.
			if store.isNumberMode
				const n = store.numberValue
				return '' if n == null
				return String(store.mode == 'hue' ? Math.round(n) : Math.round(n * 100) / 100)
			const picked = store.picked
			return '' unless picked
			const kept = store.alpha ? picked : { ...picked, alpha: 1 }
			formatColor(kept, store.colorSpace, store.format)

		get shownHelp
			store.isInvalid and store.errorText ? store.errorText : store.helpText

		# The picker is no use on a field nobody may change.
		get pickable
			!store.disabled and !store.readOnly

		# A way back to nothing. Some of these fields treat an empty value as a state of its
		# own — a page that has not chosen a color yet — and without this the only way back to it
		# is selecting the text and deleting it. It appears only when there is something to clear,
		# so the field is not carrying a dead control around.
		get showsClear
			# Not in the number modes: those stand for a prop that always has a value, and an empty
			# one is not a state they have.
			store.clearable and !store.isEmpty and store.pickable and !store.isNumberMode

		get paletteColors # type: string[]
			return [] unless store.palette and store.palette.length
			store.palette.split(/[\n,]/).map(do $1.trim!).filter(do $1.length > 0)

		get showsPalette
			store.paletteColors.length > 0

		# The color in every shape a page might want it, the way the ColorArea and the
		# ColorSlider report theirs — plus whether what is in the field reads as a color at all,
		# which only a field can be wrong about.
		get detail
			const picked = store.picked
			const base = picked ? colorDetail(picked, store.colorSpace, store.format) : {}
			{ ...base, value: store.value, color: store.normalised, isColor: store.isColor, number: store.numberValue }
	}
).actions(do(store)
	{
		...storeActions(store)

		# Back to nothing, which is a value like any other here and not a failure to have one.
		clear: do
			store.value = ''
		# type: () => unknown

		# What the reader is typing, left exactly as typed. Nothing is rewritten here: the cursor
		# is in the middle of it.
		typed: do(text)
			store.value = text == null ? '' : String(text)
		# type: (text: string) => unknown

		# The reader has finished with the field, so what they left behind is written the one way
		# — `rebeccapurple` becomes `#663399`. Text that is not a color is left alone, so they
		# can see what they wrote and put it right.
		settle: do
			# A number is tidied rather than normalised: rounded to what the mode can use, and left
			# alone when it is not a number at all, so the reader can see what they typed.
			if store.isNumberMode
				const tidy = store.normalised
				store.value = tidy if tidy
				return
			# A reference is left exactly as written. Rewriting it to the color it happens to
			# come out as today would quietly turn a field that follows the theme into one that
			# does not, which is the opposite of what writing it meant.
			return if store.isVariable
			const normalised = store.normalised
			store.value = normalised if normalised
		# type: () => unknown

		# A variable came from the list. It is written the long way, `var(--a)`, because that is
		# what a stylesheet or a style attribute will take without further thought.
		picksVariable: do(name)
			return unless name
			store.value = "var({name})"
		# type: (name: string) => unknown

		# A color came from the picker, which is already in the right shape.
		picks: do(color)
			const picked = parseColor(color or '', store.colorSpace)
			return unless picked
			# In a number mode only one part of what was picked is this field's business.
			if store.isNumberMode
				const n = store.mode == 'hue' ? picked.hue : picked.alpha
				store.value = String(store.mode == 'hue' ? Math.round(n) : Math.round(n * 100) / 100)
				return
			const kept = store.alpha ? picked : { ...picked, alpha: 1 }
			store.value = formatColor(kept, store.colorSpace, store.format)
		# type: (color: string) => unknown

		setOpen: do(open)
			store.open = store.pickable ? !!open : no
		# type: (open: boolean) => unknown
	}
)

# A ColorFieldStore from loose values (invalid ones are dropped instead of throwing).
export const createColorFieldStore = storeFactory(ColorFieldStore)
