import { types } from 'mobx-state-tree'
import { storeActions, storeFactory } from '../../lib/store-tag'
import { internalPath } from '../../lib/links'

# 'primary' is Spectrum's plain blue link; 'secondary' takes the colour of the text around it
# and shows it is a link by the underline alone.
export const LINK_VARIANTS = ['primary', 'secondary']

# Where the link sits: on the page, or on a picture or colour that fixes the text colour
# whatever the theme says.
export const LINK_TREATMENTS = ['standard', 'staticWhite', 'staticBlack']

# Everything a Link shows. Add a field per attribute; `<Link quiet>` sets it.
export const LinkStore = types.model('LinkStore', {
	label: types.optional(types.string, '')
	href: types.optional(types.string, '')
	target: types.optional(types.string, '')
	download: types.optional(types.string, '')
	variant: types.optional(types.enumeration('LinkVariant', LINK_VARIANTS), 'primary')
	treatment: types.optional(types.enumeration('LinkTreatment', LINK_TREATMENTS), 'standard')
	# no underline until the pointer is on it. For a link inside a block of text, leave it off:
	# the underline is what says it is a link.
	quiet: types.optional(types.boolean, no)
	# the link to the page the person is on. Marked with aria-current for a screen reader.
	active: types.optional(types.boolean, no)
	disabled: types.optional(types.boolean, no)
}).views(do(store)
	{
		get variantClass
			store.variant == 'primary' ? '' : "spectrum-Link--{store.variant}"

		get treatmentClass
			store.treatment == 'standard' ? '' : "spectrum-Link--{store.treatment}"

		# a link with nowhere to go, or one that is off, is a <span>: a disabled <a> is still
		# in the tab order and still follows on Enter, and there is no disabled attribute for it
		get isLink
			!!store.href and !store.disabled

		# a link into this app that opens in the same tab: the router navigates it (route-to)
		# without the page reloading
		get routePath # type: string | null
			return null unless store.isLink
			return null if store.target and store.target != '_self'
			return null if store.download
			internalPath(store.href)

		get isRoute
			store.routePath != null

		# a link the browser follows itself: another origin, mailto:, a download, a new tab.
		# `.external` on it is what keeps the router from catching the click.
		get isPlainLink
			store.isLink and !store.isRoute

		# only on a link that is really a download: the attribute turns any anchor into one,
		# so it is left off the rest
		get downloadName
			store.isLink and store.download ? store.download : ''

		get linkTarget
			store.isLink and store.target ? store.target : ''

		# a new tab with a live opener is a way into this page from the one it opens
		get linkRel
			store.isLink and store.target == '_blank' ? 'noopener noreferrer' : ''

		get ariaCurrent # type: string | null
			store.active ? 'page' : null
	}
).actions(do(store)
	{
		...storeActions(store)
	}
)

# A LinkStore from loose values (invalid ones are dropped instead of throwing).
export const createLinkStore = storeFactory(LinkStore)
