import { types } from 'mobx-state-tree'
import { storeActions, storeFactory } from '../../lib/store-tag'

export const TABLE_SIZES = ['S', 'M', 'L', 'XL']
export const TABLE_DENSITY = ['compact', 'regular', 'spacious']
export const TABLE_SELECTION = ['none', 'single', 'multiple']
export const TABLE_SORT = ['asc', 'desc']

# The columns, written as 'key=Name' one after another, the same shape the other list
# components take. A column with no key of its own is keyed by its name.
const parseColumns = do(text)
	return [] unless text and text.length > 0
	text.split(/[\n,]/).map(do(part)
		const bit = part.trim!
		return null if bit.length == 0
		const at = bit.indexOf('=')
		at > -1 ? { key: bit.slice(0, at).trim!, name: bit.slice(at + 1).trim! } : { key: bit, name: bit }
	).filter(do $1)

# The rows: one per line, cells separated by '|'. A line beginning with '>' is the detail of
# the row above it, which is what an expandable table opens.
#
#   readme.md | 2 KB | Markdown
#   > Written at the top of the repository.
const parseRows = do(text)
	return [] unless text and text.length > 0
	const out = []
	for line in text.split(/\n/)
		const bit = line.trim!
		continue if bit.length == 0
		if bit[0] == '>'
			out[out.length - 1].detail = bit.slice(1).trim! if out.length > 0
			continue
		const cells = bit.split('|').map(do $1.trim!)
		out.push({ key: cells[0] or String(out.length), cells: cells, detail: '' })
	out

# The order a column sorts in when the page gives it no function of its own: as people read,
# with the numbers in the text compared as numbers, so "2 KB" comes before "14 KB" and "File 9"
# before "File 10", and case and accents only break ties.
const natural = new Intl.Collator(undefined, { numeric: yes, sensitivity: 'base' })
export const naturalSort = do(a\string, b\string) natural.compare(a or '', b or '')

# A list written as one string: one per line, or separated by commas.
const asList = do(text)
	return [] unless text and text.length > 0
	text.split(/[\n,]/).map(do $1.trim!).filter(do $1.length > 0)

