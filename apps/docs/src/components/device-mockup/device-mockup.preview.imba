import { DeviceMockup, DeviceMockupStore } from 'simba/device-mockup'
import { changedValues } from '../../docs/preview-values'
import { t } from '../../i18n/index'

# Renders a DeviceMockup for the docs from the playground's values (see device-mockup.docs.ts),
# carried into the tag by one DeviceMockupStore. With no picture given, the slots show what a
# page of your own would put in the frames.
export tag DeviceMockupPreview
	prop values = {}
	prop styleText = ''

	store = DeviceMockupStore.create!

	#applied = {}

	def render
		const changed = changedValues(#applied, values)
		if changed
			#applied = { ...values }
			store.update(changed)
		<self>
			<DeviceMockup store=store style=styleText>
				<div[p:24px ta:center c:var(--spectrum-neutral-subdued-content-color-default)] slot='browser'> t('components.device-mockup.demo.page')
				<div[p:24px ta:center c:var(--spectrum-neutral-subdued-content-color-default)] slot='phone'> t('components.device-mockup.demo.app')
