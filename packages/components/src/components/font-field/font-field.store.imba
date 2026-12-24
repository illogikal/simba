import { types } from 'mobx-state-tree'
import { storeActions, storeFactory } from '../../lib/store-tag'
import { VALIDATION_STATES } from '../../lib/field'
import { bracketsBalance, isKeywordValue, isLengthValue, isVariableValue } from '../../lib/css-values'
import { strings } from '../../lib/strings'

export const FONT_FIELD_SIZES = ['S', 'M', 'L', 'XL']

# The five parts of a typeface this field can set, in the order they are drawn. `''` is not one
# of them: it means the field is the whole set rather than one part of it.
export const FONT_FACETS = ['family', 'weight', 'size', 'style', 'lineHeight']

# What `facet` holds when the field is the whole set, and what `openFacet` holds when no list is up.
export const FONT_FACET_ALL = 'all'
export const FONT_FACET_NONE = 'none'

# What `openFacet` holds while the list of the other properties is showing, rather than one
# property's values. Not a facet: nothing is being edited yet, a property is being chosen.
export const FONT_FACET_MORE = 'more'

# The rest of typography, behind the last button of the group. These are not part of the
# composite — a typeface is the five above, and these are things done *to* set type — but they
# are set in the same place, from the same lists, because a page setting a weight is as likely to
# want small caps or tabular figures.
export const FONT_EXTRA_FACETS = [
	'letterSpacing'
	'wordSpacing'
	'transform'
	'decoration'
	'align'
	'verticalAlign'
	'position'
	'caps'
	'numeric'
	'features'
]

# Spectrum's own type scales, one per facet. The names rather than the values, as everywhere
# else here: a theme that redefines `--spectrum-sans-font-family-stack` should move every page
# that asked for it, which only happens if the name is what was kept.
#
# These are the stacks and keywords Spectrum actually declares, not every font-ish token it has.
# The hundreds of `--spectrum-heading-serif-light-strong-font-weight` kind are a type *ramp*
# naming a role, not a value to pick from, so they are reached through `variables` instead.
export const FONT_FAMILY_SCALE = [
	'--spectrum-sans-font-family-stack'
	'--spectrum-serif-font-family-stack'
	'--spectrum-code-font-family-stack'
	'--spectrum-cjk-font-family-stack'
	'--spectrum-font-family-ar'
	'--spectrum-font-family-he'
]

export const FONT_WEIGHT_SCALE = [
	'--spectrum-light-font-weight'
	'--spectrum-regular-font-weight'
	'--spectrum-medium-font-weight'
	'--spectrum-bold-font-weight'
	'--spectrum-extra-bold-font-weight'
	'--spectrum-black-font-weight'
]

export const FONT_SIZE_SCALE = [
	'--spectrum-font-size-50'
	'--spectrum-font-size-75'
	'--spectrum-font-size-100'
	'--spectrum-font-size-200'
	'--spectrum-font-size-300'
	'--spectrum-font-size-400'
	'--spectrum-font-size-500'
	'--spectrum-font-size-600'
	'--spectrum-font-size-700'
	'--spectrum-font-size-800'
	'--spectrum-font-size-900'
	'--spectrum-font-size-1000'
	'--spectrum-font-size-1100'
	'--spectrum-font-size-1200'
	'--spectrum-font-size-1300'
]

export const FONT_STYLE_SCALE = [
	'--spectrum-default-font-style'
	'--spectrum-italic-font-style'
]

export const LINE_HEIGHT_SCALE = [
	'--spectrum-body-line-height'
	'--spectrum-heading-line-height'
	'--spectrum-detail-line-height'
	'--spectrum-code-line-height'
	'--spectrum-body-cjk-line-height'
	'--spectrum-heading-cjk-line-height'
	'--spectrum-detail-cjk-line-height'
	'--spectrum-code-cjk-line-height'
]

# Which of those scales belongs to which facet, and which facets hold a length. A length gets a
# bar drawn beside each row in the list, the way the SpacingField does it; a keyword gets none,
# because there is nothing to draw the length of.
export const FONT_FACET_SCALES = {
	family: FONT_FAMILY_SCALE
	weight: FONT_WEIGHT_SCALE
	size: FONT_SIZE_SCALE
	style: FONT_STYLE_SCALE
	lineHeight: LINE_HEIGHT_SCALE
}

