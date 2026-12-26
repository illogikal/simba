import { types } from 'mobx-state-tree'
import { storeActions, storeFactory } from '../../lib/store-tag'
import { HEADING_SIZES } from '../heading/heading.store'

# Everything a PageHeader shows: the page's title, what it is for, and what can be done there.
export const PageHeaderStore = types.model('PageHeaderStore', {
	heading: types.optional(types.string, '')
	# which heading it is in the page's outline: a page's own title is its h1
	level: types.optional(types.number, 1)
	# how big the title is drawn, in Spectrum's heading scale
	size: types.optional(types.enumeration('PageHeaderSize', HEADING_SIZES), 'XL')
	# a sentence or two under the title
	description: types.optional(types.string, '')
	# a line under the whole header, between it and the page
	divider: types.optional(types.boolean, no)
}).actions(do(store)
	{
		...storeActions(store)
	}
)

# A PageHeaderStore from loose values (invalid ones are dropped instead of throwing).
export const createPageHeaderStore = storeFactory(PageHeaderStore)
