import { theme, THEME_OPTIONS } from 'imba-spectrum-next/theme'

# Color scheme, scale, direction and Express switches for the whole page.
export tag ThemeSwitcher
	#unsubscribe = null

	def mount
		#unsubscribe = theme.subscribe do imba.commit!

	def unmount
		#unsubscribe..call!

	<self.isn-ThemeSwitcher>
		<label.isn-Field.isn-Field--inline>
			<span.isn-Field-label> "Theme"
			<select.isn-Select value=theme.state.color @change=theme.set('color', e.target.value)>
				for o in THEME_OPTIONS.color
					<option value=o.value selected=(theme.state.color == o.value)> o.label
		<label.isn-Field.isn-Field--inline>
			<span.isn-Field-label> "Scale"
			<select.isn-Select value=theme.state.scale @change=theme.set('scale', e.target.value)>
				for o in THEME_OPTIONS.scale
					<option value=o.value selected=(theme.state.scale == o.value)> o.label
		<label.isn-Field.isn-Field--inline>
			<span.isn-Field-label> "Direction"
			<select.isn-Select value=theme.state.dir @change=theme.set('dir', e.target.value)>
				for o in THEME_OPTIONS.dir
					<option value=o.value selected=(theme.state.dir == o.value)> o.label
		<label.isn-Check>
			<input type='checkbox' checked=theme.state.express @change=theme.set('express', e.target.checked)>
			<span> "Express"
