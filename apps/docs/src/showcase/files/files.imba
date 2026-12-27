import { connectStore } from 'simba/store-tag'
import { ActionButton } from 'simba/action-button'
import { ActionGroup } from 'simba/action-group'
import { AssetCard } from 'simba/asset-card'
import { AssetList, AssetListItem } from 'simba/asset-list'
import { Breadcrumbs, BreadcrumbItem } from 'simba/breadcrumbs'
import { Button } from 'simba/button'
import { DropZone } from 'simba/drop-zone'
import { Heading } from 'simba/heading'
import { Icon } from 'simba/icon'
import { IllustratedMessage } from 'simba/illustrated-message'
import { MillerColumns } from 'simba/miller-columns'
import { Search } from 'simba/search'
import { Thumbnail } from 'simba/thumbnail'
import { TreeView } from 'simba/tree-view'
import { Flex } from 'simba/flex'
import { Grid } from 'simba/grid'
import { AppFrame } from 'simba/app-frame'
import { i18n, t } from '../../i18n/index'
import { lookup } from '../pretend'
import { FilesStore, TREE, VIEWS } from './files.store'

const VIEW_ICONS = lookup('list=ViewList, grid=ViewGrid, columns=Table')
const KIND_ICONS = lookup('folder=Folder, file=FileText, image=Image, sound=MusicNote')

def say key, options = {}
	t("showcase.files.{key}", options)

def nameOf item
	item.folder ? say("folders.{item.folder}") : item.name

def sizeOf item
	return say('items', count: item.children.length) if item.children
	const mb = item.size >= 1024
	new Intl.NumberFormat(i18n.locale, style: 'unit', unit: (mb ? 'megabyte' : 'kilobyte'), maximumFractionDigits: 1).format(mb ? item.size / 1024 : item.size)

def changed item
	new Intl.RelativeTimeFormat(i18n.locale, numeric: 'auto').format(-item.days, 'day')

# The tree in the shape TreeView and MillerColumns take: names in the page's language, folders
# only for the tree, everything for the columns.
def shape nodes, foldersOnly
	const list = []
	for node in nodes
		continue if foldersOnly and !node.children
		const row = { label: nameOf(node), value: node.value, kind: node.kind, icon: KIND_ICONS[node.kind] }
		row.children = shape(node.children, foldersOnly) if node.children
		list.push row
	list

# the keys down to a folder, found by its key
def pathTo key, nodes = TREE, trail = []
	for node in nodes
		continue unless node.children
		const here = [...trail, node.value]
		return here if node.value == key
		const deeper = pathTo(key, node.children, here)
		return deeper if deeper
	null

# One step of the trail: a button back up to that folder, or just its name where you are.
tag FilesCrumb
	prop label = ''
	prop open = no

	<self>
		if open
			<button.showcase-Files-crumb type='button' @click=emit('up')> label
		else
			label

# What is known about the item picked: a preview, its name, and what it is.
tag FilesDetails
	prop item

	<self.showcase-Stack.showcase-Files-details>
		if item
			if item.src
				<img.showcase-Files-preview src=item.src alt=''>
			else
				<div.showcase-Files-preview.showcase-Files-icon> <Icon name=KIND_ICONS[item.kind] size='XXL'>
			<Heading level=3 size='S' noMargin=yes> nameOf(item)
			<dl.showcase-Files-facts>
				<dt> say('kind')
				<dd> say("kinds.{item.kind}")
				<dt> say('size')
				<dd> sizeOf(item)
				<dt> say('changed')
				<dd> changed(item)
			<Flex align='center'>
				<Button variant='accent' size='S' icon='Download'> say('download')
				<Button variant='secondary' size='S' icon='Share'> say('share')
		else
			<IllustratedMessage illustration='file' heading=say('nothingPicked') description=say('nothingPickedHint')>

