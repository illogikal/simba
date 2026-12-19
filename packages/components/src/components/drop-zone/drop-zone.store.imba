import { types } from 'mobx-state-tree'
import { storeActions, storeFactory } from '../../lib/store-tag'
import { strings } from '../../lib/strings'
import { splitAccept } from '../../lib/accept'
import { ILLUSTRATIONS } from '../illustrated-message/illustrated-message.store'

# Everything a DropZone shows.
#
# The files themselves are not kept here. A `File` is a browser object with no shape a store
# can describe, and a page that takes a drop wants the real thing rather than a copy of some
# of its fields — so the drop is reported as an event carrying the `FileList`, and what the
# store holds is what is on screen: how many came, and what the one file is called.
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
	# What has been taken: how many, and the first one's name. Spectrum calls a zone that has
	# something in it `is-filled`, and draws it differently.
	fileCount: types.optional(types.number, 0)
	fileName: types.optional(types.string, '')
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
	# How many of the last drop were turned away for not matching `accept`, and what the zone
	# says about it. The count is cleared by the next drop that is taken, so the warning does
	# not outlive what it is about.
	refusedCount: types.optional(types.number, 0)
	refusedText: types.optional(types.string, do strings.rejected)
}).views(do(store)
	{
		get filled
			store.fileCount > 0

		get showsPreview
			!!store.preview

		# the rules in `accept`, which is also how the tag decides whether a drop is allowed
		get acceptRules
			splitAccept(store.accept)

		get filters
			store.acceptRules.length > 0

		get showsRefused
			store.refusedCount > 0

		# A clear button is only worth drawing once there is something to clear, and never on a
		# zone that is out of use.
		get showsClear
			store.clearable and !store.disabled and (store.filled or store.showsPreview)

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
		took: do(files)
			store.dragged = no
			store.refusedCount = 0
			store.fileCount = files and files.length ? files.length : 0
			store.fileName = store.fileCount ? (files[0].name or '') : ''

		# Something was dropped that `accept` does not allow. This is said rather than ignored:
		# a zone that quietly does nothing reads as a zone that is broken.
		refused: do(count = 1)
			store.dragged = no
			store.refusedCount = count > 0 ? count : 0

		show: do(url, label = '')
			store.preview = url or ''
			store.previewLabel = store.preview ? label : ''

		clear: do
			store.fileCount = 0
			store.fileName = ''
			store.preview = ''
			store.previewLabel = ''
			store.refusedCount = 0
			store.dragged = no
	}
)

# A DropZoneStore from loose values (invalid ones are dropped instead of throwing).
export const createDropZoneStore = storeFactory(DropZoneStore)
