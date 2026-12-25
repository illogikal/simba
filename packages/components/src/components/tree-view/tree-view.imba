# All of the TreeView's styles: Spectrum's tree view CSS, copied into Imba by `bun run styles`,
# and the tag's own rules in the file's "Local styles" section.
import './tree-view.styles'
import { TreeViewStore } from './tree-view.store'
import { connectStore } from '../../lib/store-tag'
import { uiIcon, uiIconBox } from '../../lib/ui-icons.generated'
import { Icon } from '../icon/icon'
import { Thumbnail } from '../thumbnail/thumbnail'

export * from './tree-view.store'

let trees = 0

# Spectrum tree view: folders and the things in them, one row each, opening and shutting in
# place — a file browser's sidebar, a layers panel, a table of contents. Its data lives in a
# TreeViewStore (tree-view.store.imba); the rows are `items`:
#
#   <TreeView label='Files' items=[
#       { label: 'Projects', icon: 'Folder', children: [{ label: 'brief.md', icon: 'File' }] }
#       { label: 'notes.md', icon: 'File' }
#   ]>
#
# A press on a row selects it (`selection`: none, single, multiple) and opens or shuts it if
# it is a folder; a press on the chevron only opens or shuts. `select` fires with the row's
# key and the keys now selected, `toggle` with the key and whether it opened. `selected` and
# `expanded` hold the keys, so a page can set them too. A top row marked `heading` is a
# section title over its children.
#
# It is an ARIA tree with one tab stop: the arrow keys move between visible rows, Right opens a
# folder or steps into it, Left shuts it or steps out to its folder, Home and End go to the
# first and last rows, Enter selects and opens or shuts, Space selects.
export tag TreeView
	#id = "spectrum-TreeView-{++trees}"
	# the row with the tab stop
	#current = ''

	def rowId key
		"{#id}-{globalThis.encodeURIComponent(key)}"

	# the row with the tab stop: the one last moved to, else the first selected, else the first
	get current
		const rows = store.visibleRows
		return #current if #current and rows.find(do(r) r.key == #current)
		const picked = rows.find(do(r) store.isSelected(r.key))
		(picked or rows[0] or { key: '' }).key

	def focusRow key
		#current = key
		imba.commit!.then do
			const el = document.getElementById(rowId(key))
			el.focus! if el

	def press node
		return if node.disabled
		#current = node.key
		if node.isFolder
			store.toggle(node.key)
			emit('toggle', { key: node.key, open: store.isOpen(node.key) })
		pick(node.key)

	def pick key
		return if store.selection == 'none'
		store.select(key)
		emit('select', { key, selected: store.selected.slice! })

	def flip node, e
		e.stopPropagation!
		e.preventDefault!
		store.toggle(node.key)
		emit('toggle', { key: node.key, open: store.isOpen(node.key) })

	def handleKeydown e
		const rows = store.visibleRows
		const i = rows.findIndex(do(r) r.key == current)
		return if i < 0
		const row = rows[i]
		switch e.key
			when 'ArrowDown'
				focusRow(rows[i + 1].key) if rows[i + 1]
			when 'ArrowUp'
				focusRow(rows[i - 1].key) if i > 0
			when 'Home'
				focusRow(rows[0].key)
			when 'End'
				focusRow(rows[rows.length - 1].key)
			when 'ArrowRight', 'ArrowLeft'
				const inward = (e.key == 'ArrowRight') != (window.getComputedStyle(self).direction == 'rtl')
				if inward
					if row.folder and !store.isOpen(row.key)
						store.setOpen(row.key, yes)
						emit('toggle', { key: row.key, open: yes })
					elif row.folder and rows[i + 1]
						focusRow(rows[i + 1].key)
				else
					if row.folder and store.isOpen(row.key)
						store.setOpen(row.key, no)
						emit('toggle', { key: row.key, open: no })
					elif row.parent
						focusRow(row.parent)
			when 'Enter'
				press(store.nodeFor(row.key))
			when ' '
				pick(row.key) unless row.disabled
			else
				return
		e.preventDefault!

	def render
		<self.spectrum-TreeView-host>
			# One list, the visible rows in order, each indented by Spectrum's indent classes:
			# drawing it as nested lists would mean a method that draws itself, which Imba's
			# render caching doesn't allow. A flat tree with levels, positions and set sizes is
			# a whole ARIA tree.
			<div$tree.spectrum-TreeView-root @keydown=handleKeydown>
				<ul.spectrum-TreeView.{store.sizeClass}.{store.variantClass}
					.spectrum-TreeView--quiet=store.quiet
					role='tree'
				>
					for row in store.drawnRows
						if row.heading
							<li.spectrum-TreeView-section role='none' key="heading-{row.key}">
								<div.spectrum-TreeView-heading role='presentation'>
									<span.spectrum-TreeView-itemLabel> row.label
						else
							<li.spectrum-TreeView-item.spectrum-TreeView-item--indent{row.level - 1}
								role='none'
								key=row.key
								.is-open=(row.folder and store.isOpen(row.key))
								.is-selected=store.isSelected(row.key)
								.is-disabled=row.disabled
							>
								<div.spectrum-TreeView-itemLink
									id=rowId(row.key)
									role='treeitem'
									tabIndex=(row.key == current ? 0 : -1)
									aria-level=row.level
									aria-setsize=row.count
									aria-posinset=(row.index + 1)
									data-key=row.key
									@click=press(row.node)
								>
									if row.folder
										<svg.spectrum-TreeView-itemIndicator.spectrum-UIIcon.spectrum-UIIcon-ChevronRight100
											viewBox=uiIconBox('ChevronRight100')
											focusable='false'
											aria-hidden='true'
											@click=flip(row.node, e)
										>
											for part in uiIcon('ChevronRight100')
												<path d=part.d transform=part.transform
													.spectrum-UIIcon--medium=(part.scale == 'medium')
													.spectrum-UIIcon--large=(part.scale == 'large')
												>
									if store.variant == 'thumbnail' and row.node.thumbnail
										<Thumbnail.spectrum-TreeView-itemThumbnail src=row.node.thumbnail size=store.thumbnailSize layer=yes>
									elif row.node.icon
										<Icon.spectrum-TreeView-itemIcon name=row.node.icon size=store.size>
									<span.spectrum-TreeView-itemLabel> row.label

	# The attributes a row has only sometimes, set after each render with setAttribute and
	# removeAttribute: written as `=`, an absent one would be the word "null" or "undefined".
	def rendered
		const tree = $tree and $tree.querySelector('[role=tree]')
		return unless tree
		mark(tree, 'aria-label', store.label or null)
		mark(tree, 'aria-multiselectable', store.selection == 'multiple' ? 'true' : null)
		for el in tree.querySelectorAll('[role=treeitem]')
			const node = store.nodeFor(el.dataset.key)
			continue unless node
			mark(el, 'aria-expanded', node.isFolder ? String(store.isOpen(node.key)) : null)
			mark(el, 'aria-selected', store.selection == 'none' ? null : String(store.isSelected(node.key)))
			mark(el, 'aria-disabled', node.disabled ? 'true' : null)

	def mark el, name, value
		value == null ? el.removeAttribute(name) : el.setAttribute(name, value)

connectStore(TreeView, TreeViewStore)