# The plain CSS keywords each facet takes, offered beside the tokens. Spectrum's scales are not
# the whole of any of these properties: there is no oblique among its two font-style tokens, its
# weights start at 300, and the generic families a page can fall back on are not tokens at all.
#
# **These are not tokens and must not be made into them.** A `--spectrum-*` name that upstream
# does not ship is a fiction: `tokens.styles.imba` is generated from `@spectrum-css/tokens` and
# trimmed to what is in use, so an invented one is dropped by the next `bun run styles`, and a
# page reading it would silently fall through to its fallback. A keyword is written verbatim —
# `bold`, `oblique` — which is what CSS already understands and what the field keeps as typed.
export const FONT_FACET_KEYWORDS = {
	# The generic families, which are what a stack ends in, plus the `ui-*` ones that follow the
	# reader's own system. Not a font name among them: a name belongs in the field, not a list.
	family: [
		'sans-serif'
		'serif'
		'monospace'
		'cursive'
		'fantasy'
		'system-ui'
		'ui-sans-serif'
		'ui-serif'
		'ui-monospace'
		'ui-rounded'
		'math'
		'emoji'
	]
	# The two keywords, the two relative ones, and the nine numbers. 100 and 200 have no Spectrum
	# token, so without these the lighter half of a variable font is out of reach.
	weight: [
		'normal'
		'bold'
		'lighter'
		'bolder'
		'100'
		'200'
		'300'
		'400'
		'500'
		'600'
		'700'
		'800'
		'900'
	]
	# The absolute scale, then the two relative ones. A keyword size answers to the reader's own
	# font setting, which a pixel cannot.
	size: [
		'xx-small'
		'x-small'
		'small'
		'medium'
		'large'
		'x-large'
		'xx-large'
		'xxx-large'
		'smaller'
		'larger'
	]
	# `oblique` is the whole reason this list exists for style: Spectrum ships `normal` and
	# `italic` and stops. Oblique slants a face that has no italic cut of its own, and it takes
	# an angle — `oblique 14deg` — which is typed, since an angle is not a choice from a list.
	style: [
		'normal'
		'italic'
		'oblique'
	]
	# A bare number is the one worth having: it multiplies the font size, so it survives a change
	# of size in a way `24px` does not.
	lineHeight: [
		'normal'
		'1'
		'1.2'
		'1.4'
		'1.5'
		'1.6'
		'2'
	]
}

# The extra properties: what each sets, the words it takes, and the icon that stands for it.
# Every icon is a real Spectrum workflow icon, never drawn here.
export const FONT_EXTRA_PROPERTIES = {
	letterSpacing: 'letter-spacing'
	wordSpacing: 'word-spacing'
	transform: 'text-transform'
	decoration: 'text-decoration-line'
	align: 'text-align'
	verticalAlign: 'vertical-align'
	position: 'font-variant-position'
	caps: 'font-variant-caps'
	numeric: 'font-variant-numeric'
	features: 'font-feature-settings'
}

export const FONT_EXTRA_ICONS = {
	letterSpacing: 'TextSize'
	wordSpacing: 'TextParagraph'
	transform: 'TextCapsAll'
	decoration: 'TextUnderline'
	align: 'TextAlignLeft'
	verticalAlign: 'TextSubscript'
	position: 'TextSuperscript'
	caps: 'TextCapsSmall'
	numeric: 'TextNumbers'
	features: 'TextVariableFontSettings'
}

const EXTRA_LABELS = {
	letterSpacing: 'Letter spacing'
	wordSpacing: 'Word spacing'
	transform: 'Capitalisation'
	decoration: 'Decoration'
	align: 'Alignment'
	verticalAlign: 'Vertical align'
	position: 'Superscript'
	caps: 'Small caps'
	numeric: 'Figures'
	features: 'Font features'
}

# The two that take a length rather than a word have Spectrum tokens of their own; the rest have
# none, so their lists are keywords alone.
export const FONT_EXTRA_SCALES = {
	letterSpacing: [
		'--spectrum-cjk-letter-spacing'
		'--spectrum-detail-letter-spacing'
	]
}

