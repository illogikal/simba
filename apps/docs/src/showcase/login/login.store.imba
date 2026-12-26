import { types } from 'mobx-state-tree'
import { storeActions } from 'simba/store-tag'

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

# The sign-in form: what was typed, whether a submit has been tried (errors show from then on,
# or once a field has been left), and who is signed in.
export const LoginStore = types.model('LoginStore', {
	email: types.optional(types.string, '')
	password: types.optional(types.string, '')
	remember: types.optional(types.boolean, yes)
	touched: types.array(types.string)
	submitted: types.optional(types.boolean, no)
	signedInAs: types.optional(types.string, '')
}).views(do(store)
	{
		# The problem with a field, as the key of its message, or '' when it is fine.
		problemWith: do(field)
			if field == 'email'
				return 'emailEmpty' unless store.email.trim!
				return 'emailInvalid' unless EMAIL.test(store.email.trim!)
			if field == 'password'
				return 'passwordShort' if store.password.length < 8
			''

		# Show a field's problem once it has been left, or after a submit.
		shows: do(field)
			!!store.problemWith(field) and (store.submitted or store.touched.includes(field))

		get isValid
			!store.problemWith('email') and !store.problemWith('password')
	}
).actions(do(store)
	{
		...storeActions(store)

		touch: do(field)
			store.touched.push(field) unless store.touched.includes(field)

		submit: do
			store.submitted = yes

		finish: do
			store.signedInAs = store.email.trim!
			store.password = ''

		signOut: do
			store.signedInAs = ''
			store.submitted = no
			store.touched.clear!
	}
)
