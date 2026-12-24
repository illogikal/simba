import { types } from 'mobx-state-tree'
import { storeActions, storeFactory } from '../../lib/store-tag'
import { VALIDATION_STATES } from '../../lib/field'

export const SPACING_FIELD_SIZES = ['S', 'M', 'L', 'XL']

# Spectrum's own spacing scale, which is what a page should be reaching for before it reaches for
# a number. The names rather than the values: the whole point of the field is that what is chosen
# is kept as written, so a theme that redefines `--spectrum-spacing-200` moves everything using it.
export const SPACING_SCALE = [
	'--spectrum-spacing-50'
	'--spectrum-spacing-75'
	'--spectrum-spacing-100'
	'--spectrum-spacing-200'
	'--spectrum-spacing-300'
	'--spectrum-spacing-400'
	'--spectrum-spacing-500'
	'--spectrum-spacing-600'
	'--spectrum-spacing-700'
	'--spectrum-spacing-800'
	'--spectrum-spacing-900'
	'--spectrum-spacing-1000'
]

# Every unit CSS has for a length, longest first so `rem` is not read as `em` and `svmin` not as
# `sv`. Percentages are a unit here too: a spacing hook takes one as readily as a pixel.
const LENGTH_UNITS = [
	'svmin', 'svmax', 'lvmin', 'lvmax', 'dvmin', 'dvmax', 'vmin', 'vmax'
	'svw', 'svh', 'svi', 'svb', 'lvw', 'lvh', 'lvi', 'lvb', 'dvw', 'dvh', 'dvi', 'dvb'
	'rlh', 'rem', 'rex', 'rch', 'ric', 'rcap'
	'cap', 'cqw', 'cqh', 'cqi', 'cqb', 'cqmin', 'cqmax'
	'px', 'em', 'ex', 'ch', 'ic', 'lh', 'vw', 'vh', 'vi', 'vb', 'cm', 'mm', 'in', 'pt', 'pc', 'q'
	'%'
]

# The words a length hook can hold that are not lengths. `auto` and the sizing keywords are
# answers to "how much space"; the last five are what CSS lets any property be given.
const LENGTH_WORDS = [
	'auto', 'none', 'normal', 'fit-content', 'min-content', 'max-content', 'available', 'stretch'
	'inherit', 'initial', 'unset', 'revert', 'revert-layer'
]

# Functions whose result can stand where a length can. What is inside them is not checked beyond
# its brackets balancing: `calc()` is a small language of its own, and a field that tried to parse
# it would reject arithmetic that works long before it rejected anything that does not.
const LENGTH_FUNCTIONS = [
	'var', 'calc', 'min', 'max', 'clamp', 'env', 'round', 'mod', 'rem', 'abs', 'sign'
	'fit-content', 'minmax', 'anchor-size', 'attr'
]

const NUMBER = /^[+-]?(\d+\.?\d*|\.\d+)(e[+-]?\d+)?$/i

# Splits on the spaces between values, leaving the ones inside brackets alone: `8px 12px` is two
# values and `calc(1px + 2px)` is one.
export def splitValues text
	const parts = []
	let depth = 0
	let current = ''
	for char in String(text or '')
		if char == '('
			depth += 1
		elif char == ')'
			depth -= 1
		if depth == 0 and /\s/.test(char)
			parts.push(current) if current
			current = ''
		else
			current += char
	parts.push(current) if current
	parts

# Whether brackets open and close in order and in pairs. An unbalanced one is the single most
# common thing to type into a field like this — `var(--spectrum-spacing-200` — and it is the one
# a regex alone will wave through.
export def bracketsBalance text
	let depth = 0
	for char in String(text or '')
		if char == '('
			depth += 1
		elif char == ')'
			depth -= 1
			return no if depth < 0
	depth == 0