export const FONT_EXTRA_KEYWORDS = {
	letterSpacing: ['normal', '-0.02em', '0.02em', '0.04em', '0.08em']
	wordSpacing: ['normal', '0.1em', '0.2em']
	transform: ['none', 'uppercase', 'lowercase', 'capitalize', 'full-width']
	decoration: ['none', 'underline', 'overline', 'line-through']
	align: ['start', 'end', 'left', 'right', 'center', 'justify', 'match-parent']
	verticalAlign: ['baseline', 'sub', 'super', 'top', 'middle', 'bottom', 'text-top', 'text-bottom']
	# `super` here asks the font for its own superscript glyphs, which is not the same as moving
	# the baseline: a font without `sups` glyphs is left exactly as it was, so a page that needs
	# the shift whatever the font is reaching for `vertical-align` above instead.
	position: ['normal', 'sub', 'super']
	caps: ['normal', 'small-caps', 'all-small-caps', 'petite-caps', 'all-petite-caps', 'unicase', 'titling-caps']
	numeric: ['normal', 'tabular-nums', 'proportional-nums', 'oldstyle-nums', 'lining-nums', 'slashed-zero', 'diagonal-fractions']
	features: ['normal', "'tnum' 1", "'onum' 1", "'ss01' 1", "'liga' 0", "'calt' 0"]
}

export const FONT_FACET_LENGTHS = ['size', 'letterSpacing', 'wordSpacing']

# The CSS property each facet sets, used for the sample line and for the label a page gets for
# free when it does not pass one.
export const FONT_FACET_PROPERTIES = {
	family: 'font-family'
	weight: 'font-weight'
	size: 'font-size'
	style: 'font-style'
	lineHeight: 'line-height'
}

const FACET_LABELS = {
	family: 'Family'
	weight: 'Weight'
	size: 'Size'
	style: 'Style'
	lineHeight: 'Line height'
}

