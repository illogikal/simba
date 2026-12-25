import { types } from 'mobx-state-tree'
import { storeActions, storeFactory } from '../../lib/store-tag'

export const TREE_VIEW_SIZES = ['S', 'M', 'L', 'XL']
# Spectrum's three looks: rows edge to edge, rows as separate rounded tiles, and rows with a
# thumbnail before the label.
export const TREE_VIEW_VARIANTS = ['default', 'detached', 'thumbnail']
export const TREE_VIEW_SELECTIONS = ['none', 'single', 'multiple']

# Spectrum's thumbnail size for each tree size
const THUMBNAIL_SIZES = { S: 200, M: 200, L: 400, XL: 600 }

# One row, and the rows under it. A row with children is a folder: it opens and shuts. A row
# at the top of the tree marked `heading` is a section title over its children rather than a
# row of its own.
#
# The tree is rows all the way down, so the model names itself through `types.late` (see
# MillerNode for why the `late` goes round the model, not the array).
export const TreeNode = types.model('TreeNode', {
	label: types.optional(types.string, '')
	# What the row is, for the page listening. Falls back to the label.
	value: types.optional(types.string, '')
	# a workflow icon before the label ("Folder", "File")
	icon: types.optional(types.string, '')
	# a picture before the label, in the thumbnail variant
	thumbnail: types.optional(types.string, '')
	disabled: types.optional(types.boolean, no)
	heading: types.optional(types.boolean, no)
	children: types.optional(types.array(types.late(do TreeNode)), []) # type: TreeNodeInstance[]
}).views(do(node)
	{
		get key
			node.value or node.label

		get isFolder
			node.children.length > 0
	}
)

# Everything a TreeView shows: a tree of rows, which of them are open and which are selected.
# `<TreeView items=folders selection='multiple'>`
export const TreeViewStore = types.model('TreeViewStore', {
	items: types.optional(types.array(TreeNode), [])
	size: types.optional(types.enumeration('TreeViewSize', TREE_VIEW_SIZES), 'M')
	variant: types.optional(types.enumeration('TreeViewVariant', TREE_VIEW_VARIANTS), 'default')
	# no background on the rows until they are hovered or selected
	quiet: types.optional(types.boolean, no)
	selection: types.optional(types.enumeration('TreeViewSelection', TREE_VIEW_SELECTIONS), 'single')
	# the keys of the selected rows
	selected: types.optional(types.array(types.string), [])
	# the keys of the open folders
	expanded: types.optional(types.array(types.string), [])
	# What the tree is called for screen readers ("Files").
	label: types.optional(types.string, '')
}).views(do(store)
	{
		get sizeClass
			"spectrum-TreeView--size{store.size}"

		get variantClass
			store.variant == 'default' ? '' : "spectrum-TreeView--{store.variant}"

		get thumbnailSize
			THUMBNAIL_SIZES[store.size]

		def isOpen key
			store.expanded.indexOf(key) >= 0
		# type: (key: string) => boolean

		def isSelected key
			store.selected.indexOf(key) >= 0
		# type: (key: string) => boolean

		# What the tree draws, top to bottom: every row whose folders above it are all open, and
		# each section's heading before its rows. A row carries where it sits among the rows
		# beside it (`index` of `count`), which is how a flat tree tells a screen reader its
		# shape.
		get drawnRows # type: { heading: boolean, key: string, label: string, level: number, parent: string, folder: boolean, disabled: boolean, index: number, count: number, node: any }[]
			const out = []
			const walk = do(nodes, level, parent)
				const rows = nodes.filter(do(n) !(n.heading and level == 1))
				for node in nodes
					if node.heading and level == 1
						out.push({ heading: yes, key: node.key, label: node.label, level: 0, parent: '', folder: no, disabled: no, index: 0, count: 0, node })
						walk(node.children, 1, '')
						continue
					out.push({ heading: no, key: node.key, label: node.label, level, parent, folder: node.isFolder, disabled: node.disabled, index: rows.indexOf(node), count: rows.length, node })
					walk(node.children, level + 1, node.key) if node.isFolder and store.isOpen(node.key)
			walk(store.items, 1, '')
			out

		# The rows a reader can reach, top to bottom (no headings): the arrow keys walk this.
		get visibleRows # type: { key: string, level: number, parent: string, folder: boolean, disabled: boolean }[]
			store.drawnRows.filter(do(r) !r.heading)

		# The row with this key, wherever it is in the tree.
		def nodeFor key
			const waiting = store.items.slice!
			while waiting.length
				const row = waiting.shift!
				return row if row.key == key
				for child in row.children
					waiting.push(child)
			null
		# type: (key: string) => any
	}
).actions(do(store)
	{
		...storeActions(store)

		setOpen: do(key, open) # type: (key: string, open: boolean) => void
			const i = store.expanded.indexOf(key)
			if open and i < 0
				store.expanded.push(key)
			elif !open and i >= 0
				store.expanded.splice(i, 1)

		toggle: do(key) # type: (key: string) => void
			store.setOpen(key, !store.isOpen(key))

		# Picks a row: the only one in single selection; in multiple, adds it or takes it away.
		select: do(key) # type: (key: string) => void
			return if store.selection == 'none'
			const node = store.nodeFor(key)
			return if node and node.disabled
			if store.selection == 'single'
				store.selected.replace([key])
			else
				const i = store.selected.indexOf(key)
				i >= 0 ? store.selected.splice(i, 1) : store.selected.push(key)
	}
)

# A TreeViewStore from loose values (invalid ones are dropped instead of throwing).
export const createTreeViewStore = storeFactory(TreeViewStore)
