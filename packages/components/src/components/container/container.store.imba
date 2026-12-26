import { types } from 'mobx-state-tree'
import { storeActions, storeFactory } from '../../lib/store-tag'
import { lengthField, spacingField } from '../../lib/layout'

# How wide the content may get. S is a column of reading (about 70 characters a line), M a page
# of forms and text, L a page with tables and wide pictures, `full` as wide as the room.
export const CONTAINER_SIZES = ['S', 'M', 'L', 'full']
export const CONTAINER_WIDTHS = { S: '720px', M: '960px', L: '1100px', full: 'none' }

# Everything a Container is: content kept to a readable width. Like the other layout components
# it keeps no store of its own (see `connectProps`); this describes its props.
export const ContainerStore = types.model('ContainerStore', {
	size: types.optional(types.enumeration('ContainerSize', CONTAINER_SIZES), 'L')
	# a width of its own instead of the size's: any CSS length, or pixels
	maxWidth: lengthField('ContainerMaxWidth', '')
	# room either side, which is all a narrow window gets: a Spectrum spacing number or any
	# CSS spacing value
	padding: spacingField('ContainerPadding', '400')
	# in the middle of the room rather than at its start
	centered: types.optional(types.boolean, yes)
}).actions(do(store)
	{
		...storeActions(store)
	}
)

# A ContainerStore from loose values (invalid ones are dropped instead of throwing).
export const createContainerStore = storeFactory(ContainerStore)
