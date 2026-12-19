import { InLineAlert, InLineAlertStore } from 'simba/in-line-alert'
import { Button } from 'simba/button'
import { ButtonGroup } from 'simba/button-group'
import { changedValues } from '../../docs/preview-values'
import { t } from '../../i18n/index'

# Renders an InLineAlert for the docs from the playground's values (see in-line-alert.docs.ts),
# carried into the tag by one InLineAlertStore.
#
# Only what the playground actually changed is pushed into the store (`changedValues`), so an
# alert really dismissed here stays dismissed: writing every value on every render would put
# `dismissed` back a frame later and the button would look broken.
#
# `footerButtons` is a control for the demo rather than a field of the store: it fills the
# footer slot with the two buttons an app would put under the words, so they can be seen and
# pressed here.
export tag InLineAlertPreview
	prop values = {}
	prop styleText = ''
	prop change = null

	store = InLineAlertStore.create!

	#applied = {}

	# Dismissing is something the component does to itself, so the playground is told: the
	# Options tab and the code window show the alert as it now stands.
	def dismissed
		return unless change
		#applied = { ...#applied, dismissed: yes }
		change('dismissed', yes)

	def render
		const changed = changedValues(#applied, values)
		if changed
			#applied = { ...values }
			store.update(changed)
		<self>
			<InLineAlert store=store style=styleText @dismiss=dismissed>
				if values.footerButtons
					<ButtonGroup slot='footer'>
						<Button variant='secondary' treatment='outline' label=t('components.in-line-alert.demo.later')>
						<Button variant='accent' label=t('components.in-line-alert.demo.plans')>
