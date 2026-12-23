# All of the MillerColumns' styles. Spectrum ships no miller columns CSS, so the columns are
# simba's own; the rows inside them are an AssetList, which brings Spectrum's.
import './miller-columns.styles'
import { MillerColumnsStore } from './miller-columns.store'
import { connectStore } from '../../lib/store-tag'
import { AssetList, AssetListItem } from '../asset-list/asset-list'

export * from './miller-columns.store'

# Miller columns: a tree walked sideways. Each column lists what the row picked in the column
# before it holds, so the whole path from the top stays on screen — the way a Finder column
# view works. Its own data lives in a MillerColumnsStore (miller-columns.store.imba).
#
#   <MillerColumns store=files @choose=(do open($1.detail.node))>
#   <MillerColumns items=tree selectable columnWidth=260>
#
# Emits `choose` with `{ level, key, node, path }` when a row is picked, and `select` with
# `{ key, selected }` when a tick is changed.
#
# Keyboard: Up and Down walk a column, Right opens the row's own column and steps into it,
# Left goes back to the column before. Every row is a tab stop of its own within its column,
# so Tab moves between columns rather than through every row.
export tag MillerColumns
	get columnElements
		Array.from(self.querySelectorAll('.spectrum-MillerColumns-column'))

	def rowsIn level
		const column = columnElements[level]
		return [] unless column
		Array.from(column.querySelectorAll('.spectrum-AssetList-itemHost [role="treeitem"]'))

	def focusRow level, index
		const rows = rowsIn(level)
		return unless rows.length
		const at = Math.min(Math.max(index, 0), rows.length - 1)
		rows[at].focus!

	def rowIndexIn level
		rowsIn(level).indexOf(document.activeElement)

	def levelOf element
		columnElements.findIndex do(column) column.contains(element)

	def pick level, node
		store.choose(level, node.key)
		emit('choose', { level: level, key: node.key, node: node, path: store.path.slice! })

	def tick level, node, e
		e.stopPropagation!
		store.toggleSelected(node.key)
		emit('select', { key: node.key, selected: store.isPicked(node.key) })

	def handleKeydown e
		const level = levelOf(e.target)
		return if level < 0
		const at = rowIndexIn(level)
		if e.key == 'ArrowDown'
			e.preventDefault!
			focusRow(level, at + 1)
		elif e.key == 'ArrowUp'
			e.preventDefault!
			focusRow(level, at - 1)
		elif e.key == 'ArrowRight'
			# into the column this row opens, once it is there. The row has to be picked first,
			# which is what puts that column on the screen.
			e.preventDefault!
			const rows = store.columns[level] or []
			const node = rows[at]
			return unless node and node.isFolder
			pick(level, node) unless store.pickedAt(level) == node.key
			imba.commit!
			focusRow(level + 1, 0)
		elif e.key == 'ArrowLeft'
			e.preventDefault!
			return if level == 0
			const back = store.pickedAt(level - 1)
			const rows = store.columns[level - 1] or []
			focusRow(level - 1, Math.max(0, rows.findIndex(do(node) node.key == back)))

	def render
		# A group, not a tree: each column is an AssetList, which is a tree of its own, and a
		# tree may hold only rows and groups of rows — not more trees (axe:
		# aria-required-children).
		<self.spectrum-MillerColumns
			role='group'
			ariaLabel=(store.label or null)
			[--spectrum-miller-columns-column-width: {store.columnWidth}px]
			[--spectrum-miller-columns-height: {store.height}px]
			@keydown=handleKeydown
		>
			for rows, level in store.columns
				<div.spectrum-MillerColumns-column>
					# each column says which row it came from, so a reader moving between them
					# knows what it is looking at
					<AssetList
						selectable=store.selectable
						label=(level == 0 ? (store.label or '') : (store.trail[level - 1] or ''))
					>
						for node in rows
							<AssetListItem
								label=node.label
								kind=node.kind
								disabled=node.disabled
								selectable=store.selectable
								selected=(store.selectable ? store.isPicked(node.key) : store.pickedAt(level) == node.key)
								indeterminate=(store.selectable and store.isIndeterminate(node.key))
								.is-current=(store.pickedAt(level) == node.key)
								@click=(pick(level, node))
								@select=(do(e) tick(level, node, e))
							>

connectStore(MillerColumns, MillerColumnsStore)
