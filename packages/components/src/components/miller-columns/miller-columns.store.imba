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
	# a tick on every row, for picking multiple things rather than walking to one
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

		# Every key from this row down, the row itself first.
		def keysUnder key
			const node = store.nodeFor(key)
			return [key] unless node
			const out = []
			const waiting = [node]
			while waiting.length
				const row = waiting.shift!
				out.push(row.key)
				for child in row.children
					waiting.push(child)
			out
		# type: (key: string) => string[]

		# Which row each row hangs from, by key. A row with no entry is at the top of the tree.
		get parentOf
			const out = {}
			const waiting = store.items.slice!
			while waiting.length
				const row = waiting.shift!
				for child in row.children
					out[child.key] = row.key
					waiting.push(child)
			out

		# A folder is part-way picked when some of what it holds is picked and some is not. The
		# tick in that state is neither on nor off, which is what tells a reader the folder is
		# worth opening.
		def isIndeterminate key
			const kids = store.keysUnder(key).slice(1)
			return no unless kids.length
			let picked = 0
			for one in kids
				picked += 1 if store.isPicked(one)
			picked > 0 and picked < kids.length
		# type: (key: string) => boolean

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

		# Ticking a row ticks everything it holds, all the way down, and unticking it clears them
		# the same way. A folder is only ticked itself when everything under it is, so every row
		# above this one is put right afterwards — that is what leaves a part-picked folder
		# showing a tick that is neither on nor off rather than a wrong one.
		def toggleSelected key
			const keys = store.keysUnder(key)
			const without = store.selected.filter do(one) keys.indexOf(one) < 0
			let next = store.isPicked(key) ? without : [...without, ...keys]
			const parents = store.parentOf
			let above = parents[key]
			while above
				const kids = store.keysUnder(above).slice(1)
				let picked = 0
				for one in kids
					picked += 1 if next.indexOf(one) >= 0
				next = next.filter do(one) one != above
				next = [...next, above] if kids.length and picked == kids.length
				above = parents[above]
			store.selected = next
	}
)

# A MillerColumnsStore from loose values (invalid ones are dropped instead of throwing).
export const createMillerColumnsStore = storeFactory(MillerColumnsStore)
