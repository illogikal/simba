import { t, i18n, LOCALES, setLocale } from '../i18n/index'
import { Picker } from 'simba/picker'

# The language picker, shown once locales/ has more than one language. Switching language
# (via setLocale) also updates <html lang> and the CJK font-stack class — see i18n/index.ts.
export tag LanguageSwitcher
	# a language other than English arrives as its own chunk; the site re-renders when it is there
	def change code
		await setLocale(code)
		imba.commit!

	# one per line, `code=name`, each name in its own language
	get options
		Object.keys(LOCALES).map(do(code) "{code}={LOCALES[code].name}\n").join('')

	<self>
		if Object.keys(LOCALES).length > 1
			<Picker.docs-ThemeSwitcher-picker
				label=t("theme.language") sideLabel=yes size='S'
				options=options value=i18n.locale
				@change=(change(e.detail.value) if e.detail and e.detail.value)
			>
