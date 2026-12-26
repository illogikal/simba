import { connectStore } from 'simba/store-tag'
import { Button, namedError } from 'simba/button'
import { Checkbox } from 'simba/checkbox'
import { Heading } from 'simba/heading'
import { Icon } from 'simba/icon'
import { InLineAlert } from 'simba/in-line-alert'
import { Link } from 'simba/link'
import { TextField } from 'simba/text-field'
import { Flex } from 'simba/flex'
import { t } from '../../i18n/index'
import { pause } from '../pretend'
import { LoginStore } from './login.store'

# A sign-in screen: a brand panel beside a form that checks itself as you go and signs in
# through a Button that shows it is busy, then says it worked.
export tag LoginTemplate
	def field name
		store.shows(name) ? 'invalid' : 'neutral'

	def problem name
		const key = store.problemWith(name)
		key ? t("showcase.login.errors.{key}") : ''

	def signIn signal
		store.submit!
		# a ValidationError puts the button back as it was: the fields already say what to fix
		throw namedError('ValidationError', 'invalid') unless store.isValid
		await pause(1200, signal)
		store.finish!

	<self.showcase-Window.showcase-Login>
		<aside.showcase-Login-brand>
			<Icon name='Lock' size='XL'>
			<Heading level=2 size='L'> t("showcase.login.brandTitle")
			<p> t("showcase.login.brandQuote")
			<p.showcase-Login-author> t("showcase.login.brandAuthor")
		<div.showcase-Panel.showcase-Login-form>
			if store.signedInAs
				<Flex direction='column'>
					<InLineAlert variant='positive' header=t("showcase.login.welcomeTitle")>
						t("showcase.login.welcome", email: store.signedInAs)
					<Button variant='secondary' treatment='outline' @click=store.signOut!> t("showcase.login.signOut")
			else
				<form.showcase-Stack noValidate=yes @submit.prevent @focusout=(store.touch($1.target.name) if $1.target.name)>
					<Heading level=3 size='M'> t("showcase.login.title")
					<p.showcase-Muted> t("showcase.login.subtitle")
					<TextField name='email' type='email' autoComplete='email' fullWidth=yes required=yes
						label=t("showcase.login.email") placeholder=t("showcase.login.emailPlaceholder")
						value=store.email validation=field('email') errorText=problem('email')
						@input.self=(store.set('email', $1.detail.value))>
					<TextField name='password' type='password' autoComplete='current-password' fullWidth=yes required=yes
						label=t("showcase.login.password") helpText=t("showcase.login.passwordHelp")
						value=store.password validation=field('password') errorText=problem('password')
						@input.self=(store.set('password', $1.detail.value))>
					<Flex.showcase-Login-options align='center'>
						<Checkbox label=t("showcase.login.remember") checked=store.remember
							@change.self=(store.set('remember', $1.detail.checked))>
						<span.showcase-Muted> <Link href='#' quiet> t("showcase.login.forgot")
					<Button variant='accent' fullWidth=yes action=signIn.bind(self)
						successLabel=t("showcase.login.signedIn")> t("showcase.login.signIn")
					<p.showcase-Muted.showcase-Login-signup>
						t("showcase.login.noAccount")
						" "
						<Link href='#'> t("showcase.login.signUp")

connectStore(LoginTemplate, LoginStore)

global css .showcase-Login
	grid-template-columns: minmax(0, 1fr) minmax(0, 1fr)
	min-block-size: 32rem

global css .showcase-Login-brand
	display: flex
	flex-direction: column
	justify-content: flex-end
	gap: var(--spectrum-spacing-200)
	padding: var(--spectrum-spacing-500)
	color: var(--spectrum-white)
	background: linear-gradient(160deg, var(--spectrum-accent-color-900), var(--spectrum-accent-color-1100))

global css .showcase-Login-brand .spectrum-Heading
	color: inherit

global css .showcase-Login-brand p
	margin: 0
	font-size: var(--spectrum-font-size-200)
	line-height: 1.5

global css .showcase-Login-brand .showcase-Login-author
	font-size: var(--spectrum-font-size-100)
	opacity: 0.8

global css .showcase-Login-form
	display: grid
	align-content: center
	justify-items: stretch
	padding: var(--spectrum-spacing-500)
	max-inline-size: 26rem
	margin-inline: auto
	inline-size: 100%
	box-sizing: border-box

global css .showcase-Login-options
	justify-content: space-between

global css .showcase-Login-signup
	text-align: center

# On a narrow screen the form is the whole card.
global css @media(max-width: 900px)
	.showcase-Login
		grid-template-columns: minmax(0, 1fr)
	.showcase-Login-brand
		display: none
