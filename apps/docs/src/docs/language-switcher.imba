import { t, i18n, LOCALES, setLocale } from '../i18n/index'

# The language picker, shown once locales/ has more than one language. Switching language
# (via setLocale) also updates <html lang> and the CJK font-stack class — see i18n/index.ts.
export tag LanguageSwitcher
	<self>
		if Object.keys(LOCALES).length > 1
			<label.isn-Field.isn-Field--inline>
				<span.isn-Field-label> t("theme.language")
				<select.isn-Select value=i18n.locale @change=setLocale(e.target.value)>
					for own code, locale of LOCALES
						<option value=code lang=code selected=(i18n.locale == code)> locale.name
