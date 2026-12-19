import { types } from 'mobx-state-tree'
import { storeActions, storeFactory } from '../../lib/store-tag'

# What a row can be. A 'folder' is a row with something behind it: picking it opens the next
# column, whether or not it has any children listed yet.
export const MILLER_KINDS = ['file', 'folder', 'image', 'sound']

# One row. The tree is rows all the way down, so the model names itself through `types.late`:
# a model cannot refer to itself while it is still being built.
#
# The `late` goes around the reference to the model alone, not around the array of them.
# Wrapped the other way — `types.optional(types.late(do types.array(MillerNode)), [])` — the
# optional type resolves its own type to check the default against it, which runs the thunk
# while `MillerNode` is still being assigned: "expected mobx-state-tree type as argument 1,
# got undefined". An array can be checked against an empty default without resolving what it
# holds, so this way round the thunk is not run until a row with children is really built.
export const MillerNode = types.model('MillerNode', {
	# what the row is called
	label: types.optional(types.string, '')
	# what the row is, for the page that is listening. Falls back to the label.
	value: types.optional(types.string, '')
	kind: types.optional(types.enumeration('MillerKind', MILLER_KINDS), 'file')
	disabled: types.optional(types.boolean, no)
	children: types.optional(types.array(types.late(do MillerNode)), []) # type: MillerNodeInstance[]
}).views(do(node)
	{
		get key
			node.value or node.label

		get isFolder
			node.kind == 'folder' or node.children.length > 0
	}
)

# Everything a MillerColumns shows. Add a field per attribute;
# `<MillerColumns columnWidth=240>` sets it.
export const MillerColumnsStore = types.model('MillerColumnsStore', {
	items: types.optional(types.array(MillerNode), [])
	# The row picked in each column, from the first column rightwards. It is the whole of what
	# a Miller columns browser remembers: the columns themselves are worked out from it.
	path: types.optional(types.array(types.string), [])
	label: types.optional(types.string, '')
	# a tick on every row, for picking several things rather than walking to one
	selectable: types.optional(types.boolean, no)
	# the values ticked, when it is selectable
	selected: types.optional(types.array(types.string), [])
	columnWidth: types.optional(types.number, 220)
	height: types.optional(types.number, 260)
}).views(do(store)
	{
		# the rows of one column: the first is the top of the tree, and each one after it is
		# whatever the row picked in the column before it holds
		get columns
			const out = [store.items.slice!]
			let level = store.items
			for key in store.path
				const node = level.find(do(item) item.key == key)
				break unless node and node.children.length
				out.push(node.children.slice!)
				level = node.children
			out

		# the row picked in a column, or '' where nothing is picked yet
		def pickedAt level
			store.path.length > level ? store.path[level] : ''

		def isPicked key
			store.selected.indexOf(key) >= 0

		# the row at the end of the trail: what the browser is pointed at
		get current # type: any
			let level = store.items
			let found = null
			for key in store.path
				const node = level.find(do(item) item.key == key)
				break unless node
				found = node
				level = node.children
			found

		# where the current row sits, as its labels: "Projects / 2026 / notes.md"
		get trail
			const out = []
			let level = store.items
			for key in store.path
				const node = level.find(do(item) item.key == key)
				break unless node
				out.push(node.label)
				level = node.children
			out
	}
).actions(do(store)
	{
		...storeActions(store)

		# Pick a row in a column: everything to the right of it is a different branch now, so
		# the trail is cut back to this column before the row is added.
		def choose level, key
			const kept = store.path.slice(0, level)
			store.path = [...kept, key]

		def clearFrom level
			store.path = store.path.slice(0, level)

		def toggleSelected key
			if store.isPicked(key)
				store.selected = store.selected.filter do(one) one != key
			else
				store.selected = [...store.selected, key]
	}
)

# A MillerColumnsStore from loose values (invalid ones are dropped instead of throwing).
export const createMillerColumnsStore = storeFactory(MillerColumnsStore)
