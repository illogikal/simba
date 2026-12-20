import { types } from 'mobx-state-tree'
import { storeActions, storeFactory } from '../../lib/store-tag'

# Everything a SideNav shows. The rows themselves are written as children, so this is only what
# the list as a whole is like.
export const SideNavStore = types.model('SideNavStore', {
	# rows can hold rows of their own, which draws them indented under their parent
	multiLevel: types.optional(types.boolean, no)
	# every row keeps room for an icon, so their words line up whether or not each has one
	hasIcon: types.optional(types.boolean, no)
	# what the whole list is for, read out as its name
	label: types.optional(types.string, '')
	# which row is the page the reader is on, matched against each row's `value` or `href`
	value: types.optional(types.string, '')
	disabled: types.optional(types.boolean, no)
}).views(do(store)
	{
		get navClass
			[
				store.multiLevel ? 'spectrum-SideNav--multiLevel' : ''
				store.hasIcon ? 'spectrum-SideNav--hasIcon' : ''
			].filter(do $1).join(' ')

		# whether a row is the one the reader is on
		isCurrent: do(value) store.value.length > 0 and value == store.value # type: (value: string) => boolean
	}
).actions(do(store)
	{
		...storeActions(store)
		# Marks a row as the page the reader is on.
		select: do(value)
			store.set('value', value ?? '')
		# type: (value: string) => unknown
	}
)

# A SideNavStore from loose values (invalid ones are dropped instead of throwing).
export const createSideNavStore = storeFactory(SideNavStore)
