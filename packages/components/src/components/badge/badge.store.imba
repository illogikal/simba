import { types } from 'mobx-state-tree'
import { storeActions, storeFactory } from '../../lib/store-tag'

export const BADGE_SIZES = ['S', 'M', 'L', 'XL']

# The six that carry meaning: a reader is meant to take "negative" as bad news, not as red.
export const BADGE_SEMANTIC_VARIANTS = ['accent', 'informative', 'neutral', 'positive', 'notice', 'negative']

# The rest are colors and mean nothing on their own: use them to tell categories apart.
export const BADGE_COLOR_VARIANTS = [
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

export const BADGE_VARIANTS = BADGE_SEMANTIC_VARIANTS.concat(BADGE_COLOR_VARIANTS)

# Pinned to a corner of whatever contains it; '' is a badge that sits in the text flow.
export const BADGE_FIXED = ['none', 'block-start', 'block-end', 'inline-start', 'inline-end']

# Everything a Badge shows. `<Badge variant='positive' icon='Checkmark'> "Shipped"`
export const BadgeStore = types.model('BadgeStore', {
	size: types.optional(types.enumeration('BadgeSize', BADGE_SIZES), 'M')
	variant: types.optional(types.enumeration('BadgeVariant', BADGE_VARIANTS), 'neutral')
	label: types.optional(types.string, '')
	# a workflow icon name, as the Icon component takes it
	icon: types.optional(types.string, '')
	# icon-only: the label stays as the accessible name, as on Button
	hideLabel: types.optional(types.boolean, no)
	# where it is pinned, for a badge over a card or an image
	fixed: types.optional(types.enumeration('BadgeFixed', BADGE_FIXED), 'none')
	# A color of the page's own, in place of the variant's. It is written inline as the very
	# mod hook the variant already reads, so it outranks the stylesheet without a class of its own.
	ownColor: types.optional(types.string, '')
}).views(do(store)
	{
		get ownColorStyle
			return '' unless store.ownColor
			const slot = store.variant == 'neutral' ? 'default' : store.variant
			"--mod-badge-background-color-{slot}: {store.ownColor}"

		get sizeClass
			"spectrum-Badge--size{store.size}"

		get variantClass
			"spectrum-Badge--{store.variant}"

		get fixedClass
			store.fixed == 'none' ? '' : "spectrum-Badge--fixed-{store.fixed}"

		# Spectrum gives an icon without a label its own class, which drops the gap.
		# Compared, not `and`-ed: `store.icon and …` would hand back '' rather than false,
		# and the generated types would call this view a string.
		get iconOnly
			store.icon.length > 0 and (store.hideLabel or store.label.length == 0)

		# the label element is skipped entirely for an icon-only badge, so an empty <span>
		# doesn't take up the gap Spectrum reserves for it
		get showLabel
			not store.iconOnly

		# whether this variant means something or is only a color
		get semantic
			BADGE_SEMANTIC_VARIANTS.indexOf(store.variant) >= 0
	}
).actions(do(store)
	{
		...storeActions(store)
	}
)

# A BadgeStore from loose values (invalid ones are dropped instead of throwing).
export const createBadgeStore = storeFactory(BadgeStore)
