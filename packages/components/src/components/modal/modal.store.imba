import { types } from 'mobx-state-tree'
import { storeActions, storeFactory } from '../../lib/store-tag'

# How much of the window the box takes. The first three are a box in the middle of a dimmed
# page; the last two fill the window, with 'fullscreenTakeover' leaving no page showing at all.
export const MODAL_SIZES = ['S', 'M', 'L', 'fullscreen', 'fullscreenTakeover']

# Everything a Modal shows. Add a field per attribute; `<Modal size='L'>` sets it.
export const ModalStore = types.model('ModalStore', {
	open: types.optional(types.boolean, no)
	size: types.optional(types.enumeration('ModalSize', MODAL_SIZES), 'M')
	# What the box is called, for a screen reader. A modal holds content of your own, so
	# nothing else in it can be relied on to name it.
	label: types.optional(types.string, '')
	# a press on the dimmed page behind closes it
	dismissable: types.optional(types.boolean, no)
	# Escape closes it. Off for something that has to be answered one way or the other.
	dismissOnEscape: types.optional(types.boolean, yes)
	# on a phone-sized window, fill the screen rather than floating in the middle of it
	responsive: types.optional(types.boolean, no)
}).views(do(store)
	{
		get sizeClass
			switch store.size
				when 'fullscreen' then 'spectrum-Modal--fullscreen'
				when 'fullscreenTakeover' then 'spectrum-Modal--fullscreenTakeover'
				else ''

		get fillsWindow
			store.size == 'fullscreen' or store.size == 'fullscreenTakeover'

		# the box's own width, for the three that are a box rather than the whole window
		get widthClass
			store.fillsWindow ? '' : "spectrum-Modal-host--size{store.size}"
	}
).actions(do(store)
	{
		...storeActions(store)

		def show
			store.open = yes

		def hide
			store.open = no

		def toggle
			store.open = !store.open
	}
)

# A ModalStore from loose values (invalid ones are dropped instead of throwing).
export const createModalStore = storeFactory(ModalStore)
