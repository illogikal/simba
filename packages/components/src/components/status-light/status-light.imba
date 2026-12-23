# All of the StatusLight's styles: Spectrum's status light CSS, copied into Imba by
# `bun run styles`, and the tag's own rules in the file's "Local styles" section.
import './status-light.styles'
import { StatusLightStore } from './status-light.store'
import { connectStore } from '../../lib/store-tag'

export * from './status-light.store'

# Spectrum status light: a colored dot with words beside it, for the state of something — a
# build, a service, a document. Its own data lives in a StatusLightStore
# (status-light.store.imba).
#
#   <StatusLight label='Running' variant='info' live>
#   <StatusLight label='Deployed' variant='positive'>
#   <StatusLight label='Design' variant='magenta'>      # a color that only tells things apart
#
# The words are the status; the dot's color repeats them. That is why there is no icon-only
# form and why `label` is the one thing a status light cannot do without: a reader who cannot
# tell green from red would otherwise be told nothing at all.
export tag StatusLight
	def render
		<self.spectrum-StatusLight.{store.sizeClass}.{store.variantClass}
			.is-disabled=store.disabled
			aria-live=(store.ariaLive or 'off')
			style=store.ownColorStyle
		>
			<slot> store.label

connectStore(StatusLight, StatusLightStore)
