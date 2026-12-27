import { types } from 'mobx-state-tree'
import { storeActions, storeFactory } from '../../lib/store-tag'

export const FLAG_SIZES = ['XS', 'S', 'M', 'L', 'XL']

# The flags whose code is not a country's, which the browser's list of regions doesn't name:
# their English names, from flag-icons' own country.json. A `label` says it in another language.
export const FLAG_REGION_NAMES = {
	'afu': 'African Union'
	'sh-ac': 'Ascension Island'
	'asean': 'Association of Southeast Asian Nations'
	'pt-20': 'Azores'
	'es-pv': 'Basque Country'
	'bq-bo': 'Bonaire'
	'es-ct': 'Catalonia'
	'cefta': 'Central European Free Trade Agreement'
	'eac': 'East African Community'
	'gb-eng': 'England'
	'es-ga': 'Galicia'
	'iq-kr': 'Kurdistan Region'
	'arab': 'League of Arab States'
	'pt-30': 'Madeira'
	'nato': 'North Atlantic Treaty Organization'
	'gb-nir': 'Northern Ireland'
	'sh-hl': 'Saint Helena'
	'gb-sct': 'Scotland'
	'bq-se': 'Sint Eustatius'
	'sh-ta': 'Tristan da Cunha'
	'gb-wls': 'Wales'
}

# A country's or region's flag, in its own colors (lipis's flag-icons, through the `flags` and
# `flags-square` packs of simba/icon-sets).
export const FlagStore = types.model('FlagStore', {
	# The ISO 3166 code: `gb`, `jp`, `br`; a few regions too, `gb-sct`, `eu`, `un`. Any case.
	country: types.optional(types.string, '')
	# The 1:1 version, for a round or square spot (an avatar's badge, a compact list); the 4:3
	# one otherwise.
	square: types.optional(types.boolean, no)
	# The height, as a text size: the flag sits in a line of text.
	size: types.optional(types.enumeration('FlagSize', FLAG_SIZES), 'M')
	# What a screen reader says. Left empty, the country's name in the page's language
	# (`Intl.DisplayNames`), so `country='jp'` is heard as "Japan" or "日本".
	label: types.optional(types.string, '')
	# Beside the country's name already written out (a country picker's row), the flag says
	# nothing of its own.
	decorative: types.optional(types.boolean, no)
}).views(do(store)
	{
		get code
			store.country.trim!.toLowerCase!

		get pack
			store.square ? 'flags-square' : 'flags'

		# the name the icon packs know it by: `flags:gb`
		get iconName
			store.code ? "{store.pack}:{store.code}" : ''

		get sizeClass
			"spectrum-Flag--size{store.size}"

		# The country's name in `lang`, from the browser's own list; for the few flags that are
		# not a country's (`gb-sct`, `nato`), their English name; the code, upper-cased, else.
		def nameIn lang
			return store.label if store.label
			return '' unless store.code
			return FLAG_REGION_NAMES[store.code] if FLAG_REGION_NAMES[store.code]
			const region = store.code.toUpperCase!
			try
				const names = new Intl.DisplayNames([lang or 'en'], { type: 'region' })
				const found = names.of(region)
				return found if found and found != region
			catch
				null
			region
	}
).actions(do(store)
	{
		...storeActions(store)
	}
)

# A FlagStore from loose values (invalid ones are dropped instead of throwing).
export const createFlagStore = storeFactory(FlagStore)
