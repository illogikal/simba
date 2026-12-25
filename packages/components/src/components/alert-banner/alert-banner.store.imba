import { types } from 'mobx-state-tree'
import { storeActions, storeFactory } from '../../lib/store-tag'

# Spectrum's alert banner comes in neutral, info and negative. `positive` and `warning` are
# simba's, on Spectrum's own positive and notice background colors.
export const ALERT_BANNER_VARIANTS = ['neutral', 'info', 'positive', 'warning', 'negative']

const ICONS = { info: 'InfoCircle', positive: 'CheckmarkCircle', warning: 'AlertTriangle', negative: 'AlertDiamond' }

# Everything an AlertBanner shows: a full-width bar across the top of a page or a panel that
# says something about the whole app, with perhaps one thing to do about it.
# `<AlertBanner variant='negative' text='Your session ends in 5 minutes.' actionLabel='Stay signed in'>`
export const AlertBannerStore = types.model('AlertBannerStore', {
	variant: types.optional(types.enumeration('AlertBannerVariant', ALERT_BANNER_VARIANTS), 'neutral')
	# The message. Children replace it.
	text: types.optional(types.string, '')
	# The one thing to do about it, as an outline button at the end. Empty is none.
	actionLabel: types.optional(types.string, '')
	# A close button after a divider. Off for a banner that must stay until its cause is gone.
	dismissable: types.optional(types.boolean, yes)
	closeLabel: types.optional(types.string, 'Close')
	open: types.optional(types.boolean, yes)
}).views(do(store)
	{
		get variantClass
			store.variant == 'neutral' ? '' : "spectrum-AlertBanner--{store.variant}"

		# Spectrum shows no mark on a neutral banner
		get icon
			ICONS[store.variant] or ''

		# The warning background is a light orange, so its words and buttons are black (8:1
		# against white text's 2.6:1); every other background takes white.
		get onLight
			store.variant == 'warning'

		# The outline button for this background: simba's static-white or static-black one
		get buttonVariant
			store.onLight ? 'dark' : 'light'

		get closeStatic
			store.onLight ? 'black' : 'white'

		# Something gone wrong is announced at once; anything else waits for a pause.
		get role
			store.variant == 'negative' ? 'alert' : 'status'
	}
).actions(do(store)
	{
		...storeActions(store)
		close: do store.open = no
	}
)

# An AlertBannerStore from loose values (invalid ones are dropped instead of throwing).
export const createAlertBannerStore = storeFactory(AlertBannerStore)
