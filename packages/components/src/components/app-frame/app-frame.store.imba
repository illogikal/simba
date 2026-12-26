import { types } from 'mobx-state-tree'
import { storeActions, storeFactory } from '../../lib/store-tag'
import { lengthField } from '../../lib/layout'

# Everything an AppFrame is: the shell of an app, with a header, a navigation, the page, and
# room for an aside and a footer. Its parts are its slots; these are how it holds them.
export const AppFrameStore = types.model('AppFrameStore', {
	# the header stays at the top while the page scrolls under it, and the navigation stays beside
	# the page, scrolling on its own when it is longer than the window
	stickyHeader: types.optional(types.boolean, yes)
	# how wide the navigation is beside the page: any CSS length, or pixels
	navWidth: lengthField('AppFrameNavWidth', '220')
	# how wide the aside is, when there is one
	asideWidth: lengthField('AppFrameAsideWidth', '280')
	# Below this width — the frame's own — the navigation leaves the side of the page and becomes
	# a panel that slides in from the start, opened by a menu button in the header. Empty: never.
	narrowAt: lengthField('AppFrameNarrowAt', '760')
	# the panel is open (narrow only)
	navOpen: types.optional(types.boolean, no)
	# Fills what holds it rather than the window: an app shown inside a page (a preview, a demo
	# of a screen). The narrow panel then slides over the frame, not over the whole window.
	contained: types.optional(types.boolean, no)
	# what the navigation is called, read out as its landmark's name
	navLabel: types.optional(types.string, 'Navigation')
	# what the menu button that opens it says
	menuLabel: types.optional(types.string, 'Menu')
}).actions(do(store)
	{
		...storeActions(store)
		toggleNav: do store.navOpen = !store.navOpen
	}
)

# An AppFrameStore from loose values (invalid ones are dropped instead of throwing).
export const createAppFrameStore = storeFactory(AppFrameStore)
