import { types } from 'mobx-state-tree'
import { storeActions, storeFactory } from '../../lib/store-tag'

# Everything an ActionBar shows. Add a field per attribute; `<ActionBar open>` sets it.
# The buttons it offers are its children — see action-bar.imba.
export const ActionBarStore = types.model('ActionBarStore', {
	# The bar is in the page the whole time and slides in when something is selected, so that it
	# can animate rather than appear. Closed, it is nothing: no height, and nothing to click.
	open: types.optional(types.boolean, no)
	# What is selected, in words: "2 selected". The app counts, the bar shows.
	selection: types.optional(types.string, '')
	# The accessible name of the bar as a region. Without one it falls back to the selection
	# text, which is better than nothing but changes as the count does.
	label: types.optional(types.string, '')
	closeLabel: types.optional(types.string, 'Close')
	# A darker bar, for when it sits over content rather than under it.
	emphasized: types.optional(types.boolean, no)
	# Sticks to the bottom of its container as the page scrolls.
	sticky: types.optional(types.boolean, no)
	# Fixed to the viewport instead of the container.
	fixed: types.optional(types.boolean, no)
	# Fills the width it is given instead of keeping the bar's own maximum width.
	flexible: types.optional(types.boolean, no)
}).views(do(store)
	{
		get barClass
			const parts = []
			parts.push('spectrum-ActionBar--emphasized') if store.emphasized
			parts.push('spectrum-ActionBar--sticky') if store.sticky
			parts.push('spectrum-ActionBar--fixed') if store.fixed
			parts.push('spectrum-ActionBar--flexible') if store.flexible
			parts.join(' ')

		get accessibleLabel
			store.label or store.selection or null

		# Closed, the bar is out of the way for everyone: a screen reader skips it and Tab does
		# not stop in it. Its CSS already takes the height and the opacity away.
		get hidden
			!store.open
	}
).actions(do(store)
	{
		...storeActions(store)

		def show label = ''
			store.selection = label if label
			store.open = yes

		def hide
			store.open = no
	}
)

# An ActionBarStore from loose values (invalid ones are dropped instead of throwing).
export const createActionBarStore = storeFactory(ActionBarStore)
