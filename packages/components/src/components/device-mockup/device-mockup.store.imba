import { types } from 'mobx-state-tree'
import { storeActions, storeFactory } from '../../lib/store-tag'

export const DEVICE_MOCKUP_KINDS = ['browser', 'phone', 'both']

# Everything a DeviceMockup shows. The pictures are URLs; with none, the frames are empty and
# whatever is slotted into them is what the device shows.
export const DeviceMockupStore = types.model('DeviceMockupStore', {
	kind: types.optional(types.enumeration('DeviceMockupKind', DEVICE_MOCKUP_KINDS), 'browser')
	# the screenshot inside the browser window
	screen: types.optional(types.string, '')
	# the screenshot inside the phone
	phoneScreen: types.optional(types.string, '')
	# what the browser's address bar reads
	url: types.optional(types.string, '')
	# what a screen reader is told the screenshots show
	alt: types.optional(types.string, '')
	shadow: types.optional(types.boolean, yes)
	wide: types.optional(types.boolean, no)
}).views(do(store)
	{
		get showsBrowser
			store.kind == 'browser' or store.kind == 'both'

		get showsPhone
			store.kind == 'phone' or store.kind == 'both'

		# the two together are a scene, with the phone laid over the corner of the window
		get isScene
			store.kind == 'both'

		get browserAlt
			store.alt or ''

		# A picture with no description of its own is decoration around the real content, so it
		# is hidden from screen readers rather than read out as "image".
		get decorative
			!store.alt
	}
).actions(do(store)
	{
		...storeActions(store)
	}
)

# A DeviceMockupStore from loose values (invalid ones are dropped instead of throwing).
export const createDeviceMockupStore = storeFactory(DeviceMockupStore)
