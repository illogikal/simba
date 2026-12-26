import { types } from 'mobx-state-tree'
import { storeActions } from 'simba/store-tag'

export const VIEWS = ['list', 'grid', 'columns']

# A file: `kind` is what AssetList and MillerColumns draw it as; `size` is in kilobytes and
# `days` is how long ago it changed. Folders are named by the page (showcase.files.folders.<id>).
const file = do(name, kind, size, days, src = '')
	{ value: name, name: name, kind: kind, size: size, days: days, src: src }

const folder = do(id, children)
	{ value: id, folder: id, kind: 'folder', children: children }

export const TREE = [
	folder('projects', [
		folder('brand', [
			file('brand-guide.pdf', 'file', 4200, 12)
			file('logo.svg', 'image', 18, 40, '/images/showcase/album-2.jpg')
			file('palette.ase', 'file', 3, 40)
		])
		folder('website', [
			file('homepage.fig', 'file', 9800, 2)
			file('hero.jpg', 'image', 860, 2, '/images/showcase/city-1.jpg')
			file('copy.md', 'file', 12, 5)
		])
		file('roadmap.pdf', 'file', 640, 30)
	])
	folder('photos', [
		file('chicago.jpg', 'image', 2300, 90, '/images/showcase/city-2.jpg')
		file('paris.jpg', 'image', 2100, 92, '/images/showcase/city-1.jpg')
		file('street-music.jpg', 'image', 1800, 120, '/images/showcase/album-2.jpg')
		file('portrait.jpg', 'image', 1200, 150, '/images/showcase/person.jpg')
	])
	folder('music', [
		file('tone.wav', 'sound', 260, 7)
		file('demo-take-1.wav', 'sound', 5400, 21)
	])
	folder('documents', [
		file('invoice-2026-11.pdf', 'file', 84, 26)
		file('contract.pdf', 'file', 310, 200)
		file('notes.md', 'file', 4, 1)
	])
]

# the node at a path of folder keys, or the top when the path is empty
export def nodeAt path
	let level = { children: TREE }
	for key in path
		level = level.children.find(do $1.value == key) or level
	level

# The file browser: the folder that is open (as the keys down to it), the item picked in it,
# how the folder is drawn, a search, and the files dropped in since the page opened.
export const FilesStore = types.model('FilesStore', {
	path: types.optional(types.array(types.string), ['projects', 'website'])
	picked: types.optional(types.string, 'hero.jpg')
	view: types.optional(types.enumeration('FilesView', VIEWS), 'list')
	query: types.optional(types.string, '')
	added: types.array(types.frozen!)
}).views(do(store)
	{
		get here
			nodeAt(store.path)

		# what the open folder holds, the files dropped into it included, through the search
		get items
			const words = store.query.trim!.toLowerCase!
			const own = store.here.children or []
			const mine = store.added.filter(do $1.at == store.path.join('/'))
			own.concat(mine).filter(do !words or ($1.name or $1.value).toLowerCase!.includes(words))

		get pickedItem
			store.items.find(do $1.value == store.picked) or null
	}
).actions(do(store)
	{
		...storeActions(store)

		open: do(path)
			store.path = path
			store.picked = ''

		up: do(depth)
			store.open(store.path.slice(0, depth))

		pick: do(key)
			const item = store.items.find(do $1.value == key)
			if item and item.kind == 'folder'
				store.open([...store.path, key])
			else
				store.picked = key

		add: do(files)
			for f in files
				store.added.push({ at: store.path.join('/'), value: f.name, name: f.name, kind: (f.type.startsWith('image/') ? 'image' : 'file'), size: Math.ceil(f.size / 1024), days: 0, src: '' })
	}
)