# A file browser: folders down the side, the open folder as a list, a grid or columns, a
# panel about the file picked, and a drop zone that adds files to the folder you are in.
export tag FilesTemplate
	get tree
		shape(TREE, yes)

	get columns
		shape(TREE, no)

	def choose e
		const node = e.detail.node
		if node.children
			store.open(e.detail.path)
		else
			store.open(e.detail.path.slice(0, -1))
			store.set('picked', node.value)

	# A contained AppFrame: the bar across the top, the folders down the side, the files, and the
	# details beside them. Narrower than 900px — the frame's own width — the folders become a
	# panel behind a menu button and the details go under the files.
	<self.showcase-Window.showcase-Files.showcase-Fill>
		<AppFrame contained=yes stickyHeader=no navWidth='14rem' asideWidth='16rem' narrowAt=900
			navLabel=say('folders.label') menuLabel=t('app.menu')>
			<Flex.showcase-Files-bar slot='header' align='center' wrap=yes>
				<Breadcrumbs.showcase-Grow label=say('where')>
					# a folder up the trail is a button that opens it; the router would take a link
					<BreadcrumbItem current=!store.path.length>
						<FilesCrumb label=say('root') depth=0 open=(store.path.length > 0) @up=store.up(0)>
					for key, i in store.path
						<BreadcrumbItem current=(i == store.path.length - 1)>
							<FilesCrumb label=say("folders.{key}") depth=(i + 1) open=(i < store.path.length - 1) @up=store.up(i + 1)>
				<Search label=say('search') placeholder=say('search') value=store.query
					@input.self=(store.set('query', $1.detail.value)) @clear=(store.set('query', ''))>
				<ActionGroup compact=yes label=say('view')>
					for view in VIEWS
						<ActionButton item=yes icon=VIEW_ICONS[view] hideLabel=yes label=say("views.{view}")
							selected=(store.view == view) @click=store.set('view', view)>
			<div.showcase-Files-tree slot='nav'>
				<TreeView label=say('folders.label') items=tree selection='single' selected=[store.path[store.path.length - 1] or '']
					expanded=store.path.slice! @select=store.open(pathTo($1.detail.key) or [])>
			<Flex.showcase-Files-main direction='column' padding='300'>
				if store.view == 'columns'
					<MillerColumns label=say('folders.label') items=columns path=[...store.path, store.picked].filter(Boolean) height=360 @choose=choose>
				elif !store.items.length
					<IllustratedMessage illustration='noSearchResults' heading=say('empty') description=say('emptyHint')>
				elif store.view == 'grid'
					<Grid.showcase-Files-grid columns='auto' minItemWidth='9rem'>
						for item in store.items
							<div key=item.value @click=store.pick(item.value)>
								<AssetCard title=nameOf(item) detail=sizeOf(item) kind=(item.kind == 'folder' ? 'folder' : (item.src ? 'image' : 'file'))
									src=(item.src or '') selection='highlight' selected=(item.value == store.picked)>
				else
					<AssetList label=say('contents')>
						for item in store.items
							<AssetListItem key=item.value label=nameOf(item) kind=item.kind src=(item.src or '') selected=(item.value == store.picked)
								@toggle=store.pick(item.value) @open=store.pick(item.value)>
				<DropZone illustration='upload' heading=say('drop') description=say('dropHint') multiple=yes
					@change.self=store.add($1.detail.added)>
			<div slot='aside'> <FilesDetails item=store.pickedItem>

connectStore(FilesTemplate, FilesStore)

global css .showcase-Files-bar
	flex: 1 1 auto
	min-inline-size: 0

global css .showcase-Files-crumb
	padding: 0
	border: none
	background: none
	color: inherit
	font: inherit
	cursor: pointer

global css .showcase-Files-crumb@hover
	text-decoration: underline

global css .showcase-Files-main
	min-block-size: 30rem

global css .showcase-Files-grid > div
	cursor: pointer
	--mod-asset-card-inline-size: 100%

global css .showcase-Files-grid .spectrum-AssetCard
	inline-size: 100%

global css .showcase-Files-details
	position: sticky
	top: var(--spectrum-spacing-300)

global css .showcase-Files-preview
	inline-size: 100%
	aspect-ratio: 4 / 3
	object-fit: cover
	border-radius: var(--spectrum-corner-radius-200)
	background-color: var(--spectrum-gray-200)

global css .showcase-Files-icon
	display: grid
	place-items: center

global css .showcase-Files-facts
	display: grid
	grid-template-columns: max-content 1fr
	gap: var(--spectrum-spacing-100) var(--spectrum-spacing-300)
	margin: 0
	font-size: var(--spectrum-font-size-75)

global css .showcase-Files-facts dt
	color: var(--spectrum-neutral-subdued-content-color-default)

global css .showcase-Files-facts dd
	margin: 0


# Narrow, the details go under the files; their picture keeps to a card's width there rather
# than filling the frame.
global css .showcase-Files .spectrum-AppFrame.is-narrow .spectrum-AppFrame-aside > *
	max-inline-size: 22rem
