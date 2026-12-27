# All of the Table's styles: Spectrum's table CSS, copied into Imba by `bun run styles`, and the
# tag's own rules in the file's "Local styles" section.
import './table.styles'
import '../../lib/press.styles'
import { TableStore } from './table.store'
import { connectStore } from '../../lib/store-tag'
import { tabStop } from '../../lib/tab-stop'
import { unwatchWidth, watchWidth } from '../../lib/layout'
import { Checkbox } from '../checkbox/checkbox'
import { uiIcon, uiIconBox } from '../../lib/ui-icons.generated'
import '../../lib/chevron.styles'

export * from './table.store'

# The arrow a sortable column's head carries, and the one that opens a row. Both are Spectrum's
# own chevron, by name from the UI icon set: nothing here is drawn by hand.
export tag TableArrow
	prop mark = 'sorted'

	# `display: contents` (table.styles.imba): the host is a tag element, which lays out as a
	# block by default and put the chevron on its own line above the column's words. Taken out of
	# the layout, the svg sits in the same line box as the text and can line up with it.
	<self.spectrum-Table-arrowHost>
		<svg.spectrum-UIIcon.spectrum-UIIcon-ChevronDown100
			viewBox=uiIconBox('ChevronDown100')
			.spectrum-Table-sortedIcon=(mark == 'sorted')
			.spectrum-Table-disclosureIcon=(mark == 'disclosure')
			.spectrum-Table-arrow
			focusable='false'
			aria-hidden='true'
		>
			for part in uiIcon('ChevronDown100')
				<path d=part.d transform=part.transform
					.spectrum-UIIcon--medium=(part.scale == 'medium')
					.spectrum-UIIcon--large=(part.scale == 'large')
				>

# One cell of a row a page wrote itself. Whatever is in it is drawn as it stands, so a cell can
# hold a button, a link, a badge — anything a text cell cannot.
#
#   <TableCell align='right'> "2 KB"
#   <TableCell divider> <Badge label='New'>
#
# `rowHeader` marks the cell that names its row (the first column, usually): read out with every
# other cell of that row.
export tag TableCell
	prop align = 'start'
	prop divider = no
	prop rowHeader = no

	# `gridcell` until the table says otherwise: a plain table makes its cells `cell`, and a row
	# header is `rowheader` in both (see `markCells` in Table).
	<self.spectrum-Table-cell
		.spectrum-Table-cell--alignCenter=(align == 'center')
		.spectrum-Table-cell--alignRight=(align == 'right' or align == 'end')
		.spectrum-Table-cell--divider=divider
		.spectrum-Table-rowHeader=rowHeader
		role=(rowHeader ? 'rowheader' : 'gridcell')
	> <slot>

# One row a page wrote itself, holding `<TableCell>` children.
#
#   <TableRow key='readme.md' selected>
#   	<TableCell> "readme.md"
#   	<TableCell align='right'> "2 KB"
export tag TableRow
	prop selected = no

	<self.spectrum-Table-row.spectrum-Table-row--written
		.is-selected=selected
		role='row'
		ariaSelected=(selected ? 'true' : null)
	> <slot>

