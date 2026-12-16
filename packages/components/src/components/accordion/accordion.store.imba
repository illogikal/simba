import { types } from 'mobx-state-tree'
import { storeActions, storeFactory } from '../../lib/store-tag'

export const ACCORDION_SIZES = ['S', 'M', 'L', 'XL']

# How much room each heading takes. Regular is Spectrum's own.
export const ACCORDION_DENSITIES = ['compact', 'regular', 'spacious']

# Everything an Accordion shows of itself. The sections are its children — see accordion.imba.
export const AccordionStore = types.model('AccordionStore', {
	size: types.optional(types.enumeration('AccordionSize', ACCORDION_SIZES), 'M')
	density: types.optional(types.enumeration('AccordionDensity', ACCORDION_DENSITIES), 'regular')
	# Opening one section shuts the others, for a list where only one thing is read at a time.
	single: types.optional(types.boolean, no)
	# Takes every section out of use at once; a section can also be disabled on its own.
	disabled: types.optional(types.boolean, no)
}).views(do(store)
	{
		get sizeClass
			"spectrum-Accordion--size{store.size}"

		get densityClass
			store.density == 'regular' ? '' : "spectrum-Accordion--{store.density}"
	}
).actions(do(store)
	{
		...storeActions(store)
	}
)

# An AccordionStore from loose values (invalid ones are dropped instead of throwing).
export const createAccordionStore = storeFactory(AccordionStore)
