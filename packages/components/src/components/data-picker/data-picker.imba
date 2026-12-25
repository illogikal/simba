import './data-picker.styles'
import { DataPickerStore } from './data-picker.store'
import { connectStore } from '../../lib/store-tag'
import { ComboBox } from '../combo-box/combo-box'

export * from './data-picker.store'

# A combo box with a data pack already in it.
#
#   <DataPicker kind='countries' label='Country'>
#   <DataPicker kind='countries' label='Ship to' only='US,CA,MX' first='US'>
#   <DataPicker kind='us-states' label='State' sections>
#   <DataPicker kind='time-zones' label='Time zone' sections>
#
# Every combo box prop works unchanged — `multiple`, `quiet`, `size`, `clearable`, `validation`
# and the rest — because the store composes ComboBoxStore rather than restating it.
#
# The field is a real ComboBox, handed this component's own store. The two share one store, which
# is how every combo box prop written on a DataPicker reaches the field without being forwarded
# one at a time. The only field this component fills in itself is `options`, which it writes from
# `packOptions` — a view over `kind`, `only`, `except`, `first`, `sections` and `locale`, so the
# rows follow those props the way any other derived value follows its inputs.
# The store is left to `connectStore`'s lazy getter, as every other connected tag does. Declaring
# `store = DataPickerStore.create!` here would be worse than redundant: a field initializer runs
# for subclasses too, so each alias below would build a default-kind store before `createStore`
# was ever consulted, and every one of them would quietly read the countries pack.
export tag DataPicker

	# Typing and picking are the combo box's own events, and they bubble out of this tag as they
	# are: a page listening for `change` on a DataPicker hears what it would hear on a ComboBox,
	# with the code in `detail.value`.
	<self.spectrum-DataPicker-host .is-full-width=store.fullWidth>
		<ComboBox$field
			store=store
			options=store.packOptions
		>

connectStore(DataPicker, DataPickerStore)

# One tag per pack, so a form says what it is asking for rather than what it is reading from.
#
#   <CountryPicker label='Country' first='US,GB'>
#   <StatePicker label='State' sections>
#   <BloodTypePicker label='Blood type'>
#
# Each is DataPicker with `kind` filled in and nothing else changed: every prop, event and
# behaviour is the one above, and `kind=` still works on any of them if a page wants to point one
# at another pack. They exist because `<BloodTypePicker>` reads better in a form than
# `<DataPicker kind='blood-types'>`, not because they do anything different.
#
# The kind goes in `createStore`, the hook `connectStore` calls when a tag has no store yet, and
# **`connectStore` is deliberately not called again for these**. It wraps `render`, `mount` and
# `unmount` each time it runs, so calling it on a subclass wraps the inherited render a second
# time and the two Reactions then share one tracker slot and dispose each other — the tag throws
# on its first commit. The base is connected; a subclass inherits all of it. ActionMenuItem does
# the same thing for the same reason.
#
# Two names in the list are awkward on purpose. ColorNamePicker picks one of the 148 *named* CSS
# colours, so calling it ColorPicker would promise the arbitrary-colour field that ColorField,
# ColorArea and ColorWheel already are. CalendarSystemPicker picks a calendar *system* — Gregorian,
# Buddhist, Hebrew — and CalendarPicker next to this library's Calendar and DatePicker would read
# as a way of choosing a date, which it is not.

# every country, by ISO code
export tag CountryPicker < DataPicker
	def createStore
		DataPickerStore.create({ kind: 'countries' })

# US states, DC and the territories
export tag StatePicker < DataPicker
	def createStore
		DataPickerStore.create({ kind: 'us-states' })

# Canada's provinces and territories
export tag ProvincePicker < DataPicker
	def createStore
		DataPickerStore.create({ kind: 'ca-provinces' })

# IANA time zones, with today's offset
export tag TimeZonePicker < DataPicker
	def createStore
		DataPickerStore.create({ kind: 'time-zones' })

# the seven continents
export tag ContinentPicker < DataPicker
	def createStore
		DataPickerStore.create({ kind: 'continents' })

# UN M49 world regions, under their continent
export tag RegionPicker < DataPicker
	def createStore
		DataPickerStore.create({ kind: 'world-regions' })

# the 148 CSS named colours, by hex
export tag ColorNamePicker < DataPicker
	def createStore
		DataPickerStore.create({ kind: 'css-colors' })

# CSS length units, by what they are relative to
export tag UnitPicker < DataPicker
	def createStore
		DataPickerStore.create({ kind: 'css-units' })

# units of measure, named by the engine
export tag MeasurePicker < DataPicker
	def createStore
		DataPickerStore.create({ kind: 'measures' })

# the NATO phonetic alphabet
export tag NatoPicker < DataPicker
	def createStore
		DataPickerStore.create({ kind: 'nato-alphabet' })

# the eight ABO/Rh groups
export tag BloodTypePicker < DataPicker
	def createStore
		DataPickerStore.create({ kind: 'blood-types' })

# name prefixes, a deliberately short list
export tag PrefixPicker < DataPicker
	def createStore
		DataPickerStore.create({ kind: 'name-prefixes' })

# generational and post-nominal suffixes
export tag SuffixPicker < DataPicker
	def createStore
		DataPickerStore.create({ kind: 'name-suffixes' })

# circulating currencies, named by the engine
export tag CurrencyPicker < DataPicker
	def createStore
		DataPickerStore.create({ kind: 'currencies' })

# languages by ISO 639-1 code
export tag LanguagePicker < DataPicker
	def createStore
		DataPickerStore.create({ kind: 'languages' })

# calendar systems, not dates — see Calendar for those
export tag CalendarSystemPicker < DataPicker
	def createStore
		DataPickerStore.create({ kind: 'calendars' })

# numbering systems, each shown in its own digits
export tag NumberingSystemPicker < DataPicker
	def createStore
		DataPickerStore.create({ kind: 'numbering-systems' })

# the order a language sorts in
export tag CollationPicker < DataPicker
	def createStore
		DataPickerStore.create({ kind: 'collations' })

# named keyboard keys, by KeyboardEvent.key
export tag KeyboardKeyPicker < DataPicker
	def createStore
		DataPickerStore.create({ kind: 'keyboard-keys' })

# international dialing codes, by country
export tag DialingCodePicker < DataPicker
	def createStore
		DataPickerStore.create({ kind: 'dialing-codes' })
