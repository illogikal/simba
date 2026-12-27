import { types } from 'mobx-state-tree'
import { storeActions, storeFactory } from '../../lib/store-tag'
import { strings } from '../../lib/strings'

# How much of the screen it takes. The first three are a box in the middle; `fullscreen` fills
# the window with a margin around it, and `fullscreenTakeover` fills it to the edges, which is
# what a small screen wants for anything with more than a sentence in it.
export const DIALOG_SIZES = ['S', 'M', 'L', 'fullscreen', 'fullscreenTakeover']

# Everything a Dialog shows.
export const DialogStore = types.model('DialogStore', {
	open: types.optional(types.boolean, no)
	size: types.optional(types.enumeration('DialogSize', DIALOG_SIZES), 'M')
	heading: types.optional(types.string, '')
	# a line beside the heading — a date, a count, a status
	header: types.optional(types.string, '')
	# the words themselves, for a dialog that is only a sentence; anything richer goes in the
	# tag's slot instead
	content: types.optional(types.string, '')
	# a line at the bottom left, beside the buttons: a checkbox's words, a note about what the
	# buttons will do
	footer: types.optional(types.string, '')
	# a cross in the top corner. A dialog that asks a question should not have one — there is
	# no answer in closing it — so this is off by default.
	dismissable: types.optional(types.boolean, no)
	# Spectrum draws a rule under the heading; a short dialog reads better without it
	divider: types.optional(types.boolean, yes)
	# Whether the rest of the page is inert while it is open, and the press outside is ignored.
	# A dialog that asks a question is modal; one that merely tells you something need not be.
	modal: types.optional(types.boolean, yes)
	# Esc closes it. Off for a dialog that must be answered — but then say so in the dialog,
	# because a reader who presses Esc and nothing happens is a reader who is stuck.
	dismissOnEscape: types.optional(types.boolean, yes)
	label: types.optional(types.string, '')
	# what the cross is called; `setStrings` translates it for a whole app at once
	closeLabel: types.optional(types.string, do strings.close)
}).views(do(store)
	{
		get sizeClass
			switch store.size
				when 'fullscreen' then 'spectrum-Dialog--fullscreen'
				when 'fullscreenTakeover' then 'spectrum-Dialog--fullscreenTakeover'
				when 'M' then ''
				else "spectrum-Dialog--size{store.size}"

		# a dialog that fills the screen has no room to be dismissed by a cross in a corner of
		# a box, and Spectrum does not draw one there
		get showsClose
			store.dismissable and store.size != 'fullscreenTakeover'

		get showsDivider
			store.divider and !!store.heading

		# What a reader is told the dialog is. Its heading is the natural answer; `label` is
		# for a dialog that has no heading, or whose heading does not say enough on its own.
		get accessibleLabel
			store.label or store.heading
	}
).actions(do(store)
	{
		...storeActions(store)

		show: do
			store.open = yes

		hide: do
			store.open = no

		toggle: do
			store.open = !store.open
	}
)

# A DialogStore from loose values (invalid ones are dropped instead of throwing).
export const createDialogStore = storeFactory(DialogStore)
