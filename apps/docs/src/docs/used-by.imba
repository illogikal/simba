import { componentsUsing } from './component-usage'
import { t } from '../i18n/index'

# The components a variable reaches, as small labels. Nothing is drawn when nothing reads it,
# so the lists stay quiet: most of Spectrum's 2600 variables touch no component simba ships.
export tag UsedBy
	prop name = ''
	prop compact = no

	def render
		const ids = componentsUsing(name)
		return <self.isn-UsedBy hidden> unless ids.length
		<self.isn-UsedBy .isn-UsedBy--compact=compact>
			<span.isn-UsedBy-label> compact ? '' : t("usedBy.label")
			for id in ids
				<span.isn-UsedBy-chip key=id> id
