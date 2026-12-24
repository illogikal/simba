import { types } from 'mobx-state-tree'
import { storeActions, storeFactory } from '../../lib/store-tag'
import { strings } from '../../lib/strings'
import { splitAccept } from '../../lib/accept'
import { ILLUSTRATIONS } from '../illustrated-message/illustrated-message.store'

# Everything a DropZone shows, the files included.
#
# A `File` is a browser object with no shape a store can describe, so the list is `frozen`:
# mobx-state-tree keeps it exactly as it was handed over, with the real `File` objects in it
# rather than a copy of some of their fields. Everything else about what the zone is holding —
# how many, what the first is called, which of them are pictures — is read from that list, so
# there is one answer to "what is in here" and not three that can disagree.
export const DropZoneStore = types.model('DropZoneStore', {
	# the drawing above the words. 'none' leaves it to the `illustration` slot.
	illustration: types.optional(types.enumeration('Illustration', ILLUSTRATIONS), 'upload')
	# the words in the middle, above the link
	heading: types.optional(types.string, '')
	# the line under them, where the "select a file" link sits
	description: types.optional(types.string, '')
	# What the zone will take, written the way `<input type='file' accept>` takes it:
	# 'image/*', '.pdf,.docx', 'text/csv'. The browser applies this to the file picker by
	# itself; the tag applies it to drops, which the browser does not filter at all.
	accept: types.optional(types.string, '')
	multiple: types.optional(types.boolean, no)
	disabled: types.optional(types.boolean, no)
	# True while something is being dragged over it. The tag sets this from the drag events;
	# a page can set it too, for a zone that lights up because a drag started somewhere else.
	dragged: types.optional(types.boolean, no)
	# What the zone is holding. A page may set this to start a zone off with files already in
	# it; the tag writes it on every drop, pick and removal.
	files: types.optional(types.array(types.frozen()), []) # type: File[]
	# How many files a zone that takes multiple will hold at once. 0 is no limit. Anything over
	# the limit is turned away the same way a file that does not match `accept` is.
	maxFiles: types.optional(types.number, 0)
	# A picture's URL, so a dropped photo is shown rather than named. It is usually an object
	# URL the tag made and will revoke, but a page can set a URL of its own — an image already
	# uploaded, say — and the zone draws it the same way.
	preview: types.optional(types.string, '')
	# What a reader who cannot see the picture is told it is. Left empty, the thumbnail is
	# decorative: the file's name is written beside it either way, so a screen reader that
	# read both would hear the same thing twice.
	previewLabel: types.optional(types.string, '')
	# A button that takes the dropped file back out again. On by default: a zone you can put
	# something into and not take out leaves the reader reloading the page.
	clearable: types.optional(types.boolean, yes)
	clearLabel: types.optional(types.string, do strings.clear)
	# What the link for adding more files is called, on a zone that takes multiple of them.
	moreLabel: types.optional(types.string, do strings.addMore)
	# How many of the last drop were turned away for not matching `accept`, and what the zone
	# says about it. The count is cleared by the next drop that is taken, so the warning does
	# not outlive what it is about.
	refusedCount: types.optional(types.number, 0)
	refusedText: types.optional(types.string, do strings.rejected)
	# True when what was turned away was turned away only because the zone is full, which is a
	# different thing to say: nothing is wrong with the files.
	refusedFull: types.optional(types.boolean, no)
	fullText: types.optional(types.string, do strings.full)
}).views(do(store)
	{
		# `files` is frozen, so it is whatever was put there: a page handing over a `FileList`
		# rather than an array should still get a list back out.
		get fileList # type: File[]
			const held = store.files
			return [] unless held and held.length
			Array.isArray(held) ? held : Array.from(held)

		get fileCount
			store.fileList.length

		get fileName
			store.fileCount ? (store.fileList[0].name or '') : ''

		get filled
			store.fileCount > 0

		# The pictures, which are shown, and everything else, which is listed. A file with no
		# type at all is not a picture as far as this is concerned.
		get images # type: File[]
			store.fileList.filter do(file)
				typeof file.type == 'string' and file.type.indexOf('image/') == 0

		get others # type: File[]
			store.fileList.filter do(file)
				!(typeof file.type == 'string' and file.type.indexOf('image/') == 0)

		# A zone that takes multiple files shows them all; one that takes a single file shows
		# that one big, which is what `preview` is for.
		get showsGallery
			store.multiple and store.filled

		get hasMax
			store.multiple and store.maxFiles > 0

		get atMax
			store.hasMax and store.fileCount >= store.maxFiles

		# How many more it will take. No limit reads as "as many as were offered", which is
		# what the caller passes in.
		roomFor: do(offered)
			return offered unless store.hasMax
			Math.max(0, store.maxFiles - store.fileCount)
		# type: (offered: number) => number

		get showsPreview
			!!store.preview

		# the rules in `accept`, which is also how the tag decides whether a drop is allowed
		get acceptRules
			splitAccept(store.accept)

		get filters
			store.acceptRules.length > 0

		get showsRefused
			store.refusedCount > 0

		get refusedMessage
			store.refusedFull ? store.fullText : store.refusedText

		# A clear button is only worth drawing once there is something to clear, and never on a
		# zone that is out of use.
		get showsClear
			store.clearable and !store.disabled and (store.filled or store.showsPreview)

		# A filled zone has hidden the message its browse link lives in, so a zone that takes
		# multiple files shows a link of its own for the ones after the first.
		get showsMore
			store.multiple and !store.disabled and store.filled

		# The link for adding more stays where it is once the zone is full, and stops working.
		# Taking it away as the last file lands moves everything underneath it.
		get moreDisabled
			store.disabled or store.atMax

		# `aria-disabled` rather than `disabled`: the zone is a region, not a control, so there
		# is nothing for the browser to disable — it is the drag handlers that stop.
		get ariaDisabled
			store.disabled ? 'true' : null
	}
).actions(do(store)
	{
		...storeActions(store)

		setDragged: do(dragged)
			store.dragged = store.disabled ? no : !!dragged

		# What came out of a drop or a file input, as much of it as belongs on screen. The
		# picture itself is the tag's business — it is the one that can make and revoke an
		# object URL — so `preview` is set separately, by `show`.
		# Adds to what is already there rather than standing in for it, which is what a zone that
		# takes multiple files does with the second drop and every one after it.
		addedTo: do(files)
			return unless files and files.length
			store.files = [...store.fileList, ...Array.from(files)]
			store.refusedCount = 0
			store.refusedFull = no
		# type: (files: File[]) => unknown
		took: do(files)
			store.dragged = no
			store.refusedCount = 0
			store.refusedFull = no
			store.files = files and files.length ? Array.from(files) : []
		# type: (files: File[]) => unknown

		# Takes one file back out, by its place in the list. The tag revokes whatever picture
		# it had made for it.
		removeAt: do(index)
			const held = store.fileList
			return unless index >= 0 and index < held.length
			store.files = held.filter(do(file, at) at != index)
			store.refusedCount = 0
			store.refusedFull = no
		# type: (index: number) => unknown

		# Something was dropped that `accept` does not allow. This is said rather than ignored:
		# a zone that quietly does nothing reads as a zone that is broken.
		refused: do(count = 1, full = no)
			store.dragged = no
			store.refusedCount = count > 0 ? count : 0
			store.refusedFull = !!full
		# type: (count?: number, full?: boolean) => unknown

		show: do(url, label = '')
			store.preview = url or ''
			store.previewLabel = store.preview ? label : ''

		clear: do
			store.files = []
			store.refusedFull = no
			store.preview = ''
			store.previewLabel = ''
			store.refusedCount = 0
			store.dragged = no
	}
)

# A DropZoneStore from loose values (invalid ones are dropped instead of throwing).
export const createDropZoneStore = storeFactory(DropZoneStore)
