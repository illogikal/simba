# All of the DropZone's styles: Spectrum's drop zone and illustrated message CSS, copied into
# Imba by `bun run styles`, and the tag's own rules in the file's "Local styles" section.
import './drop-zone.styles'
import { DropZoneStore } from './drop-zone.store'
import { connectStore } from '../../lib/store-tag'
import { IllustratedMessage } from '../illustrated-message/illustrated-message'
import { dragAllowed, partitionFiles } from '../../lib/accept'
import { CloseButton } from '../close-button/close-button'
import { Swatch } from '../swatch/swatch'

export * from './drop-zone.store'

# Spectrum drop zone: the dashed area a file is dragged onto.
#
#   <DropZone heading='Drag and drop your file' description='Or select a file' @change=take>
#   <DropZone accept='image/*' multiple>
#   <DropZone accept='.pdf,.docx' @refuse=warn @clear=forget>
#
# All of its data lives in a DropZoneStore (drop-zone.store.imba).
#
# `change` carries `{ files, name, count, added, removed }`: `files` is everything the zone is
# holding afterwards, `added` the ones that just arrived, and `removed` the one that just went.
# The store holds the real `File` objects, so a page can read them from it rather than keeping
# its own copy in step with the events.
#
# **One file is shown big; multiple are shown as what they are.** A zone taking a single file
# draws its picture across the zone, as Spectrum does. A zone taking multiple draws each picture
# as a swatch with a remove button on it, and lists everything that is not a picture underneath,
# in a box that scrolls once there are more than a few. `maxFiles` puts a ceiling on how many it
# will hold: past it the link for adding more stops working and further files are turned away
# with the ones that did not match `accept`.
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
		# A zone that takes multiple files keeps what it already has: the second lot is added to
		# the first rather than standing in for it, which is what "more than one" has to mean
		# once the zone is filled.
		const adding = store.multiple and store.filled
		# What it has room for. A file that does not fit is turned away exactly as one that does
		# not match `accept` is, so a reader hears one answer however the files failed to land.
		const room = adding ? store.roomFor(split.taken.length) : Math.min(split.taken.length, store.hasMax ? store.maxFiles : split.taken.length)
		const taken = split.taken.slice(0, room)
		const refused = [...split.refused, ...split.taken.slice(room)]
		# Whether they were turned away for being the wrong kind or because there was no room
		# for them decides what the zone says: "no more fit" is not "not that kind".
		const onlyFull = split.refused.length == 0
		if taken.length == 0
			store.refused(refused.length, onlyFull)
			emit('refuse', { files: refused, count: refused.length, full: onlyFull })
			return
		if adding
			store.addedTo(taken)
		else
			store.took(taken)
			showPicture(taken[0])
		sweepPictures!
		emit('change', { files: store.fileList, added: taken, removed: null, name: store.fileName, count: store.fileCount })
		# a drop of six pictures and a zip file is both things at once: six taken, one turned
		# away, and the page hears about each
		if refused.length
			store.refused(refused.length, onlyFull)
			emit('refuse', { files: refused, count: refused.length, full: onlyFull })

	# Takes one file back out. The picture made for it goes at the same time.
	def removeFile file
		const index = store.fileList.indexOf(file)
		return if index < 0
		store.removeAt(index)
		# the big picture belongs to the first file, so it goes when that one does
		dropPicture! if index == 0
		sweepPictures!
		emit('change', { files: store.fileList, added: [], removed: file, name: store.fileName, count: store.fileCount })

	# Takes back out what was put in. The object URL goes with it, so the picture is not still
	# pinned in memory after it has left the screen.
	def handleClear
		dropPicture!
		store.clear!
		dropPictures!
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

	# One picture per image in the zone, for the swatches. They are made as they are drawn and
	# kept by the file they belong to, so the same file is never given two; `sweepPictures`
	# revokes the ones whose file has gone, because an object URL pins the whole file in memory
	# until it is revoked and a zone used all morning would be holding every photo of the day.
	def pictureFor file
		return '' unless globalThis.URL and globalThis.URL.createObjectURL
		#pictures ||= new Map
		unless #pictures.has(file)
			#pictures.set(file, globalThis.URL.createObjectURL(file))
		#pictures.get(file)

	def sweepPictures
		return unless #pictures
		const held = store.fileList
		for file of Array.from(#pictures.keys!)
			unless held.indexOf(file) >= 0
				globalThis.URL.revokeObjectURL(#pictures.get(file))
				#pictures.delete(file)

	def dropPictures
		return unless #pictures
		for url of Array.from(#pictures.values!)
			globalThis.URL.revokeObjectURL(url)
		#pictures.clear!

	# The picture for a zone showing one file: whatever the first file is, if it is an image.
	# `preview` wins over it, because that one was set by the page.
	get bigPicture
		const first = store.fileList[0]
		return '' unless first and typeof first.type == 'string' and first.type.indexOf('image/') == 0
		pictureFor(first)

	# A page may set `files` itself, which no handler here hears about, so the pictures are put
	# right after every render as well.
	def rendered
		sweepPictures!
		nameInputs!

	# A file input is named by the <label> around it, which holds the description (or what the
	# page wrote inside the zone). A zone given only a heading has nothing in that label, and the
	# input had no name at all (axe: label). Then it is called by the heading, or "Choose a file".
	# Done after render, since the page's own words in the label are only there once it is drawn.
	def nameInputs
		return unless self.querySelectorAll
		for input in self.querySelectorAll('.spectrum-DropZone-input')
			const label = input.closest('label')
			const said = label ? label.textContent.trim! : ''
			if said
				input.removeAttribute('aria-label')
			else
				input.setAttribute('aria-label', store.heading or 'Choose a file')

	def unmount
		dropPicture!
		dropPictures!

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
							accept=(store.accept or '')
							multiple=store.multiple
							disabled=store.disabled
							@input=handleInput
						>
				# A filled zone hides the message (Spectrum turns it off with a mod hook), so
				# this is what stands in its place: the picture if there is one, and what came,
				# in the reader's own words rather than a tick that says nothing.
				if store.filled or store.showsPreview
					<div.spectrum-DropZone-taken>
						# One file is shown big. A zone holding multiple does not: they are all
						# below, each one its own size. The picture is the one a page set if it
						# set one, and otherwise the first file's, which is what keeps a zone
						# turned from multiple files back to one from showing nothing at all.
						if !store.multiple and (store.showsPreview or bigPicture)
							<img.spectrum-DropZone-thumb
								src=(store.preview or bigPicture)
								alt=store.previewLabel
								ariaHidden=(store.previewLabel ? null : 'true')
							>
						if store.filled and !store.showsGallery
							<p.spectrum-DropZone-filled title=store.fileName>
								store.fileCount > 1 ? "{store.fileName} +{store.fileCount - 1}" : store.fileName
						if store.showsGallery
							if store.images.length
								<div.spectrum-DropZone-gallery>
									for file of store.images
										<div.spectrum-DropZone-shot>
											<Swatch.spectrum-DropZone-swatch
												image=pictureFor(file)
												label=(file.name or '')
												size='L'
											>
											<CloseButton.spectrum-DropZone-drop
												size='S'
												label="{store.clearLabel} {file.name}"
												@click.stop=removeFile(file)
											>
							if store.others.length
								# Everything that is not a picture, by name. The box scrolls
								# rather than growing, so thirty files do not push the zone
								# off the page.
								<ul.spectrum-DropZone-files>
									for file of store.others
										<li.spectrum-DropZone-file>
											<span.spectrum-DropZone-fileName title=(file.name or '')> file.name
											<CloseButton.spectrum-DropZone-drop
												size='S'
												label="{store.clearLabel} {file.name}"
												@click.stop=removeFile(file)
											>
						if store.showsMore
							# The message holding the browse link is hidden once the zone is
							# filled, so this stands in for it: the same <label> around a real
							# file input, which the keyboard reaches like any other link.
							<label.spectrum-DropZone-pick.spectrum-DropZone-more
								.is-disabled=store.moreDisabled
								ariaDisabled=(store.moreDisabled ? 'true' : null)
							>
								store.moreLabel
								<input.spectrum-DropZone-input
									type='file'
									accept=(store.accept or '')
									multiple=store.multiple
									disabled=store.moreDisabled
									@input=handleInput
								>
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
					<p.spectrum-DropZone-refused role='status'> store.refusedMessage

connectStore(DropZone, DropZoneStore)
