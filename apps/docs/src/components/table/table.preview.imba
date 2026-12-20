import { Table, TableStore } from 'simba/table'
import { changedValues } from '../../docs/preview-values'

# Renders a Table for the docs from the playground's values (see table.docs.ts), carried into
# the tag by one TableStore. Sorting, ticking and opening rows in the page go back to the
# playground, so the Options tab and the code window show what was done — and only what the
# playground changed is pushed back in, or the next render would undo it.
export tag TablePreview
	prop values = {}
	prop styleText = ''
	prop change = null

	store = TableStore.create!

	#applied = {}

	# The page does its own sorting (the table only says which column and which way), so the
	# rows are reordered here as well, to show what that looks like.
	def sorted e
		return unless change
		change('sortColumn', e.detail.column)
		change('sortDirection', e.detail.direction)
		const at = store.columnItems.findIndex(do $1.key == e.detail.column)
		return if at < 0
		const rows = store.rowItems.slice!
		const way = e.detail.direction == 'asc' ? 1 : -1
		rows.sort(do(a, b) (a.cells[at] or '').localeCompare(b.cells[at] or '') * way)
		change('rows', rows.map(do(row) row.detail ? "{row.cells.join(' | ')}\n> {row.detail}" : row.cells.join(' | ')).join('\n'))

	def picked e
		change and change('selected', e.detail.selected.join(','))

	def opened e
		change and change('expanded', e.detail.expanded.join(','))

	def render
		const changed = changedValues(#applied, values)
		if changed
			#applied = { ...values }
			store.update(changed)
		<self>
			<Table store=store style=styleText @sort=sorted @change=picked @expand=opened>
