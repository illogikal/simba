import { types } from 'mobx-state-tree'
import { storeActions } from 'simba/store-tag'

export const SECTIONS = ['profile', 'account', 'appearance', 'notifications', 'display']
export const EMAIL_TOPICS = ['communication', 'marketing', 'social', 'security']
export const SIDEBAR = ['recents', 'home', 'applications', 'desktop', 'downloads', 'documents']

# A settings page in five sections, each saved on its own; `touched` holds the fields that
# have been left once, which is when their errors start to show.
export const FormsStore = types.model('FormsStore', {
	username: types.optional(types.string, 'flowerenthusiast')
	email: types.optional(types.string, '')
	bio: types.optional(types.string, '')
	urls: types.optional(types.array(types.string), ['https://example.com', 'https://twitter.com/example'])
	name: types.optional(types.string, 'Alex Green')
	birthday: types.optional(types.string, '')
	language: types.optional(types.string, 'en')
	font: types.optional(types.string, 'inter')
	theme: types.optional(types.string, 'light')
	notify: types.optional(types.string, 'mentions')
	emails: types.optional(types.map(types.boolean), { communication: no, marketing: no, social: yes, security: yes })
	mobile: types.optional(types.boolean, no)
	sidebar: types.optional(types.array(types.string), ['recents', 'home'])
	touched: types.array(types.string)
}).views(do(store)
	{
		problemWith: do(field)
			if field == 'username'
				return 'usernameShort' if store.username.trim!.length < 2
				return 'usernameLong' if store.username.length > 30
			if field == 'email'
				return 'emailMissing' unless store.email
			if field == 'name'
				return 'nameMissing' unless store.name.trim!
			if field.startsWith('url')
				const url = store.urls[Number(field.slice(3))] or ''
				return 'urlInvalid' unless !url or /^https?:\/\/\S+\.\S+/.test(url)
			''

		shows: do(field)
			!!store.problemWith(field) and store.touched.includes(field)

		# a section can be saved when none of its own fields has a problem
		isValid: do(fields)
			fields.every(do !store.problemWith($1))
	}
).actions(do(store)
	{
		...storeActions(store)

		touch: do(field)
			store.touched.push(field) unless store.touched.includes(field)

		touchAll: do(fields)
			for field in fields
				store.touch(field)

		setUrl: do(index, value)
			store.urls[index] = value

		addUrl: do
			store.urls.push('')

		setEmail: do(topic, on)
			store.emails.set(topic, on)

		toggleSidebar: do(item, on)
			if on
				store.sidebar.push(item) unless store.sidebar.includes(item)
			else
				store.sidebar.remove(item)
	}
)