# Everything a Table shows: its columns, its rows, and what the reader may do with them — sort
# a column, tick a row, open a row for more. Add a field per attribute; `<Table quiet>` sets it.
#
# The rows can come from here, as `columns` and `rows`, or the page can write `<TableRow>` and
# `<TableCell>` children itself. Given children, this store lays out the head and leaves the
# body to them: a page whose cells hold buttons, links or badges cannot flatten them into text.
export const TableStore = types.model('TableStore', {
	# the columns, written as 'key=Name' one after another
	columns: types.optional(types.string, '')
	# the rows, one per line, cells separated by '|'; a line beginning with '>' is a detail
	rows: types.optional(types.string, '')
	# What the table is of, read out with it. A table with no name of its own is just a grid.
	label: types.optional(types.string, '')
	size: types.optional(types.enumeration('TableSize', TABLE_SIZES), 'M')
	# How tall the rows are. Compact fits more on a screen; spacious is easier to read across.
	density: types.optional(types.enumeration('TableDensity', TABLE_DENSITY), 'regular')
	# No outline around the whole table, for one that sits inside a panel of its own.
	quiet: types.optional(types.boolean, no)
	# Picked rows in the accent color rather than grey.
	emphasized: types.optional(types.boolean, no)
	# Every other row shaded, so a wide row is easy to follow across the table.
	striped: types.optional(types.boolean, no)
	# A table of data to read rather than a grid to work in: `role='table'` with cells and row
	# headers, the way a <table> reads, rather than `grid`, which tells a screen reader to expect
	# arrow keys, ticking and editing. Sorting still works; ticking rows doesn't belong in one.
	plain: types.optional(types.boolean, no)
	# Which columns can be sorted: `yes` for every one, or the keys of some, as a list
	# ('name, size'); the others' heads are plain, and a press on them does nothing. A press on a
	# sortable column's head sorts by it, a second press turns it round. The table puts its own
	# rows in that order, by `sorts` where the page gave a column a function, and as people read
	# otherwise (`naturalSort`).
	sortable: types.optional(types.union(types.boolean, types.string), '')
	# Whether the table reorders its own rows when sorted. Off for a page that sorts them itself —
	# on a server, say, a page at a time — and only wants to hear which column and which way.
	sortRows: types.optional(types.boolean, yes)
	# which column is sorted, by its key
	sortColumn: types.optional(types.string, '')
	sortDirection: types.optional(types.enumeration('TableSort', TABLE_SORT), 'asc')
	# Whether rows can be ticked, and how many at once.
	selection: types.optional(types.enumeration('TableSelection', TABLE_SELECTION), 'none')
	# which rows are ticked, by their keys
	selected: types.optional(types.string, '')
	# Rows that open for more underneath them, where a row has a detail.
	expandable: types.optional(types.boolean, no)
	# which rows are open, by their keys
	expanded: types.optional(types.string, '')
	# The head stays put as the body scrolls under it. It needs a height to scroll inside, which
	# `maxHeight` gives it.
	stickyHeader: types.optional(types.boolean, no)
	# how tall the table may grow before it scrolls, in pixels; 0 is as tall as it likes
	maxHeight: types.optional(types.number, 0)
}).views(do(store)
	{
		get sizeClass
			store.size == 'M' ? '' : "spectrum-Table--size{store.size}"

		get densityClass
			switch store.density
				when 'compact' then 'spectrum-Table--compact'
				when 'spacious' then 'spectrum-Table--spacious'
				else ''

		get columnItems # type: { key: string, name: string }[]
			parseColumns(store.columns)

		# Every column sorts: `yes`, or the word 'true' as an address or an attribute gives it.
		get sortsAll # type: boolean
			store.sortable == yes or store.sortable == 'true'

		# The keys `sortable` names, or null when it is every column or none.
		get sortableKeys # type: string[] | null
			return null if store.sortsAll or typeof store.sortable != 'string'
			asList(store.sortable)

		# Whether any column sorts, which makes the head a row of buttons.
		get anySortable # type: boolean
			const keys = store.sortableKeys
			keys ? keys.length > 0 : store.sortsAll

		# Whether this column's head sorts the table.
		canSort: do(key)
			return no unless key and store.anySortable
			const keys = store.sortableKeys
			keys ? keys.includes(key) : yes
		# type: (key: string) => boolean

		get rowItems # type: { key: string, cells: string[], detail: string }[]
			parseRows(store.rows)

		# The rows in the order they are shown: sorted by the sorted column when the table sorts
		# its own, and as written otherwise. Worked out from the rows as written each time, so
		# turning the sort off puts them back. `sorts` maps a column's key to a function of two
		# of its cells, then their rows, that returns a number as `Array.sort` wants; a descending
		# sort turns its answer round. Rows the sort can't tell apart keep their written order.
		sortedRows: do(sorts = null) # type: (sorts?: Record<string, Function> | null) => { key: string, cells: string[], detail: string }[]
			const rows = store.rowItems
			return rows unless store.sortRows and store.canSort(store.sortColumn)
			const at = store.columnItems.findIndex(do $1.key == store.sortColumn)
			return rows if at < 0
			const own = sorts and sorts[store.sortColumn]
			const compare = typeof own == 'function' ? own : naturalSort
			const way = store.sortDirection == 'desc' ? -1 : 1
			const placed = rows.map(do(row, index) { row: row, index: index })
			placed.sort(do(a, b) ((compare(a.row.cells[at] or '', b.row.cells[at] or '', a.row, b.row) or 0) * way) or a.index - b.index)
			placed.map(do $1.row)

		get selectedItems # type: string[]
			asList(store.selected)

		get expandedItems # type: string[]
			asList(store.expanded)

		get picks
			store.selection != 'none' and !store.plain

		get count
			store.rowItems.length

		# The head's extra columns: one for the tick boxes, one for the arrows that open a row.
		# They are columns of their own, so every cell under them lines up.
		get extraColumns
			(store.picks ? 1 : 0) + (store.expandable ? 1 : 0)

		# How wide a detail row has to be to sit under the whole table.
		get detailSpan
			store.columnItems.length + store.extraColumns

		# One entry per empty cell beside an open detail, which keeps the row's lines and shading.
		get detailFills # type: number[]
			Array.from({ length: Math.max(0, store.detailSpan - 1) }, do(_, i) i + 1)

		# Whether every row is ticked, which is what the head's own box shows. A table with no
		# rows is not "all ticked".
		get allSelected
			store.count > 0 and store.selectedItems.length >= store.count

		# Some but not all, which is what a tick box draws as a dash.
		get someSelected
			store.selectedItems.length > 0 and !store.allSelected

		# How the table scrolls: a sticky head needs a box to scroll inside, and a height to
		# scroll within. Without a height there is nothing to scroll and nothing sticks.
		get scrolls
			store.stickyHeader or store.maxHeight > 0

		get scrollStyle
			store.maxHeight > 0 ? "max-block-size: {store.maxHeight}px" : ''

		isSelected: do(key)
			store.selectedItems.indexOf(key) > -1
		# type: (key: string) => boolean

		isExpanded: do(key)
			store.expandedItems.indexOf(key) > -1
		# type: (key: string) => boolean

		# What a column's head says about the sort: 'asc', 'desc', or nothing at all.
		sortOf: do(key)
			return '' unless store.canSort(key) and store.sortColumn == key
			store.sortDirection
		# type: (key: string) => string

		# What `aria-sort` should be for a column, which is what a screen reader reads out: nothing
		# for a column that doesn't sort.
		ariaSortOf: do(key)
			return null unless store.canSort(key)
			return 'none' unless store.sortColumn == key
			store.sortDirection == 'asc' ? 'ascending' : 'descending'
		# type: (key: string) => string | null
	}
).actions(do(store)
	{
		...storeActions(store)

		# Sorts by a column: the first press sorts up, a second press on the same column turns
		# it around. `sortedRows` is what puts the rows in that order.
		sortBy: do(key)
			return unless store.canSort(key)
			if store.sortColumn == key
				store.set('sortDirection', store.sortDirection == 'asc' ? 'desc' : 'asc')
			else
				store.set('sortColumn', key)
				store.set('sortDirection', 'asc')
		# type: (key: string) => unknown

		# Ticks a row, or unticks it where it was already ticked. Single replaces what
		# was ticked; multiple at a time add to it.
		select: do(key)
			return unless store.picks and key
			if store.selection == 'single'
				store.set('selected', store.isSelected(key) ? '' : key)
			else
				const next = store.selectedItems.slice!
				const at = next.indexOf(key)
				at > -1 ? next.splice(at, 1) : next.push(key)
				store.set('selected', next.join(','))
		# type: (key: string) => unknown

		# The head's own box: ticks every row, or unticks them all where they already were.
		selectAll: do
			return unless store.selection == 'multiple'
			store.set('selected', store.allSelected ? '' : store.rowItems.map(do $1.key).join(','))
		# type: () => unknown

		# Opens a row for its detail, or shuts it again.
		toggle: do(key)
			return unless store.expandable and key
			const next = store.expandedItems.slice!
			const at = next.indexOf(key)
			at > -1 ? next.splice(at, 1) : next.push(key)
			store.set('expanded', next.join(','))
		# type: (key: string) => unknown
	}
)

# A TableStore from loose values (invalid ones are dropped instead of throwing).
export const createTableStore = storeFactory(TableStore)