# One value, as CSS would take it where a length belongs.
export def isLengthValue text
	const raw = String(text or '').trim!
	return no unless raw
	const lower = raw.toLowerCase!
	return yes if LENGTH_WORDS.indexOf(lower) >= 0
	# A bare number is a length only when it is zero. Everywhere else CSS wants the unit, and a
	# field that accepted `12` would be promising something the browser then drops.
	if NUMBER.test(raw)
		return parseFloat(raw) == 0
	# A function: the name has to be one that can stand here, and its brackets have to balance.
	const call = raw.match(/^([a-zA-Z-]+)\(/)
	if call
		return no unless bracketsBalance(raw) and raw[raw.length - 1] == ')'
		return LENGTH_FUNCTIONS.indexOf(call[1].toLowerCase!) >= 0
	# A custom property on its own, which is what the list writes when `variables` is off.
	return yes if /^--[A-Za-z0-9_-]+$/.test(raw)
	for unit in LENGTH_UNITS
		if lower.slice(-unit.length) == unit
			const number = raw.slice(0, raw.length - unit.length)
			return NUMBER.test(number)
	no

# Everything in the field, which may be more than one value: a hook feeding `padding` or `inset`
# takes two or four, and rejecting those would make the field wrong for a third of what the Mods
# panel points it at.
export def isSpacingValue text
	const raw = String(text or '').trim!
	return no unless raw
	return no unless bracketsBalance(raw)
	const parts = splitValues(raw)
	return no unless parts.length
	for part in parts
		return no unless isLengthValue(part)
	yes

# A length that can hold a variable. `<SpacingField label='Gap' value='var(--spectrum-spacing-200)'>`
export const SpacingFieldStore = types.model('SpacingFieldStore', {
	# What the field holds, exactly as it was typed or picked: `12px`, `0`, `1.5rem`, `auto`,
	# `var(--spectrum-spacing-200)`. Never rewritten into what it comes out as — a page that asked
	# for a token wants the token, not the eight pixels it happens to mean today.
	value: types.optional(types.string, '')
	label: types.optional(types.string, '')
	placeholder: types.optional(types.string, '')
	size: types.optional(types.enumeration('SpacingFieldSize', SPACING_FIELD_SIZES), 'M')
	quiet: types.optional(types.boolean, no)
	sideLabel: types.optional(types.boolean, no)
	fullWidth: types.optional(types.boolean, no)
	disabled: types.optional(types.boolean, no)
	readOnly: types.optional(types.boolean, no)
	required: types.optional(types.boolean, no)
	validation: types.optional(types.enumeration('SpacingFieldValidation', VALIDATION_STATES), 'neutral')
	helpText: types.optional(types.string, '')
	errorText: types.optional(types.string, '')
	name: types.optional(types.string, '')
	# The tokens the picker offers, one per line or comma separated. Empty means Spectrum's own
	# spacing scale; a design system with its own names passes them here.
	scale: types.optional(types.string, '')
	# Also offer the variables the page itself declares, filtered to the ones that come out as a
	# length. A themed page keeps its real spacing in those, not in the scale above.
	variables: types.optional(types.boolean, no)
	# What the variable in the field comes out as here, and the names it goes through to get
	# there, joined by `|`. Both are written by the tag, which is the only part that has an
	# element to resolve against.
	resolved: types.optional(types.string, '')
	chain: types.optional(types.string, '')
	open: types.optional(types.boolean, no)
}).views(do(store)
	{
		get sizeClass
			"spectrum-SpacingField--size{store.size}"

		# The scale as a list. A page gives it with commas or newlines, because both are what
		# someone pasting a list of token names ends up with.
		get scaleNames
			const given = store.scale.split(/[\n,]/).map(do $1.trim!).filter(do $1)
			given.length ? given : SPACING_SCALE

		# A name on its own, for a field holding `--spectrum-spacing-200` or `var(--…)` and
		# nothing else. Anything with arithmetic in it is a value, not a reference.
		get variableName
			const match = store.value.trim!.match(/^var\(\s*(--[A-Za-z0-9-]+)\s*(?:,[^)]*)?\)$|^(--[A-Za-z0-9-]+)$/)
			match ? (match[1] or match[2]) : ''

		get isVariable
			!!store.variableName

		# What to show under the field: where a variable ends up, and the names it passed through
		# on the way. A single step is the name itself and tells a reader nothing.
		get chainNames
			store.chain ? store.chain.split('|') : []

		get showsChain
			store.chainNames.length > 1

		# Only a field that can be written in offers the picker.
		get pickable
			!store.disabled and !store.readOnly

		get showsClear
			!!store.value and store.pickable

		# The smaller controls a small field carries, matching the text field's own sizes.
		get endSize
			store.size == 'S' ? 'S' : store.size == 'XL' ? 'L' : 'M'

		get isEmpty
			store.value.trim! == ''

		# Whether what is in the field is something CSS could use. The field keeps what was typed
		# rather than rewriting it, which only helps if it says when what was typed cannot work.
		get isValue
			isSpacingValue(store.value)

		# A value that is not a length is invalid whatever the page says, as on the color field.
		# An empty field is not invalid: nothing has been typed yet.
		get isInvalid
			store.validation == 'invalid' or (!store.isEmpty and !store.isValue)

		get isValid
			store.validation == 'valid' and !store.isInvalid
	}
).actions(do(store)
	{
		...storeActions(store)

		setValue: do(next)
			store.value = next

		clear: do
			store.value = ''
			store.resolved = ''
			store.chain = ''
	}
)

# A SpacingFieldStore from loose values (invalid ones are dropped instead of throwing).
export const createSpacingFieldStore = storeFactory(SpacingFieldStore)
