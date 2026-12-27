import { types } from 'mobx-state-tree'
import { storeActions, storeFactory } from '../../lib/store-tag'

export const BREADCRUMBS_SIZES = ['S', 'M', 'L', 'XL']

# What stands between two crumbs. The chevron is Spectrum's; the others are for a trail that
# has to match something else on the page, and `none` leaves only the spacing.
export const BREADCRUMBS_SEPARATORS = ['chevron', 'slash', 'dot', 'none']

# Everything a Breadcrumbs trail shows. Add a field per attribute; `<Breadcrumbs compact>` sets
# it. The crumbs themselves are its children — see breadcrumbs.imba.
export const BreadcrumbsStore = types.model('BreadcrumbsStore', {
	# The trail is a landmark of its own, so it is worth naming: a page with multiple navigations
	# gives a screen reader nothing to tell them apart otherwise.
	label: types.optional(types.string, 'Breadcrumbs')
	# Smaller type and tighter spacing, for a trail inside a panel rather than above a page.
	compact: types.optional(types.boolean, no)
	# Lets the trail wrap, with the current page on a line of its own.
	multiline: types.optional(types.boolean, no)
	size: types.optional(types.enumeration('BreadcrumbsSize', BREADCRUMBS_SIZES), 'M')
	separator: types.optional(types.enumeration('BreadcrumbsSeparator', BREADCRUMBS_SEPARATORS), 'chevron')
	# Crumbs that don't fit fold into a menu after the first one, as Spectrum's trails do: the
	# root and the page you are on stay, and the steps between can still be reached.
	overflow: types.optional(types.boolean, no)
	# what the folded crumbs' button is called
	moreLabel: types.optional(types.string, 'Show more')
}).views(do(store)
	{
		get trailClass
			const parts = []
			parts.push('spectrum-Breadcrumbs--compact') if store.compact
			parts.push('spectrum-Breadcrumbs--multiline') if store.multiline
			parts.join(' ')

		# Both of these are simba's own: Spectrum's breadcrumbs come in one size and with one
		# separator, so the classes are matched by rules in the file's local section.
		get sizeClass
			"spectrum-Breadcrumbs-host--size{store.size}"

		get separatorClass
			"spectrum-Breadcrumbs-host--separator{store.separator.charAt(0).toUpperCase()}{store.separator.slice(1)}"
	}
).actions(do(store)
	{
		...storeActions(store)
	}
)

# A BreadcrumbsStore from loose values (invalid ones are dropped instead of throwing).
export const createBreadcrumbsStore = storeFactory(BreadcrumbsStore)
