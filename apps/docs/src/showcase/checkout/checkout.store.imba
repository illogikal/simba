import { types } from 'mobx-state-tree'
import { storeActions } from 'simba/store-tag'
import { AddressFormStore } from 'simba/address-form'
import { problemWith, normalize } from 'simba/data/iban'

export const STEPS = ['cart', 'shipping', 'payment', 'review']
export const FREE_SHIPPING = 150
const SHIPPING = { standard: 6.5, express: 18 }
const TAX = 0.08

# What is in the basket: the product's words are the page's (showcase.checkout.products.<id>),
# its picture is /images/showcase/album-<n>.jpg.
const Line = types.model('CheckoutLine', {
	id: types.identifier
	price: types.number
	image: types.number
	quantity: types.optional(types.number, 1)
})

# A checkout in four steps: the basket, where it goes, how it is paid for, and a last look
# before the order is placed.
export const CheckoutStore = types.model('CheckoutStore', {
	at: types.optional(types.number, 0)
	lines: types.optional(types.array(Line), [
		{ id: 'vinyl', price: 34, image: 1, quantity: 1 }
		{ id: 'headphones', price: 79, image: 3 }
		{ id: 'poster', price: 18, image: 5, quantity: 2 }
	])
	address: types.optional(AddressFormStore, { country: 'US' })
	delivery: types.optional(types.enumeration('Delivery', ['standard', 'express']), 'standard')
	pay: types.optional(types.enumeration('PayWith', ['card', 'iban']), 'iban')
	iban: types.optional(types.string, '')
	holder: types.optional(types.string, '')
	ibanTouched: types.optional(types.boolean, no)
	order: types.optional(types.string, '')
}).views(do(store)
	{
		get count
			let sum = 0
			for line in store.lines
				sum += line.quantity
			sum

		get subtotal
			let sum = 0
			for line in store.lines
				sum += line.price * line.quantity
			sum

		# free over the threshold, whichever way it travels, except the express surcharge
		get shipping
			return 0 unless store.count
			const base = store.subtotal >= FREE_SHIPPING ? 0 : SHIPPING.standard
			store.delivery == 'express' ? base + SHIPPING.express - SHIPPING.standard : base

		get tax
			Math.round(store.subtotal * TAX * 100) / 100

		get total
			store.subtotal + store.shipping + store.tax

		get toFreeShipping
			Math.max(0, FREE_SHIPPING - store.subtotal)

		# the IBAN's problem, as the key of its message, or ''
		get ibanProblem
			problemWith(store.iban) or ''

		# whether the reader may go on from the step they are on
		get canContinue
			return store.count > 0 if store.at == 0
			return store.address.isValid if store.at == 1
			return (store.pay == 'card' or !store.ibanProblem) and !!store.holder.trim! if store.at == 2
			yes
	}
).actions(do(store)
	{
		...storeActions(store)

		setQuantity: do(id, quantity)
			const line = store.lines.find(do $1.id == id)
			line.quantity = Math.max(0, quantity) if line

		remove: do(id)
			const line = store.lines.find(do $1.id == id)
			store.lines.remove(line) if line

		next: do
			if store.at == 1
				store.address.submit!
			store.ibanTouched = yes if store.at == 2
			store.at += 1 if store.canContinue and store.at < STEPS.length - 1

		back: do
			store.at -= 1 if store.at > 0

		goTo: do(at)
			store.at = at if at < store.at

		setIban: do(value)
			store.iban = normalize(value)

		placed: do(number)
			store.order = number

		startOver: do
			store.order = ''
			store.at = 0
	}
)
