import { types } from 'mobx-state-tree'
import { storeActions, storeFactory } from '../../lib/store-tag'

export const STATUS_LIGHT_SIZES = ['S', 'M', 'L', 'XL']

# The five that carry meaning: a reader is meant to take "negative" as bad news, not as red.
# `info` and `neutral` are Spectrum's own names for the quiet two.
export const STATUS_LIGHT_SEMANTIC_VARIANTS = ['accent', 'info', 'neutral', 'positive', 'notice', 'negative']

# The rest are colors and mean nothing on their own: use them to tell one kind of thing from
# another — a build queue's agents, a team's projects.
export const STATUS_LIGHT_COLOR_VARIANTS = [
	'gray'
	'red'
	'orange'
	'yellow'
	'chartreuse'
	'celery'
	'green'
	'seafoam'
	'cyan'
	'blue'
	'indigo'
	'purple'
	'fuchsia'
	'magenta'
]

export const STATUS_LIGHT_VARIANTS = STATUS_LIGHT_SEMANTIC_VARIANTS.concat(STATUS_LIGHT_COLOR_VARIANTS)

# Everything a StatusLight shows: a dot and the words beside it. The words are the status —
# the dot's color only repeats them, which is why there is no form of this without a label.
export const StatusLightStore = types.model('StatusLightStore', {
	label: types.optional(types.string, '')
	variant: types.optional(types.enumeration('StatusLightVariant', STATUS_LIGHT_VARIANTS), 'neutral')
	size: types.optional(types.enumeration('StatusLightSize', STATUS_LIGHT_SIZES), 'M')
	disabled: types.optional(types.boolean, no)
	# The status changes while the page is open — a build going from running to done — so a
	# reader who is not looking at it is told. Off for a light that is simply part of the page.
	live: types.optional(types.boolean, no)
	# A color of the page's own, in place of the variant's. It is written inline as the very
	# mod hook the variant already reads, so it outranks the stylesheet without a class of its own.
	ownColor: types.optional(types.string, '')
}).views(do(store)
	{
		get ownColorStyle
			return '' unless store.ownColor
			const family = store.isSemantic ? 'semantic' : 'nonsemantic'
			"--mod-statuslight-{family}-{store.variant}-color: {store.ownColor}"

		get sizeClass
			"spectrum-StatusLight--size{store.size}"

		get variantClass
			"spectrum-StatusLight--{store.variant}"

		# whether the color is one that means something, or one that only tells things apart
		get isSemantic
			STATUS_LIGHT_SEMANTIC_VARIANTS.indexOf(store.variant) >= 0

		# A status that changes under the reader is announced; one that is just part of the
		# page is not, or every light on a dashboard would talk at once.
		get ariaLive
			store.live ? 'polite' : null # type: string | null
	}
).actions(do(store)
	{
		...storeActions(store)
	}
)

# A StatusLightStore from loose values (invalid ones are dropped instead of throwing).
export const createStatusLightStore = storeFactory(StatusLightStore)
