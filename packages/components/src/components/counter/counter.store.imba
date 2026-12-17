import { types } from 'mobx-state-tree'
import { storeActions, storeFactory } from '../../lib/store-tag'

export const COUNTER_FORMATS = ['decimal', 'currency', 'percent', 'compact']

# Everything a Counter shows. The number it counts to is `value`; `shown` is where the count
# has got to, which the tag writes on every frame, so it is the one field a page doesn't set.
export const CounterStore = types.model('CounterStore', {
	value: types.optional(types.number, 0)
	from: types.optional(types.number, 0)
	shown: types.optional(types.number, 0)
	duration: types.optional(types.number, 1200)
	decimals: types.optional(types.number, 0)
	format: types.optional(types.enumeration('CounterFormat', COUNTER_FORMATS), 'decimal')
	currency: types.optional(types.string, 'USD')
	locale: types.optional(types.string, '')
	prefix: types.optional(types.string, '')
	suffix: types.optional(types.string, '')
	counting: types.optional(types.boolean, no)
}).views(do(store)
	{
		# Intl does the formatting, so a number reads the way the reader's own language writes
		# it: 1,234.5 in English, 1.234,5 in German, and a currency in its usual place.
		get numberFormat
			const options =
				minimumFractionDigits: store.decimals
				maximumFractionDigits: store.decimals
			if store.format == 'currency'
				options.style = 'currency'
				options.currency = store.currency
			elif store.format == 'percent'
				options.style = 'percent'
			elif store.format == 'compact'
				options.notation = 'compact'
			try
				new Intl.NumberFormat(store.locale or undefined, options)
			catch
				# an unknown language tag or currency code: fall back to the reader's own
				new Intl.NumberFormat(undefined, { minimumFractionDigits: store.decimals, maximumFractionDigits: store.decimals })

		write: do(number)
			"{store.prefix}{store.numberFormat.format(number)}{store.suffix}"

		# what is on the screen this frame
		get text
			store.write(store.shown)

		# where the count ends: what a screen reader is given, and what is drawn when the
		# reader asked for less movement
		get finalText
			store.write(store.value)

		get isDone
			store.shown == store.value
	}
).actions(do(store)
	{
		...storeActions(store)

		# the tag calls this on every frame of the count
		setShown: do(number) store.shown = number

		setCounting: do(on) store.counting = on

		# jump to the end without counting
		finish: do
			store.shown = store.value
			store.counting = no
	}
)

# A CounterStore from loose values (invalid ones are dropped instead of throwing).
export const createCounterStore = storeFactory(CounterStore)
