import { theme, THEME_OPTIONS } from 'simba/theme'
import { t } from '../i18n/index'
import { LanguageSwitcher } from './language-switcher'
import { Picker } from 'simba/picker'
import { Switch } from 'simba/switch'
import { onSnapshot } from 'mobx-state-tree'
import { themeOverrides } from './theme-overrides.store'

# Color scheme, scale, direction and Express switches for the whole page, plus the language picker.
export tag ThemeSwitcher
	#unsubscribe = null
	#offThemes = null

	# Redrawn when the theme changes, and when the custom themes do: the switch below carries the
	# active one's name, and shows only while it changes something.
	def mount
		#unsubscribe = theme.subscribe do imba.commit!
		#offThemes = onSnapshot(themeOverrides) do imba.commit!

	def unmount
		#unsubscribe..call!
		#offThemes..call!

	# The options for a Picker, one per line, each `value=label` in the page's language.
	def optionsFor key
		THEME_OPTIONS[key].map(do(o) "{o.value}={t("theme.{key}.{o.value}")}\n").join('')

	# A Picker's and a Switch's own `change` carry a detail; the native events of the elements
	# inside them bubble up after it without one, and are passed over.
	def setFrom key, e, field = 'value'
		theme.set(key, e.detail[field]) if e.detail and Object.hasOwn(e.detail, field)

	<self.docs-ThemeSwitcher>
		<Picker.docs-ThemeSwitcher-picker
			label=t("theme.color.label") sideLabel=yes size='S'
			options=optionsFor('color') value=theme.state.color
			@change=setFrom('color', e)
		>
		<Picker.docs-ThemeSwitcher-picker
			label=t("theme.scale.label") sideLabel=yes size='S'
			options=optionsFor('scale') value=theme.state.scale
			@change=setFrom('scale', e)
		>
		<Picker.docs-ThemeSwitcher-picker
			label=t("theme.dir.label") sideLabel=yes size='S'
			options=optionsFor('dir') value=theme.state.dir
			@change=setFrom('dir', e)
		>
		<Switch label=t("theme.express") size='S' checked=theme.state.express @change=setFrom('express', e, 'checked')>
		# The custom theme made on the Theme page, or simba's own look: off compares the two without
		# losing the theme. Only there while the active theme changes something.
		if themeOverrides.count > 0
			<Switch.docs-ThemeSwitcher-custom
				label=t("theme.custom", name: themeOverrides.name)
				size='S'
				checked=themeOverrides.applied
				@change=(themeOverrides.setApplied(e.detail.checked) if e.detail)
			>
		<LanguageSwitcher>
