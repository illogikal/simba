import { connectStore } from 'simba/store-tag'
import { ActionButton } from 'simba/action-button'
import { AddressForm } from 'simba/address-form'
import { Button } from 'simba/button'
import { Divider } from 'simba/divider'
import { Heading } from 'simba/heading'
import { IllustratedMessage } from 'simba/illustrated-message'
import { InLineAlert } from 'simba/in-line-alert'
import { Meter } from 'simba/meter'
import { Radio, RadioGroup } from 'simba/radio'
import { Steplist } from 'simba/steplist'
import { Stepper } from 'simba/stepper'
import { TextField } from 'simba/text-field'
import { Thumbnail } from 'simba/thumbnail'
import { format } from 'simba/data/iban'
import { Box } from 'simba/box'
import { Flex } from 'simba/flex'
import { Spacer } from 'simba/spacer'
import { i18n, t } from '../../i18n/index'
import { money, pause } from '../pretend'
import { CheckoutStore, STEPS, FREE_SHIPPING } from './checkout.store'

def say key, options = {}
	t("showcase.checkout.{key}", options)

def cost value
	money(value, i18n.locale)

# The running total beside every step: what is in the basket and what it comes to.
tag CheckoutSummary
	prop checkout

	<self.showcase-Checkout-summary>
		<Box>
			<Flex direction='column'>
				<Heading level=3 size='S' noMargin=yes> say('summary.title')
				<Flex align='center'>
					<span.showcase-Grow> say('summary.items', count: checkout.count)
					<span> cost(checkout.subtotal)
				<Flex align='center'>
					<span.showcase-Grow> say('summary.shipping')
					<span> checkout.shipping ? cost(checkout.shipping) : say('summary.free')
				<Flex align='center'>
					<span.showcase-Grow> say('summary.tax')
					<span> cost(checkout.tax)
				<Divider size='S'>
				<Flex.showcase-Checkout-total align='center'>
					<span.showcase-Grow> say('summary.total')
					<span> cost(checkout.total)
				if checkout.toFreeShipping
					<Meter fullWidth=yes size='S' variant='informative' label=say('summary.freeShipping') value=checkout.subtotal max=FREE_SHIPPING
						valueLabel=say('summary.toGo', amount: cost(checkout.toFreeShipping))>
				else
					<p.showcase-Muted> say('summary.freeShippingDone')

