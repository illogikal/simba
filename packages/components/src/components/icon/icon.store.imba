import { types } from 'mobx-state-tree'
import { storeActions, storeFactory } from '../../lib/store-tag'
import { loadIcon } from './icon-loader'
import { UI_ICON_NAMES } from '../../lib/ui-icons.generated'

export const ICON_SIZES = ['XXS', 'XS', 'S', 'M', 'L', 'XL', 'XXL']

# Which kind of icon `name` is (Spectrum's `setName`). `workflow` is a picture from an icon pack (Spectrum's workflow
# set unless the name says otherwise); `ui` is one of Spectrum's UI icons — the chevrons,
# crosses and checkmarks components draw on themselves — by its Spectrum name, `Chevron100` or
# `ChevronDown100`. A UI icon's size is in its name, so `size` doesn't apply to it.
export const ICON_SETS = ['workflow', 'ui']

# The UI icons an Icon can be asked for by name, for a picker. Arrow and Chevron are one
# drawing turned four ways by Spectrum's CSS, so each is offered by its turned names
# (`ChevronDown100`) — the bare `Chevron100` has no class to size or turn it. The rest are as
# Spectrum names them.
const TURNS = ['Right', 'Left', 'Up', 'Down']
export const ICON_UI_NAMES = UI_ICON_NAMES.flatMap(do(name)
	const turned = name.match(/^(Arrow|Chevron)(\d+)$/)
	turned ? TURNS.map(do(way) "{turned[1]}{way}{turned[2]}") : [name]
)

# Everything an Icon shows: which icon, its size and label, and (volatile, not in the
# snapshot) the drawing once it has loaded. `load` asks the icon packs for the current name;
# a load that finishes after the name changed again is discarded.
#
# A name may say which pack it comes from — `acme:Rocket` — and an unprefixed name goes to the
# default pack, which is Spectrum's workflow set unless an app says otherwise. `ui:` names one
# of Spectrum's UI icons (`ui:ChevronDown100`), the same as `iconSet='ui'` with the bare name,
# so a field that takes one icon name (a button's `icon`) can take a UI icon too.
export const IconStore = types.model('IconStore', {
	name: types.optional(types.string, '')
	size: types.optional(types.enumeration('IconSize', ICON_SIZES), 'M')
	label: types.optional(types.string, '')
	flipRtl: types.optional(types.boolean, no)
	iconSet: types.optional(types.enumeration('IconSet', ICON_SETS), 'workflow')
	# The color it is drawn in, any CSS color; empty takes the color of the text around it.
	fill: types.optional(types.string, '')
}).volatile(do
	{
		svg: null # type: import("./icon-loader").IconData | null
		loadedName: null # type: string | null
		# the name whose fetch failed: it isn't tried again until the name changes, so a
		# render can't loop on a missing icon (icon-loader drops its own cache entry, so the
		# next attempt is a fresh request)
		failedName: null # type: string | null
		loading: no
	}
).views(do(store)
	{
		get decorative
			!store.label

		# a UI icon is compiled in (lib/ui-icons.generated.ts) and never fetched
		get needsLoad
			!store.isUi and store.loadedName != store.name and store.failedName != store.name

		get isUi
			store.iconSet == 'ui' or store.name.startsWith('ui:')

		# a UI icon's name as the compiled-in set knows it, without its `ui:`
		get uiName
			store.name.startsWith('ui:') ? store.name.slice(3) : store.name

		# Spectrum's class for the icon's size: the size prop for a workflow icon, the name for a
		# UI icon (whose class sizes it and turns it, for `ChevronDown100` and the like)
		# The fill is the drawing's own color: `fill: currentColor` comes down from the icon and
		# is worked out against the color of the <svg>, so this goes on the <svg> rather than on
		# the tag, whose `style` is the page's to set.
		get fillStyle
			store.fill ? "color: {store.fill}" : ''

		get sizeClass
			store.isUi ? "spectrum-UIIcon-{store.uiName}" : "spectrum-Icon--size{store.size}"

		# What the icon will be drawn at, in pixels, for a pack that draws an icon differently
		# at one size and another rather than scaling the one drawing.
		get pixels
			({ XXS: 12, XS: 14, S: 18, M: 18, L: 20, XL: 24, XXL: 32 })[store.size] or 18
	}
).actions(do(store)
	{
		...storeActions(store)
		# Fetches the SVG for `name`. Returns a promise that resolves once it is in `svg`
		# (volatile state, so call imba.commit! after it; the Icon tag does).
		load: do # type: () => Promise<import("./icon-loader").IconData | null>
			const name = store.name
			return Promise.resolve(store.svg) if store.loadedName == name
			store.loadedName = name
			store.failedName = null
			store.svg = null
			store.loading = no
			return Promise.resolve(null) unless name
			store.loading = yes
			loadIcon(name, store.pixels).then(do(icon) store.loaded(name, icon))
		loaded: do(name, icon) # type: (name: string, icon: import("./icon-loader").IconData | null) => import("./icon-loader").IconData | null
			# a newer name may have been set while this one loaded
			return null unless store.name == name and store.loadedName == name
			store.svg = icon
			store.loading = no
			# nothing came back: let a later name change ask again
			unless icon
				store.loadedName = null
				store.failedName = name
			icon
	}
)

# An IconStore from loose values (invalid ones are dropped instead of throwing).
export const createIconStore = storeFactory(IconStore)
