# The CardContainer's own styles. Spectrum has no container of its own: it draws the cards and
# leaves the page to arrange them.
import './card-container.styles'
import { CardContainerStore } from './card-container.store'
import { connectStore } from '../../lib/store-tag'

export * from './card-container.store'

# Card container: the grid a set of cards sits in. Its own data lives in a CardContainerStore
# (card-container.store.imba). The cards are its children.
#
#   <CardContainer>
#       <Card title='One'>
#       <Card title='Two'>
#
#   <CardContainer gap='L' minCardWidth=320 label='Recent files'>
#   <CardContainer scrolls>                 # one row that scrolls sideways, reachable by key
#
# The grid fits as many cards across as the room allows and never draws one narrower than
# `minCardWidth`, so a page says how small a card may get rather than naming breakpoints. A
# scrolling container is one row instead, each card holding that same width.
#
# Given a label it is a named `group` to a screen reader; without one it is layout and says
# nothing of itself. Not a `list`: that role wants `listitem` children, and the cards are the
# page's own tags — a role the container cannot put on them without reaching into what it was
# handed.
export tag CardContainer
	# A row that scrolls has to be reachable by keyboard, or the cards past the edge can only
	# be seen with a mouse. `tabindex` is set on the element rather than written into the
	# markup: Imba puts a value of ours through the `tabIndex` property, and a property set to
	# null reads back as 0, which would put a grid that does not scroll into the tab order.
	def rendered
		if store.scrolls
			self.setAttribute('tabindex', '0')
		else
			self.removeAttribute('tabindex')

	<self.spectrum-CardContainer
		.spectrum-CardContainer--scrolls=store.scrolls
		.spectrum-CardContainer--padded=store.padded
		role=(store.label ? 'group' : null)
		ariaLabel=(store.label or null)
		style=store.layoutStyle
	>
		<slot>

connectStore(CardContainer, CardContainerStore)
