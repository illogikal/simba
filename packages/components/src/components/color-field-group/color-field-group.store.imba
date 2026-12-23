import { types } from 'mobx-state-tree'
import { storeActions, storeFactory } from '../../lib/store-tag'
import { COLOR_FORMATS, COLOR_SPACES } from '../../lib/color'

export const COLOR_FIELD_GROUP_SIZES = ['S', 'M', 'L', 'XL']

# Everything a ColorFieldGroup shows: a list of colors, one field to a row, that can be added
# to, taken from and put in another order.
#
# **The value is one string, not an array.** `colors` is the same comma-or-newline list that the
# SwatchGroup and the ColorField's palette already take, because these components are meant to
# be handed each other's values without anything in between. A page that wants the parts asks
# for `list`.
#
# **Order is content here.** A palette is read left to right and a swatch group is drawn in the
# order it is given, so moving a row is a change to the value like any other, and the group
# reports it the same way.
export const ColorFieldGroupStore = types.model('ColorFieldGroupStore', {
	# The colors, one per line or separated by commas. Anything the ColorField reads is a
	# color here too, CSS variables included when `variables` is on.
	colors: types.optional(types.string, '')
	# The words above the whole group, not above any one row.
	label: types.optional(types.string, '')
	# What the button at the end says. A group of brand colors and a group of chart series
	# want different words for the same action.
	addLabel: types.optional(types.string, 'Add a color')
	size: types.optional(types.enumeration('ColorFieldGroupSize', COLOR_FIELD_GROUP_SIZES), 'M')
	# A row with nothing but a swatch and the writing. The full row carries a label and help
	# text of its own, which is right for three colors and far too much for thirty.
	compact: types.optional(types.boolean, no)
	# Passed down to every row, so the whole group deals in one space and one format.
	colorSpace: types.optional(types.enumeration('ColorFieldGroupSpace', COLOR_SPACES), 'hsv')
	format: types.optional(types.enumeration('ColorFieldGroupFormat', COLOR_FORMATS), 'hex')
	alpha: types.optional(types.boolean, yes)
	spacePicker: types.optional(types.boolean, no)
	# Whether a row may hold a CSS variable rather than a color of its own.
	variables: types.optional(types.boolean, no)
	# How many rows there may be. 0 is no limit, which is the usual case.
	maxColors: types.optional(types.number, 0)
	disabled: types.optional(types.boolean, no)
	readOnly: types.optional(types.boolean, no)
	# What the page says underneath.
	helpText: types.optional(types.string, '')
	# Which row is being dragged, as its position, or -1 for none. It is held here rather
	# than in the tag because every row's drawing depends on it.
	dragging: types.optional(types.number, -1)
	# Where that row would land if it were let go now.
	dropAt: types.optional(types.number, -1)
}).views(do(store)
	{
		get sizeClass
			"spectrum-ColorFieldGroup--size{store.size}"

		# The colors as separate things. An empty value is no rows rather than one empty
		# row: a group nobody has filled in should look like nothing, not like a mistake.
		get list # type: string[]
			return [] unless store.colors and store.colors.length
			store.colors.split(/[\n,]/).map(do $1.trim!).filter(do $1.length > 0)

		get count
			store.list.length

		get hasMax
			store.maxColors > 0

		get atMax
			store.hasMax and store.count >= store.maxColors

		# Nothing may be added to a group nobody may change, and nothing beyond its limit.
		get addDisabled
			store.disabled or store.readOnly or store.atMax

		get editable
			!store.disabled and !store.readOnly

		# A row on the move is drawn where it would land rather than where it started, so the
		# list under the pointer is the list that would result from letting go.
		get shownList # type: string[]
			const list = store.list
			const from = store.dragging
			const to = store.dropAt
			return list unless from >= 0 and to >= 0 and from != to
			const moved = list.slice!
			const [taken] = moved.splice(from, 1)
			moved.splice(to, 0, taken)
			moved

		get detail
			{ colors: store.colors, list: store.list, count: store.count }
	}
).actions(do(store)
	{
		...storeActions(store)

		# One row changed. The list is written back whole, because the value is the list and
		# not the rows: there is nowhere else for a color to live.
		setAt: do(at, color)
			const list = store.list
			return unless at >= 0 and at < list.length
			list[at] = color or ''
			store.colors = list.filter(do $1.length > 0).join(', ')
		# type: (at: number, color: string) => unknown

		# A new row. It starts empty rather than on a guessed color: a group is a list of
		# decisions, and inventing one of them is not help.
		add: do(color = '')
			return if store.atMax
			const list = store.list
			list.push(color or '#000000')
			store.colors = list.join(', ')
		# type: (color?: string) => unknown

		removeAt: do(at)
			const list = store.list
			return unless at >= 0 and at < list.length
			list.splice(at, 1)
			store.colors = list.join(', ')
		# type: (at: number) => unknown

		# Moving a row is a change to the value, the same as typing in one.
		move: do(from, to)
			const list = store.list
			return unless from >= 0 and from < list.length
			const landing = Math.max(0, Math.min(to, list.length - 1))
			return if landing == from
			const [taken] = list.splice(from, 1)
			list.splice(landing, 0, taken)
			store.colors = list.join(', ')
		# type: (from: number, to: number) => unknown

		startDrag: do(at)
			store.dragging = at
			store.dropAt = at
		# type: (at: number) => unknown

		dragOver: do(at)
			store.dropAt = at
		# type: (at: number) => unknown

		# Letting go anywhere puts the row where it was last shown, and forgets the drag.
		endDrag: do
			const from = store.dragging
			const to = store.dropAt
			store.dragging = -1
			store.dropAt = -1
			return unless from >= 0 and to >= 0 and from != to
			const list = store.list
			const [taken] = list.splice(from, 1)
			list.splice(to, 0, taken)
			store.colors = list.join(', ')
		# type: () => unknown
	}
)

# A ColorFieldGroupStore from loose values (invalid ones are dropped instead of throwing).
export const createColorFieldGroupStore = storeFactory(ColorFieldGroupStore)
