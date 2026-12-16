# All of the AssetList's styles: Spectrum's asset list CSS, copied into Imba by `bun run styles`,
# and the tag's own rules in the file's "Local styles" section.
import './asset-list.styles'
import { AssetListStore } from './asset-list.store'
import { connectStore } from '../../lib/store-tag'

export * from './asset-list.store'

# One row of a list: a file, a sound, an image, or a folder that opens to show more.
#
#   <AssetListItem label='Report.pdf' kind='file'>
#   <AssetListItem label='Photos' kind='folder' expanded>
#       <AssetListItem label='boat.jpg' kind='image' src=photo>
#   <AssetListItem label='Track 1.wav' kind='sound' selectable selected>
#
# A folder row holds its children; clicking it emits `toggle` with the new state, and clicking
# any other row emits `open`. The row says what happened and the app decides what it means.
export tag AssetListItem
	prop label = ''
	prop kind = 'file'
	prop src = ''
	prop selectable = no
	prop selected = no
	prop disabled = no
	# not `open`: on a custom element that name is taken by the HTML attribute. Note that a bare
	# attribute in Imba — `<AssetListItem expanded>` — sets the string "expanded" rather than
	# true, so every flag here is read for truth, never written out with String().
	prop expanded = no

	get isFolder
		kind == 'folder'

	# The three drawings a row can carry in place of a picture. They are small enough to belong
	# here rather than in the icon set: a row is a file, a folder or a sound.
	def thumbnail
		if kind == 'image' and src
			<img.spectrum-AssetList-itemThumbnail src=src alt=''>
		else
			<svg.spectrum-AssetList-itemThumbnail viewBox='0 0 24 24' fill='none' stroke='currentColor' stroke-width='1.5' stroke-linecap='round' stroke-linejoin='round' aria-hidden='true' focusable='false'>
				if isFolder
					<path d='M3 7a2 2 0 012-2h4l2 2h8a2 2 0 012 2v8a2 2 0 01-2 2H5a2 2 0 01-2-2z'>
				elif kind == 'sound'
					<path d='M10 9L6.5 11.5H4v5h2.5L10 19zM14 10.5a4 4 0 010 7M16.5 8a7 7 0 010 12'>
				else
					<path d='M7 3h7l4 4v14H7zM14 3v4h4'>

	def ticked e
		e.stopPropagation!
		selected = e.target.checked
		emit('select', selected)

	def act
		return if disabled
		if isFolder
			expanded = !expanded
			emit('toggle', expanded)
		else
			emit('open')

	def onkeydown e
		if e.key == 'Enter' or e.key == ' '
			e.preventDefault!
			act!

	<self.isn-AssetListItem>
		<div.spectrum-AssetList-item
			.is-branch=isFolder
			.is-selectable=selectable
			.is-selected=selected
			.is-disabled=disabled
			role='treeitem'
			ariaExpanded=(isFolder ? (expanded ? 'true' : 'false') : null)
			ariaSelected=(selectable ? (selected ? 'true' : 'false') : null)
			ariaDisabled=(disabled ? 'true' : null)
			tabIndex=(disabled ? null : 0)
			@click=act
			@keydown=onkeydown
		>
			if selectable
				# Spectrum's own checkbox lives in a package simba doesn't carry, so the row uses
				# the browser's, styled down to the mark itself.
				<label.spectrum-AssetList-itemSelector.isn-AssetListItem-tick>
					# the tick is beside the row's own words, but a screen reader reads a checkbox on its
					# own, so it says what it picks
					<input type='checkbox' ariaLabel=label checked=selected disabled=disabled @click.stop @change=ticked>
			thumbnail!
			<span.spectrum-AssetList-itemLabel> label
			if isFolder
				<svg.spectrum-AssetList-itemChildIndicator.isn-AssetListItem-chevron
					viewBox='0 0 10 10'
					fill='none'
					stroke='currentColor'
					stroke-width='1.5'
					stroke-linecap='round'
					stroke-linejoin='round'
					aria-hidden='true'
					focusable='false'
				>
					<path d='M4 2.5L6.5 5 4 7.5'>
		if isFolder
			# The children of a folder row: a list of their own, indented, and out of everyone's
			# way when the folder is shut. They slide, as an accordion's sections do — the
			# wrapper is a one-row grid going from 0fr to 1fr, which is the one way to animate
			# to a height nobody knows in advance. `hidden` cannot be used for that, so a shut
			# folder is `visibility: hidden` instead (asset-list.styles.imba).
			<div.isn-AssetListItem-childrenWrap .is-open=expanded>
				<div.isn-AssetListItem-children role='group'>
					<slot>

# Spectrum asset list: a list of things — files, folders, sounds, pictures — each with its name
# and what it is. The rows are its children:
#
#   <AssetList label='Project files' selectable>
#       <AssetListItem label='Report.pdf' kind='file'>
#       <AssetListItem label='Photos' kind='folder' expanded>
#           <AssetListItem label='boat.jpg' kind='image' src=photo>
#
# It is a tree: a folder row holds the rows under it, and says whether it is open.
export tag AssetList
	<self.isn-AssetList>
		<div.spectrum-AssetList role='tree' ariaLabel=store.accessibleLabel aria-multiselectable=(store.selectable ? 'true' : 'false')>
			<slot>

connectStore(AssetList, AssetListStore)
