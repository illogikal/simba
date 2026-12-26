import { types } from 'mobx-state-tree'
import { storeActions } from 'simba/store-tag'

export const PAGES = ['general', 'appearance', 'notifications']
export const CHANNELS = ['email', 'push', 'digest', 'mentions']

const DEFAULTS = {
	accent: '#3b63fb'
	font: 'var(--spectrum-sans-font-family-stack)'
	spacing: 'var(--spectrum-spacing-300)'
	radius: 8
}

# Workspace settings: a name and region, how the workspace looks (an accent, a typeface, the
# room between things, the roundness of corners), and which notifications go out. The
# appearance values are CSS, so the preview takes them as they are.
export const SettingsStore = types.model('SettingsStore', {
	page: types.optional(types.string, 'appearance')
	name: types.optional(types.string, '')
	timezone: types.optional(types.string, 'Europe/London')
	accent: types.optional(types.string, DEFAULTS.accent)
	font: types.optional(types.string, DEFAULTS.font)
	spacing: types.optional(types.string, DEFAULTS.spacing)
	radius: types.optional(types.number, DEFAULTS.radius)
	compact: types.optional(types.boolean, no)
	reduceMotion: types.optional(types.boolean, no)
	channels: types.optional(types.map(types.boolean), { email: yes, push: no, digest: yes, mentions: yes })
	# notifications go out between these hours, and wait outside them
	dayStart: types.optional(types.number, 8)
	dayEnd: types.optional(types.number, 20)
}).views(do(store)
	{
		# the preview's own variables, so what it shows is what the settings say
		get previewStyle
			[
				"--showcase-accent: {store.accent}"
				"--showcase-font: {store.font}"
				"--showcase-gap: {store.spacing}"
				"--showcase-radius: {store.radius}px"
			].join('; ')

		get changed
			store.accent != DEFAULTS.accent or store.font != DEFAULTS.font or store.spacing != DEFAULTS.spacing or store.radius != DEFAULTS.radius
	}
).actions(do(store)
	{
		...storeActions(store)

		setChannel: do(id, on)
			store.channels.set(id, on)

		resetLook: do
			store.accent = DEFAULTS.accent
			store.font = DEFAULTS.font
			store.spacing = DEFAULTS.spacing
			store.radius = DEFAULTS.radius
	}
)