# Whether what a facet holds is something CSS could use for *that* property. Fifteen properties
# fail in fifteen ways: a weight is a number or one of four words, a family is anything that is
# not plainly a measurement, a size is a length. One rule for all of them would either pass a
# colour in a weight or reject a font stack.
#
# A variable always passes, whatever the facet. What it resolves to is the page's business, and
# a field that rejected `var(--brand-weight)` would be refusing the point of a token.
export def isFacetValue facet, text
	const raw = String(text or '').trim!
	return no unless raw
	return no unless bracketsBalance(raw)
	return yes if isVariableValue(raw)
	const lower = raw.toLowerCase!
	return yes if GLOBAL_WORDS.indexOf(lower) >= 0
	if facet == 'weight'
		return yes if /^[1-9]00$/.test(raw)
		return ['normal', 'bold', 'lighter', 'bolder'].indexOf(lower) >= 0
	if facet == 'style'
		# `oblique` takes an angle after it, which is the one place a second word is a value
		# rather than a list: `oblique 14deg`.
		return yes if /^oblique(\s+-?[\d.]+(deg|grad|rad|turn))?$/.test(lower)
		return ['normal', 'italic'].indexOf(lower) >= 0
	if facet == 'lineHeight'
		# A bare number is the right answer here, unlike everywhere else: it multiplies the font
		# size, so it survives a change of size in a way a length does not.
		return yes if /^[\d.]+$/.test(raw)
		return isLengthValue(raw)
	if facet == 'family'
		# A stack is a list of names, so the only thing to rule out is something that is plainly
		# not a name: a measurement, a colour, a function that cannot name a font.
		return no if /^-?[\d.]+(px|rem|em|%|s|ms|deg)?$/.test(raw)
		return no if /^#[0-9a-f]{3,8}$/i.test(raw)
		const call = raw.match(/^([a-zA-Z-]+)\(/)
		return no if call and ['rgb', 'rgba', 'hsl', 'hsla', 'oklch', 'lab', 'url', 'calc'].indexOf(call[1].toLowerCase!) >= 0
		return yes
	if facet == 'features'
		# `font-feature-settings` is tags and numbers in quotes; anything else is for the browser
		# to drop, and a field that tried to police it would be guessing at the tag list.
		return yes
	return isLengthValue(raw) if FONT_FACET_LENGTHS.indexOf(facet) >= 0
	const words = FONT_FACET_KEYWORDS[facet] or FONT_EXTRA_KEYWORDS[facet]
	return isKeywordValue(raw, words) if words
	yes

const GLOBAL_WORDS = ['inherit', 'initial', 'unset', 'revert', 'revert-layer']

# A typeface, set either whole or one part at a time.
#
#   <FontField label='Heading' family='var(--spectrum-serif-font-family-stack)'>
#   <FontField facet='weight' weight='var(--spectrum-bold-font-weight)'>
export const FontFieldStore = types.model('FontFieldStore', {
	# The five parts, each exactly as it was typed or picked. Never rewritten into what it comes
	# out as: a page that asked for a token wants the token.
	family: types.optional(types.string, '')
	weight: types.optional(types.string, '')
	fontSize: types.optional(types.string, '')
	fontStyle: types.optional(types.string, '')
	lineHeight: types.optional(types.string, '')
	# The rest of typography, set behind the last button of the group. Each is kept verbatim, as
	# the five above are.
	letterSpacing: types.optional(types.string, '')
	wordSpacing: types.optional(types.string, '')
	textTransform: types.optional(types.string, '')
	textDecoration: types.optional(types.string, '')
	textAlign: types.optional(types.string, '')
	verticalAlign: types.optional(types.string, '')
	variantPosition: types.optional(types.string, '')
	variantCaps: types.optional(types.string, '')
	variantNumeric: types.optional(types.string, '')
	fontFeatures: types.optional(types.string, '')
	# Which single part this field is. `all` is the whole set, which is what the component is
	# for; one name narrows it to that part alone, for a row that has only one to give.
	facet: types.optional(types.enumeration('FontFieldFacet', [FONT_FACET_ALL, ...FONT_FACETS, ...FONT_EXTRA_FACETS]), FONT_FACET_ALL)
	label: types.optional(types.string, '')
	size: types.optional(types.enumeration('FontFieldSize', FONT_FIELD_SIZES), 'M')
	quiet: types.optional(types.boolean, no)
	sideLabel: types.optional(types.boolean, no)
	fullWidth: types.optional(types.boolean, no)
	disabled: types.optional(types.boolean, no)
	readOnly: types.optional(types.boolean, no)
	required: types.optional(types.boolean, no)
	validation: types.optional(types.enumeration('FontFieldValidation', VALIDATION_STATES), 'neutral')
	helpText: types.optional(types.string, '')
	errorText: types.optional(types.string, '')
	name: types.optional(types.string, '')
	# Words drawn in whatever the field currently holds. A list of font names says far less than
	# one line set in them.
	sample: types.optional(types.string, 'Handgloves 0123')
	showSample: types.optional(types.boolean, yes)
	# Also offer the variables the page itself declares. This is how the type ramp is reached —
	# `--spectrum-heading-sans-serif-strong-font-weight` and the hundreds like it.
	variables: types.optional(types.boolean, no)
	# Offer the plain CSS keywords each part takes — `bold`, `oblique`, `sans-serif` — beside the
	# tokens. On by default: Spectrum's scales do not cover any of these properties, so a list
	# without them is a list that cannot say `oblique`.
	keywords: types.optional(types.boolean, yes)
	# Whether the field offers to empty itself. On, as on the DropZone: a field that holds
	# something the reader typed should let them take it back out. Off for a field that must
	# always hold something, where a cross would offer a state the page cannot accept.
	clearable: types.optional(types.boolean, yes)

	# Draw the last button of the group, which opens the rest of typography. Off for a field
	# narrowed to one part, where there is no group to put it in.
	extras: types.optional(types.boolean, yes)
	# What each part comes out as here, as `facet=value` pairs joined by `;`. Written by the tag,
	# which is the only part with an element to resolve against.
	resolved: types.optional(types.string, '')
	# Which part's list is showing, `none` when none is. One list is open at a time: five popovers stacked on
	# five rows is five ways to lose track of which one is being edited.
	# What has been typed into the open list's box, which narrows the rows under it. Its own
	# field rather than the part's value: once a row is picked the value is `var(--…)`, and
	# filtering by that would leave the list showing the one row that was just chosen.
	query: types.optional(types.string, '')
	openFacet: types.optional(types.enumeration('FontFieldOpenFacet', [FONT_FACET_NONE, FONT_FACET_MORE, ...FONT_FACETS, ...FONT_EXTRA_FACETS]), FONT_FACET_NONE)
}).views(do(store)
	{
		get sizeClass
			"spectrum-FontField--size{store.size}"

		# The parts this field draws: one when it was given a facet, all five when it was not.
		get facetList
			store.isComposite ? FONT_FACETS : [store.facet]

		get isComposite
			store.facet == FONT_FACET_ALL

		# A single row has its own label, so the field's label is the row's; the whole set has a
		# label of its own above the five.
		# The field's label is a heading above the frame whenever there is one — for a single part
		# as much as for all five. It used to be put on the button instead, which meant a field
		# narrowed to the weight read "Heading" where it should read "Weight": the label of the
		# field standing where the name of the part belongs.
		get showsGroupLabel
			!!store.label

		get open
			store.openFacet != FONT_FACET_NONE

		get pickable
			!store.disabled and !store.readOnly

		# Keeps the sample honest: it is drawn in what the field holds, and anything the field
		# does not hold is left to the page rather than filled in with a guess.
		get sampleStyle
			const parts = []
			parts.push("font-family: {store.family}") if store.family
			parts.push("font-weight: {store.weight}") if store.weight
			parts.push("font-size: {store.fontSize}") if store.fontSize
			parts.push("font-style: {store.fontStyle}") if store.fontStyle
			parts.push("line-height: {store.lineHeight}") if store.lineHeight
			for facet in FONT_EXTRA_FACETS
				const held = store.valueFor(facet)
				parts.push("{FONT_EXTRA_PROPERTIES[facet]}: {held}") if held
			parts.join('; ')

		get showsSample
			store.showSample and !!store.sampleStyle

		# The store field behind a facet. `size` and `style` are already taken on every field we
		# have — `size` is the control's own size, `style` is the element's inline style — so the
		# two are held as `fontSize` and `fontStyle` and reached through here.
		fieldOf: do(facet)
			return 'fontSize' if facet == 'size'
			return 'fontStyle' if facet == 'style'
			return 'textTransform' if facet == 'transform'
			return 'textDecoration' if facet == 'decoration'
			return 'textAlign' if facet == 'align'
			return 'variantPosition' if facet == 'position'
			return 'variantCaps' if facet == 'caps'
			return 'variantNumeric' if facet == 'numeric'
			return 'fontFeatures' if facet == 'features'
			facet

		valueFor: do(facet)
			store[store.fieldOf(facet)] or ''

		scaleOf: do(facet)
			FONT_FACET_SCALES[facet] or FONT_EXTRA_SCALES[facet] or []

		keywordsOf: do(facet)
			return [] unless store.keywords
			FONT_FACET_KEYWORDS[facet] or FONT_EXTRA_KEYWORDS[facet] or []

		# Whether what the field holds for a part is one of that part's keywords, so the row can
		# be marked without mistaking `bold` for a variable.
		keywordOf: do(facet)
			const held = store.valueFor(facet).trim!
			store.keywordsOf(facet).indexOf(held) >= 0 ? held : ''

		isLengthFacet: do(facet)
			FONT_FACET_LENGTHS.indexOf(facet) >= 0

		propertyOf: do(facet)
			FONT_FACET_PROPERTIES[facet] or FONT_EXTRA_PROPERTIES[facet] or ''

		# What a part is called. Always the part's own name: the field's label is drawn above the
		# frame rather than standing in for it here.
		labelOf: do(facet)
			FACET_LABELS[facet] or EXTRA_LABELS[facet] or facet

		iconOf: do(facet)
			FONT_EXTRA_ICONS[facet] or ''

		# Which of the extra properties the field currently holds something for, so the last
		# button can say how many are set without the popover having to be opened.
		get extraSet
			FONT_EXTRA_FACETS.filter(do(facet) !!store.valueFor(facet))

		get showsExtra
			store.isComposite and store.extras

		# True while the popover is showing the list of extra properties rather than one
		# property's values.
		get isChoosing
			store.openFacet == FONT_FACET_MORE

		# What is wrong with a part, in the words an app can replace. The part's own name goes in
		# front of it where it is drawn.
		problemOf: do(facet)
			return '' unless store.facetInvalid(facet)
			return strings.notAWeight if facet == 'weight'
			return strings.notAFamily if facet == 'family'
			return strings.notAFontStyle if facet == 'style'
			return strings.notALineHeight if facet == 'lineHeight'
			return strings.notALength if FONT_FACET_LENGTHS.indexOf(facet) >= 0
			strings.notAChoice

		# The line under the frame: the first part at fault, named, or whatever the page set.
		get problemLine
			const facet = store.invalidFacets[0]
			return '' unless facet
			"{store.labelOf(facet)}: {store.problemOf(facet)}"

		get showsHelp
			!store.isInvalid and !!store.helpText

		get showsError
			store.isInvalid and (!!store.problemLine or !!store.errorText)

		get errorLine
			store.problemLine or store.errorText

		# The rows left after what is in the box, which is how fifteen weights and multiple
		# hundred page variables become findable. Matching is on the name, loosely: a reader
		# typing "bold" means the word wherever it falls in the token.
		matches: do(name)
			const query = store.query.trim!.toLowerCase!
			return yes unless query
			String(name).toLowerCase!.indexOf(query) >= 0

		scaleMatching: do(facet)
			store.scaleOf(facet).filter(do(name) store.matches(name))

		keywordsMatching: do(facet)
			store.keywordsOf(facet).filter(do(word) store.matches(word))

		isExtraFacet: do(facet)
			FONT_EXTRA_FACETS.indexOf(facet) >= 0

		# A name on its own, for a part holding `--spectrum-font-size-200` or `var(--…)` and
		# nothing else. Anything with arithmetic in it is a value, not a reference.
		variableOf: do(facet)
			const match = store.valueFor(facet).trim!.match(/^var\(\s*(--[A-Za-z0-9-]+)\s*(?:,[^)]*)?\)$|^(--[A-Za-z0-9-]+)$/)
			match ? (match[1] or match[2]) : ''

		isVariableFacet: do(facet)
			!!store.variableOf(facet)

		# What a part comes out as, read back out of the pairs the tag wrote.
		resolvedOf: do(facet)
			for pair in store.resolved.split(';')
				const at = pair.indexOf('=')
				continue if at < 0
				return pair.slice(at + 1) if pair.slice(0, at) == facet
			''

		# The clear control only shows where there is something to clear, as on every other field.
		showsClear: do(facet)
			!!store.valueFor(facet) and store.pickable

		get endSize
			store.size == 'S' ? 'S' : 'M'

		# Which parts hold something that cannot work. Empty is not invalid: nothing has been
		# typed there yet.
		facetInvalid: do(facet)
			const held = store.valueFor(facet)
			!!held and !isFacetValue(facet, held)

		get invalidFacets
			const all = [...FONT_FACETS, ...FONT_EXTRA_FACETS]
			all.filter(do(facet) store.facetInvalid(facet))

		# A value that is not usable is invalid whatever the page says, as on the color and
		# spacing fields.
		get isInvalid
			store.validation == 'invalid' or store.invalidFacets.length > 0

		get isValid
			store.validation == 'valid' and !store.isInvalid

		# Whether the open facet has anything to clear, for the row at the top of its list.
		get showsClear
			store.clearable and !!store.valueFor(store.openFacet) and store.pickable
	}
).actions(do(store)
	const actions = storeActions(store)
	{
		...actions

		setFacet: do(facet, value)
			store[store.fieldOf(facet)] = value

		setQuery: do(text)
			store.query = text

		clearFacet: do(facet)
			store[store.fieldOf(facet)] = ''

		# One list at a time: opening a second shuts the first.
		openList: do(facet)
			store.openFacet = facet
			store.query = ''

		# Back to the list of extra properties, from one property's values.
		chooseAgain: do
			store.openFacet = FONT_FACET_MORE

		closeList: do
			store.openFacet = FONT_FACET_NONE
			store.query = ''

		# Written whole, because a part that no longer resolves has to lose its old answer rather
		# than keep it.
		setResolved: do(pairs)
			store.resolved = pairs
	}
)

export const createFontFieldStore = storeFactory(FontFieldStore)
