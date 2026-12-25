import { types } from 'mobx-state-tree'
import { storeActions, storeFactory } from '../../lib/store-tag'
import { ComboBoxStore } from '../combo-box/combo-box.store'
import { PACK_IDS, packFor } from '../../data/index'

export const DATA_PICKER_KINDS = PACK_IDS

# A combo box with a data pack already in it: countries, US states, time zones.
#
# It *is* a ComboBox — the store composes ComboBoxStore, so every prop a combo box takes works
# here, from `size` and `quiet` to `multiple` and `clearable`, with nothing restated. What this
# adds is where the rows come from: `kind` names the pack, and `only`, `except` and `first`
# narrow and order it.
#
# One component rather than one per pack. A CountryPicker and a BloodTypeSelect would be the same
# twelve lines with a different string in them, and every pack added later would want another
# component, another docs page and another five locale entries. The named aliases next door
# (CountryPicker, StatePicker, TimeZonePicker) are one-liners over this, for the handful of packs
# written often enough that `kind=` would be noise.
export const DataPickerStore = types.compose('DataPickerStore', ComboBoxStore, types.model({
	# which pack the rows come from
	kind: types.optional(types.enumeration('DataPickerKind', DATA_PICKER_KINDS), 'countries')
	# keep only these, by value: 'US,CA,MX'. Empty means all of them.
	only: types.optional(types.string, '')
	# drop these, by value. Applied after `only`, so it always wins.
	except: types.optional(types.string, '')
	# pin these to the top, in the order given, above any heading
	first: types.optional(types.string, '')
	# draw the pack's own headings, where it has them. Off by default: a grouped list is taller.
	sections: types.optional(types.boolean, no)
	# what language to name things in. Empty means the page's own.
	locale: types.optional(types.string, '')
}))
	.views(do(store)
		{
			get pack
				packFor(store.kind) or null

			# The option string for the pack as narrowed. The tag hands this to the field as its
			# `options`, which is the one combo box field this component owns rather than passes on.
			get packOptions
				return '' unless store.pack
				store.pack.options({
					only: store.only
					except: store.except
					first: store.first
					sections: store.sections
					locale: store.locale or undefined
				})

			# What the pack is, for a reader who wants to know what they are picking from.
			get about
				store.pack ? store.pack.about : ''
		}
	)
	.actions(storeActions)

export const createDataPickerStore = storeFactory(DataPickerStore)