# A checkout in four steps — basket, delivery, payment, review — with the total kept beside
# them. Each step decides whether Continue goes on; placing the order goes through a Button
# that shows it is busy, then a confirmation.
export tag CheckoutTemplate
	def place signal
		await pause(1400, signal)
		store.placed(String(Math.floor(100000 + Math.random! * 900000)))

	def ibanError
		return '' unless store.ibanTouched and store.ibanProblem
		say("payment.ibanErrors.{store.ibanProblem}")

	get steps
		STEPS.map(do(step) say("steps.{step}")).join(',')

	<self.showcase-Window.showcase-Checkout.showcase-Fill>
		<Flex direction='column' padding='300'>
			<Steplist steps=steps at=store.at interactive=yes label=say('title') @change.self=store.goTo($1.detail.at)>
			if store.order
				<InLineAlert variant='positive' header=say('done.title')>
					say('done.text', number: store.order)
				<div> <Button variant='secondary' treatment='outline' @click=store.startOver!> say('done.again')
			elif store.at == 0
				<Heading level=2 size='M' noMargin=yes> say('cart.title')
				if store.lines.length
					<Flex.showcase-Checkout-lines direction='column' gap='300' list=yes>
						for line in store.lines
							<Flex align='center'>
								<Thumbnail src="/images/showcase/album-{line.image}.jpg" size=700 cover=yes alt=''>
								<div.showcase-Grow>
									<strong> say("products.{line.id}.name")
									<div.showcase-Muted> say("products.{line.id}.detail")
								<Stepper label=say('cart.quantity') value=line.quantity min=0 max=9 quiet=yes autoWidth=yes
									@change.self=store.setQuantity(line.id, $1.detail.value)>
								<span.showcase-Checkout-price> cost(line.price * line.quantity)
								<ActionButton quiet=yes icon='Delete' hideLabel=yes label=say('cart.remove') @click=store.remove(line.id)>
				else
					<IllustratedMessage illustration='notFound' heading=say('cart.empty') description=say('cart.emptyHint')>
			elif store.at == 1
				<Heading level=2 size='M' noMargin=yes> say('shipping.title')
				<AddressForm store=store.address label=say('shipping.address') countries='US,CA,GB,DE,ES,JP,CN'>
				<RadioGroup label=say('shipping.delivery') value=store.delivery @change.self=(store.set('delivery', $1.detail.value))>
					<Radio value='standard' label=say('shipping.standard')>
					<Radio value='express' label=say('shipping.express')>
			elif store.at == 2
				<Heading level=2 size='M' noMargin=yes> say('payment.title')
				<RadioGroup label=say('payment.with') horizontal=yes value=store.pay @change.self=(store.set('pay', $1.detail.value))>
					<Radio value='iban' label=say('payment.iban')>
					<Radio value='card' label=say('payment.card')>
				<TextField fullWidth=yes label=say('payment.holder') autoComplete='name' value=store.holder
					@input.self=(store.set('holder', $1.detail.value))>
				if store.pay == 'iban'
					<TextField fullWidth=yes label=say('payment.ibanLabel') placeholder=say('payment.ibanPlaceholder')
						value=format(store.iban) helpText=say('payment.ibanHelp')
						validation=(ibanError! ? 'invalid' : (store.iban and !store.ibanProblem ? 'valid' : 'neutral'))
						errorText=ibanError! @input.self=store.setIban($1.detail.value) @change.self=store.set('ibanTouched', yes)>
				else
					<InLineAlert variant='info' header=say('payment.cardTitle')> say('payment.cardText')
			else
				<Heading level=2 size='M' noMargin=yes> say('review.title')
				<dl.showcase-Checkout-review>
					<dt> say('review.shipTo')
					<dd> store.address.oneLine or '—'
					<dt> say('review.delivery')
					<dd> say("shipping.{store.delivery}")
					<dt> say('review.payment')
					<dd> store.pay == 'iban' ? "{say('payment.iban')} · {format(store.iban)}" : say('payment.card')
			unless store.order
				<Flex.showcase-Checkout-nav align='center'>
					<Button variant='secondary' treatment='outline' disabled=(store.at == 0) @click=store.back!> say('back')
					<Spacer>
					if store.at < STEPS.length - 1
						<Button variant='accent' disabled=(store.at == 0 and !store.count) @click=store.next!> say('continue')
					else
						<Button variant='accent' action=place.bind(self) successLabel=say('review.placed')>
							say('review.place', total: cost(store.total))
		<aside.showcase-Panel> <CheckoutSummary checkout=store>

connectStore(CheckoutTemplate, CheckoutStore)

global css .showcase-Checkout
	grid-template-columns: minmax(0, 1fr) 20rem

global css .showcase-Checkout-price
	inline-size: 5rem
	text-align: end
	font-variant-numeric: tabular-nums

global css .showcase-Checkout-summary
	position: sticky
	top: var(--spectrum-spacing-300)

global css .showcase-Checkout-total
	font-weight: var(--spectrum-bold-font-weight)
	font-size: var(--spectrum-font-size-200)

global css .showcase-Checkout-nav
	padding-block-start: var(--spectrum-spacing-300)

global css .showcase-Checkout-review
	display: grid
	grid-template-columns: max-content 1fr
	gap: var(--spectrum-spacing-200) var(--spectrum-spacing-400)
	margin: 0

global css .showcase-Checkout-review dt
	color: var(--spectrum-neutral-subdued-content-color-default)

global css .showcase-Checkout-review dd
	margin: 0

global css @media(max-width: 1000px)
	.showcase-Checkout
		grid-template-columns: minmax(0, 1fr)
