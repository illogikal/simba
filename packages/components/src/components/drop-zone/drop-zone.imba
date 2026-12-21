# All of the DropZone's styles: Spectrum's drop zone and illustrated message CSS, copied into
# Imba by `bun run styles`, and the tag's own rules in the file's "Local styles" section.
import './drop-zone.styles'
import { DropZoneStore } from './drop-zone.store'
import { connectStore } from '../../lib/store-tag'
import { IllustratedMessage } from '../illustrated-message/illustrated-message'
import { dragAllowed, partitionFiles } from '../../lib/accept'
import { CloseButton } from '../close-button/close-button'

export * from './drop-zone.store'

# Spectrum drop zone: the dashed area a file is dragged onto.
#
#   <DropZone heading='Drag and drop your file' description='Or select a file' @change=take>
#   <DropZone accept='image/*' multiple>
#   <DropZone accept='.pdf,.docx' @refuse=warn @clear=forget>
#
# All of its data lives in a DropZoneStore (drop-zone.store.imba).
#
# `change` carries `{ files, name, count }` — `files` being the browser's own `FileList`,
# because a page taking an upload wants the real thing. The store keeps only what is drawn:
# how many arrived and what the first is called.
#
# **`accept` is applied to drops too.** The browser applies it to the file picker and to
# nothing else: anything at all can be dragged onto a page, so a zone that says "images only"
# takes a zip file unless it looks. Files that do not match are left out of `change` and
# reported as `refuse` — `{ files, count }` — and the zone says so, rather than doing nothing
# and reading as broken. See lib/accept.ts for how the rules are matched.
#
# **It is a drop target and a file input at once.** A drag is not something every reader can
# do, so the same zone holds a real `<input type='file'>` behind its link: the pointer can
# drop, the keyboard can tab to the link and press Enter, and both arrive at the same handler.
# A drop zone with no input is a drop zone most people cannot use.
export tag DropZone
	# Dragging over a child fires `dragleave` on the way, so the count tracks how many nested
	# enters are outstanding and only drops the highlight when the last one leaves. Without
	# it the zone flickers as the pointer crosses the heading.
	#depth = 0

	def handleDragenter e
		return if store.disabled
		e.preventDefault!
		#depth += 1
		store.setDragged(yes)

	def handleDragover e
		return if store.disabled
		# saying "yes, you may drop here" is exactly what preventing this event means
		e.preventDefault!
		# While a drag is in flight the browser hands over the *types* of what is being
		# dragged but not the names, so an extension rule has nothing to read yet and only a
		# type rule can speak. When every item is a type the zone does not take, the cursor is
		# told to show "no" — the drop is still checked properly when it lands.
		return unless e.dataTransfer and store.filters
		e.dataTransfer.dropEffect = dragAllowed(draggedTypes(e.dataTransfer), store.accept) ? 'copy' : 'none'

	# The types of what is being dragged, as far as the browser will say before it lands.
	def draggedTypes dataTransfer
		const items = dataTransfer.items
		return [] unless items and items.length
		Array.from(items).filter(do(item) item.kind == 'file').map(do(item) item.type or '')

	def handleDragleave
		return if store.disabled
		#depth -= 1 if #depth > 0
		store.setDragged(no) if #depth == 0

	def handleDrop e
		return if store.disabled
		e.preventDefault!
		#depth = 0
		take(e.dataTransfer and e.dataTransfer.files)

	def handleInput e
		take(e.target.files)
		# so that choosing the same file twice in a row is still two events
		e.target.value = ''

	def take files
		return unless files and files.length
		# `multiple` is applied here as well as on the input, because a drop ignores it too
		const split = partitionFiles(files, store.accept, store.multiple)
		if split.taken.length == 0
			store.refused(split.refused.length)
			emit('refuse', { files: split.refused, count: split.refused.length })
			return
		store.took(split.taken)
		showPicture(split.taken[0])
		emit('change', { files: split.taken, name: store.fileName, count: store.fileCount })
		# a drop of six pictures and a zip file is both things at once: six taken, one turned
		# away, and the page hears about each
		if split.refused.length
			emit('refuse', { files: split.refused, count: split.refused.length })

	# Takes back out what was put in. The object URL goes with it, so the picture is not still
	# pinned in memory after it has left the screen.
	def handleClear
		dropPicture!
		store.clear!
		emit('clear')

	# A dropped photo is worth seeing, so an image file is drawn rather than named. The URL
	# is made here and not in the store, because whoever makes an object URL has to revoke it:
	# it pins the whole file in memory until it does, and a zone used a dozen times would be
	# holding a dozen photos. The old one goes before the new one is made, and the last one
	# goes when the tag is unmounted.
	#
	# A page that sets `preview` itself keeps its own URL: `dropPicture` only revokes URLs
	# this tag made.
	def showPicture file
		dropPicture!
		return unless file and typeof file.type == 'string' and file.type.indexOf('image/') == 0
		return unless globalThis.URL and globalThis.URL.createObjectURL
		#objectUrl = globalThis.URL.createObjectURL(file)
		store.show(#objectUrl, file.name or '')

	def dropPicture
		return unless #objectUrl
		globalThis.URL.revokeObjectURL(#objectUrl)
		store.show('') if store.preview == #objectUrl
		#objectUrl = null

	def unmount
		dropPicture!

	def render
		<self.spectrum-DropZone-host>
			<div.spectrum-DropZone.spectrum-DropZone-area
				.is-dragged=store.dragged
				.is-filled=store.filled
				.spectrum-DropZone-host--disabled=store.disabled
				role='region'
				ariaDisabled=store.ariaDisabled
				ariaLabel=(store.heading or null)
				@dragenter=handleDragenter
				@dragover=handleDragover
				@dragleave=handleDragleave
				@drop=handleDrop
			>
				# Spectrum's own markup: the illustrated message is a child of the zone itself,
				# so this is an <IllustratedMessage>, which brings that CSS with it.
				# `.spectrum-DropZone-content` is something else — the "drop to replace" overlay
				# the zone shows only once it is filled and a second file is dragged over it.
				<IllustratedMessage.spectrum-DropZone-message
					heading=store.heading
					illustration=store.illustration
				>
					<slot name='illustration' slot='illustration'>
					# The link is a <label> around a real file input: pressing it opens the
					# file picker, and the input stays in the page for the keyboard rather
					# than being replaced by a click handler that only a pointer can reach.
					<label.spectrum-DropZone-pick>
						<slot> store.description
						<input.spectrum-DropZone-input
							type='file'
							accept=(store.accept or null)
							multiple=store.multiple
							disabled=store.disabled
							@input=handleInput
						>
				# A filled zone hides the message (Spectrum turns it off with a mod hook), so
				# this is what stands in its place: the picture if there is one, and what came,
				# in the reader's own words rather than a tick that says nothing.
				if store.filled or store.showsPreview
					<div.spectrum-DropZone-taken>
						if store.showsPreview
							<img.spectrum-DropZone-thumb
								src=store.preview
								alt=store.previewLabel
								ariaHidden=(store.previewLabel ? null : 'true')
							>
						if store.filled
							<p.spectrum-DropZone-filled>
								store.fileCount > 1 ? "{store.fileName} +{store.fileCount - 1}" : store.fileName
						if store.showsClear
							<CloseButton.spectrum-DropZone-clear
								size='M'
								label=store.clearLabel
								@click.stop=handleClear
							>
				# What was turned away, and why. It is `role='status'` so a reader who dropped
				# the wrong thing is told, rather than wondering why the zone did nothing — and
				# `status` rather than `alert`, since nothing has gone wrong that they need to
				# stop for.
				if store.showsRefused
					<p.spectrum-DropZone-refused role='status'> store.refusedText

connectStore(DropZone, DropZoneStore)