# Spectrum table: columns of values, with a head that can be sorted, rows that can be ticked,
# and rows that open for more underneath them. Its own data lives in a TableStore
# (table.store.imba).
#
#   <Table columns='name=Name, size=Size' rows='readme.md | 2 KB\npackage.json | 1 KB'>
#   <Table store=files sortable selection='multiple' stickyHeader maxHeight=320>
#   <Table columns='name=Name, size=Size'>
#   	<TableRow key='readme.md'>
#   		<TableCell> "readme.md"
#   		<TableCell align='right'> "2 KB"
#
# The rows can come from the store, as `columns` and `rows`, or the page can write `<TableRow>`
# and `<TableCell>` children itself. Children win: a page whose cells hold buttons, links or
# badges cannot flatten them into text, and the table then draws the head and leaves the body
# to the page.
#
# Sorting puts the rows in order by the column pressed, as people read: numbers in the text
# compare as numbers, so "2 KB" comes before "14 KB". A column whose values mean more than
# their words gets a function of its own through `sorts`, keyed by the column:
#
#   <Table store=files sortable sorts={ size: do(a, b) bytes(a) - bytes(b) }>
#
# `sortable` takes the keys of the columns that sort, where only some do; the rest keep plain
# heads that a press leaves alone:
#
#   <Table columns='name=Name, size=Size, actions= ' sortable='name, size'>
#
# The function is given the two cells, then their two rows, and returns a number as
# `Array.sort` wants. A page that sorts its rows itself (on a server, say) sets `sortRows=no`
# and listens for `sort`. Rows the page writes as children are its own to order, as before.
export tag Table
	# column key → a function of two cells (then their rows) returning a number; see above
	prop sorts = null

	# **The cells' roles are the table's to say.** A cell a page writes is a child, and it renders
	# before the table does, so it cannot know whether the table is a grid or a plain table. The
	# table writes the role onto each of its own body cells afterwards, in one place: `cell` in a
	# plain table, `gridcell` in a grid, and `rowheader` for a row header in either.
	def rendered
		markCells!
		# A head that doesn't sort is no tab stop. But a table that scrolls needs one somewhere, so
		# it can be scrolled with the keys: where no head sorts, its first column's head is it.
		const heads = (self.querySelectorAll ? [...self.querySelectorAll('.spectrum-Table-headCell[role=columnheader]')] : [])
			.filter(do $1.closest('.spectrum-Table-host') == self)
		const keep = store.scrolls and !store.anySortable and !store.picks
		for cell, index in heads
			tabStop(cell, cell.classList.contains('is-sortable') or (keep and index == 0))

	# An open row's detail runs across the whole table, but a CSS table cell cannot span
	# columns (`aria-colspan` only tells a screen reader). So the detail's first cell holds a box
	# of no width, and the words inside it are drawn as wide as the table,
	# over the empty cells beside it — which needs the table's width, kept here as a variable.
	def mount
		watchWidth($table) do
			$table.style.setProperty('--simba-table-width', "{$table.offsetWidth}px")

	def unmount
		unwatchWidth($table)

	def markCells
		return unless self.querySelectorAll
		const role = store.plain ? 'cell' : 'gridcell'
		for cell in self.querySelectorAll('.spectrum-Table-body .spectrum-Table-cell')
			# not the cells of a table inside one of this table's cells
			continue unless cell.closest('.spectrum-Table-host') == self
			# the empty cells beside an open detail are hidden, and are not cells to a reader
			continue if cell.classList.contains('spectrum-Table-detailFill')
			cell.setAttribute('role', cell.classList.contains('spectrum-Table-rowHeader') ? 'rowheader' : role)

	def sortBy key
		store.sortBy(key)
		emit('sort', { column: store.sortColumn, direction: store.sortDirection })

	def handleHeadKeydown key, e
		return unless e.key == 'Enter' or e.key == ' '
		e.preventDefault!
		sortBy(key)

	# The tick box reports its own change, and that event would carry on past the table to the
	# page, which is listening for the table's: one tick, two events, the first of them about a
	# checkbox rather than a row.
	def picked key, e
		e and e.stopPropagation!
		store.select(key)
		emit('change', { value: key, selected: store.selectedItems })

	def pickedAll e
		e and e.stopPropagation!
		store.selectAll!
		emit('change', { value: '', selected: store.selectedItems })

	def toggled key, e
		e and e.stopPropagation!
		store.toggle(key)
		emit('expand', { value: key, expanded: store.expandedItems })

	# The head, which is the same whether the body came from the store or from the page.
	def head
		<div.spectrum-Table-head role='rowgroup'>
			<div.spectrum-Table-headRow role='row'>
				if store.picks
					<div.spectrum-Table-headCell.spectrum-Table-checkboxCell.spectrum-Table-checkCell role='columnheader'>
						# A column with no words in its head is read out as nothing at all, so this
						# one says what it is for where it cannot be seen.
						<span.spectrum-Table-hiddenTitle> 'Select'
						if store.selection == 'multiple'
							<Checkbox.spectrum-Table-checkbox.spectrum-Table-check
								size='S'
								label='Select all rows'
								hideLabel=yes
								checked=store.allSelected
								indeterminate=store.someSelected
								emphasized=store.emphasized
								@change=pickedAll(e)
							>
				if store.expandable
					<div.spectrum-Table-headCell.spectrum-Table-openCell role='columnheader'>
						<span.spectrum-Table-hiddenTitle> 'More'
				for column in store.columnItems
					<div.spectrum-Table-headCell
						.is-sortable=store.canSort(column.key)
						.is-sorted-asc=(store.sortOf(column.key) == 'asc')
						.is-sorted-desc=(store.sortOf(column.key) == 'desc')
						role='columnheader'
						# -1 here, and no tab stop at all once rendered (lib/tab-stop.ts)
						tabIndex=(store.canSort(column.key) ? 0 : -1)
						ariaSort=store.ariaSortOf(column.key)
						@click=(store.canSort(column.key) and sortBy(column.key))
						@keydown=(store.canSort(column.key) and handleHeadKeydown(column.key, e))
					>
						<TableArrow mark='sorted'>
						<span.spectrum-Table-columnTitle.spectrum-Table-title> column.name

	def render
		<self.spectrum-Table-host
			.spectrum-Table-host--scrolls=store.scrolls
			role=(store.plain ? 'table' : 'grid')
			ariaLabel=(store.label or null)
			ariaMultiSelectable=(store.picks and store.selection == 'multiple' ? 'true' : null)
			ariaRowCount=(store.count > 0 ? String(store.count + 1) : null)
		>
			<div.spectrum-Table-frame
				.spectrum-Table-scroller=store.scrolls
				.spectrum-Table--quiet=(store.scrolls and store.quiet)
				style=store.scrollStyle
			>
				<div$table.spectrum-Table.spectrum-Table-element.{store.sizeClass}.{store.densityClass}
					.spectrum-Table-main=store.scrolls
					.spectrum-Table--quiet=store.quiet
					.spectrum-Table--emphasized=store.emphasized
					.spectrum-Table--striped=store.striped
				>
					head!
					<div.spectrum-Table-body role='rowgroup'>
						<slot>
							for row, place in store.sortedRows(sorts)
								<div.spectrum-Table-row
									.spectrum-Table-row--stripe=(store.striped and place % 2 == 1)
									.is-selected=store.isSelected(row.key)
									role='row'
									ariaSelected=(store.picks ? (store.isSelected(row.key) ? 'true' : 'false') : null)
								>
									if store.picks
										<div.spectrum-Table-cell.spectrum-Table-checkboxCell.spectrum-Table-checkCell role='gridcell'>
											<Checkbox.spectrum-Table-checkbox.spectrum-Table-check
												size='S'
												label="Select {row.key}"
												hideLabel=yes
												checked=store.isSelected(row.key)
												emphasized=store.emphasized
												@change=picked(row.key, e)
											>
									if store.expandable
										<div.spectrum-Table-cell.spectrum-Table-openCell role='gridcell'>
											if row.detail
												<button.spectrum-Table-open.spectrum-Pressable.spectrum-Chevron.spectrum-Chevron--turns
													.is-open=store.isExpanded(row.key)
													type='button'
													ariaLabel="Show more about {row.key}"
													ariaExpanded=(store.isExpanded(row.key) ? 'true' : 'false')
													@click=toggled(row.key, e)
												>
													<TableArrow mark='disclosure'>
									for cell, index in row.cells
										<div.spectrum-Table-cell
											role=(store.plain ? 'cell' : 'gridcell')
											aria-colindex=String(index + 1 + store.extraColumns)
										> cell
								# The detail sits in a row of its own under the one it belongs to, across
								# the whole table. It is in the markup only while it is open, so a
								# screen reader reads the rows and not a run of empty ones.
								if store.expandable and row.detail and store.isExpanded(row.key)
									<div.spectrum-Table-row.spectrum-Table-detailRow role='row'>
										<div.spectrum-Table-cell.spectrum-Table-collapseContent.spectrum-Table-detail
											role=(store.plain ? 'cell' : 'gridcell')
											aria-colindex='1'
											aria-colspan=String(store.detailSpan)
										>
											<div.spectrum-Table-detailBox>
												<div.spectrum-Table-collapseInner.spectrum-Table-detailInner> row.detail
										# the rest of the row's cells, empty: they carry the row's
										# background and line, and the detail is drawn over them
										for fill in store.detailFills
											<div.spectrum-Table-cell.spectrum-Table-detailFill ariaHidden='true'>

connectStore(Table, TableStore)
