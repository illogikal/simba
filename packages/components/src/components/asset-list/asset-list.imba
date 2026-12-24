# All of the AssetList's styles: Spectrum's asset list CSS, copied into Imba by `bun run styles`,
# and the tag's own rules in the file's "Local styles" section.
import './asset-list.styles'
import { AssetListStore } from './asset-list.store'
import { connectStore } from '../../lib/store-tag'
import { Icon } from '../icon/icon'
import { uiIcon, uiIconBox } from '../../lib/ui-icons.generated'
import '../../lib/chevron.styles'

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
	# neither ticked nor clear: some of what this row holds is picked and some is not
	prop indeterminate = no
	prop disabled = no
	# not `open`: on a custom element that name is taken by the HTML attribute. Note that a bare
	# attribute in Imba — `<AssetListItem expanded>` — sets the string "expanded" rather than
	# true, so every flag here is read for truth, never written out with String().
	prop expanded = no

	get isFolder
		kind == 'folder'

	# Which of Spectrum's icons stands for what this row holds, when it has no picture.
	get thumbnailIcon
		return 'Folder' if isFolder
		return 'VolumeOne' if kind == 'sound'
		return 'Image' if kind == 'image'
		'FileText'

	def thumbnail
		if kind == 'image' and src
			<img.spectrum-AssetList-itemThumbnail src=src alt=''>
		else
			# No picture of its own: Spectrum's workflow icon for what the row holds.
			<Icon.spectrum-AssetList-itemThumbnail.spectrum-AssetList-itemThumbnailIcon
				name=thumbnailIcon
				size='M'
				decorative=yes
			>

	# `indeterminate` is a property of the input rather than an attribute of it, so there is
	# nowhere in the markup to put it and it is set once the row is drawn.
	def rendered
		$tick.indeterminate = !!indeterminate if $tick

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

	<self.spectrum-AssetList-itemHost>
		<div.spectrum-AssetList-item
			.is-branch=isFolder
			.is-selectable=selectable
			.is-selected=selected
			.is-indeterminate=indeterminate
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
				<label.spectrum-AssetList-itemSelector.spectrum-AssetList-itemTick>
					# the tick is beside the row's own words, but a screen reader reads a checkbox on its
					# own, so it says what it picks
					<input$tick type='checkbox' ariaLabel=label checked=selected disabled=disabled @click.stop @change=ticked>
			thumbnail!
			<span.spectrum-AssetList-itemLabel> label
			if isFolder
				<svg.spectrum-AssetList-itemChildIndicator.spectrum-AssetList-itemChevron.spectrum-Chevron.spectrum-Chevron--turns.spectrum-UIIcon.spectrum-UIIcon-ChevronRight100
					viewBox=uiIconBox('ChevronRight100')
					focusable='false'
					aria-hidden='true'
				>
					for part in uiIcon('ChevronRight100')
						<path d=part.d transform=part.transform
							.spectrum-UIIcon--medium=(part.scale == 'medium')
							.spectrum-UIIcon--large=(part.scale == 'large')
						>
		if isFolder
			# The children of a folder row: a list of their own, indented, and out of everyone's
			# way when the folder is shut. They slide, as an accordion's sections do — the
			# wrapper is a one-row grid going from 0fr to 1fr, which is the one way to animate
			# to a height nobody knows in advance. `hidden` cannot be used for that, so a shut
			# folder is `visibility: hidden` instead (asset-list.styles.imba).
			<div.spectrum-AssetList-itemChildrenWrap .is-open=expanded>
				<div.spectrum-AssetList-itemChildren role='group'>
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
	<self.spectrum-AssetList-host>
		<div.spectrum-AssetList role='tree' ariaLabel=store.accessibleLabel aria-multiselectable=(store.selectable ? 'true' : 'false')>
			<slot>

connectStore(AssetList, AssetListStore)
