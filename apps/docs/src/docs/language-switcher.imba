import { t, i18n, LOCALES, setLocale } from '../i18n/index'

# The language picker, shown once locales/ has more than one language. Switching language
# (via setLocale) also updates <html lang> and the CJK font-stack class — see i18n/index.ts.
export tag LanguageSwitcher
	# a language other than English arrives as its own chunk; the site re-renders when it is there
	def change code
		await setLocale(code)
		imba.commit!

	<self>
		if Object.keys(LOCALES).length > 1
			<label.docs-Field.docs-Field--inline>
				<span.docs-Field-label> t("theme.language")
				<select.docs-Select value=i18n.locale @change=change(e.target.value)>
					for own code, locale of LOCALES
						<option value=code lang=code selected=(i18n.locale == code)> locale.name
