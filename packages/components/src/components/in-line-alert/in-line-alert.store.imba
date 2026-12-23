import { types } from 'mobx-state-tree'
import { storeActions, storeFactory } from '../../lib/store-tag'
import { strings } from '../../lib/strings'

# What the alert is about. 'neutral' is Spectrum's plain one, with no color and no icon.
export const IN_LINE_ALERT_VARIANTS = ['neutral', 'info', 'positive', 'notice', 'negative']

# How a screen reader is told about it. 'none' is right for an alert that is on the page from
# the start; the other two are for one that appears in answer to something the person did —
# 'assertive' interrupts, so it is for the ones that stop the person getting any further.
export const IN_LINE_ALERT_LIVE = ['none', 'polite', 'assertive']

# The S2 workflow icon for each variant. Neutral has none: Spectrum draws it without one.
export const IN_LINE_ALERT_ICONS = {
	neutral: ''
	info: 'InfoCircle'
	positive: 'CheckmarkCircle'
	notice: 'AlertTriangle'
	negative: 'AlertDiamond'
}

# Everything an InLineAlert shows. Add a field per attribute;
# `<InLineAlert variant='negative'>` sets it.
export const InLineAlertStore = types.model('InLineAlertStore', {
	header: types.optional(types.string, '')
	content: types.optional(types.string, '')
	variant: types.optional(types.enumeration('InLineAlertVariant', IN_LINE_ALERT_VARIANTS), 'neutral')
	live: types.optional(types.enumeration('InLineAlertLive', IN_LINE_ALERT_LIVE), 'none')
	# draws a button under the words that takes the alert off the page
	dismissible: types.optional(types.boolean, no)
	dismissLabel: types.optional(types.string, do strings.dismiss)
	# set by `dismiss`; the alert draws nothing while it is off
	dismissed: types.optional(types.boolean, no)
	# A color of the page's own, in place of the variant's. It is written inline as the very
	# mod hook the variant already reads, so it outranks the stylesheet without a class of its own.
	ownColor: types.optional(types.string, '')
}).views(do(store)
	{
		get ownColorStyle
			return '' unless store.ownColor
			let out = "--mod-inlinealert-border-and-icon-color: {store.ownColor}"
			out += "; --mod-inlinealert-border-and-icon-color-{store.variant}: {store.ownColor}" unless store.variant == 'neutral'
			out

		get variantClass
			store.variant == 'neutral' ? '' : "spectrum-InLineAlert--{store.variant}"

		get icon
			IN_LINE_ALERT_ICONS[store.variant] or ''

		get showsIcon
			!!store.icon

		# 'alert' interrupts whatever is being read; 'status' waits for a gap. Neither is set
		# on an alert that was there before the page was read, which needs no announcement.
		get role
			switch store.live
				when 'assertive' then 'alert'
				when 'polite' then 'status'
				else null

		get showsFooter
			store.dismissible

		get isOpen
			!store.dismissed
	}
).actions(do(store)
	{
		...storeActions(store)

		def dismiss
			store.dismissed = yes

		def show
			store.dismissed = no
	}
)

# An InLineAlertStore from loose values (invalid ones are dropped instead of throwing).
export const createInLineAlertStore = storeFactory(InLineAlertStore)
