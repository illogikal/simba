import { types } from 'mobx-state-tree'
import { storeActions } from 'simba/store-tag'

export const MEMBERS = ['sofia', 'jackson', 'isabella']
export const SHARED = ['olivia', 'isabella', 'sofia']
export const COOKIES = ['necessary', 'functional', 'performance']

# Eight small cards, each a form or a list of its own; the store keeps what each has been told.
export const CardsStore = types.model('CardsStore', {
	signupEmail: types.optional(types.string, '')
	payment: types.optional(types.string, 'card')
	month: types.optional(types.string, '')
	year: types.optional(types.string, '')
	roles: types.optional(types.map(types.string), { sofia: 'owner', jackson: 'member', isabella: 'member' })
	access: types.optional(types.map(types.string), { olivia: 'edit', isabella: 'view', sofia: 'view' })
	copied: types.optional(types.boolean, no)
	area: types.optional(types.string, 'billing')
	level: types.optional(types.string, '2')
	subject: types.optional(types.string, '')
	cookies: types.optional(types.map(types.boolean), { necessary: yes, functional: no, performance: no })
	notify: types.optional(types.string, 'everything')
	starred: types.optional(types.boolean, no)
	stars: types.optional(types.number, 20412)
}).actions(do(store)
	{
		...storeActions(store)

		setRole: do(id, role)
			store.roles.set(id, role)

		setAccess: do(id, level)
			store.access.set(id, level)

		setCookie: do(id, on)
			# the necessary ones are not the reader's to turn off
			store.cookies.set(id, on) unless id == 'necessary'

		toggleStar: do
			store.starred = !store.starred
			store.stars += store.starred ? 1 : -1
	}
)
