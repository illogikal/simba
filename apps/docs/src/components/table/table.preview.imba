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

	# the same function as the code sample's `bySize`
	bySize = {
		size: do(a, b) bytes(a) - bytes(b)
	}

	def bytes size
		const units = { B: 1, KB: 1024, MB: 1024 * 1024 }
		const [number, unit] = String(size).split(' ')
		Number(number) * (units[unit] or 1)

	#applied = {}

	# Sorting goes back to the playground as which column and which way; the Table puts the rows
	# in order itself. The size column sorts by how big a size is, as the code sample shows:
	# by its words alone, 900 B would come after 14 KB.
	def sorted e
		return unless change
		change('sortColumn', e.detail.column)
		change('sortDirection', e.detail.direction)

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
			<Table store=store sorts=bySize style=styleText @sort=sorted @change=picked @expand=opened>
