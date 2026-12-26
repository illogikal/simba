import { Button, createButtonStore, namedError } from 'simba/button'
import { CodeBlock } from '../code-block'
import { Rich } from '../rich'
import { Picker } from 'simba/picker'
import { Checkbox } from 'simba/checkbox'
import { TextField } from 'simba/text-field'
import { Link } from 'simba/link'
import { ActionButton } from 'simba/action-button'
import { t } from '../../i18n/index'
import { CODE } from './form-submit-code'

# titles: t("formSubmit.sections.<id>")
const SECTIONS = ['demo', 'how', 'validation', 'errors', 'timeout', 'duplicates', 'offline', 'limits', 'partial', 'leaving', 'code']

# what the pretend server does: t("formSubmit.demo.modes.<id>")
const MODES = ['ok', 'partial', 'rejects', 'flaky', 'fails', 'slow', 'limited', 'expired']

const ANSWER = 1500 # how long the pretend server usually takes
const SLOW = 10000 # how long it takes when it's slow
const TIMEOUT = 6000 # when the button gives up
const SLOW_AFTER = 2000 # when the button says "Still sending…"
const LIMIT = 10 # seconds the rate limit asks to wait

# a pretend HTTP error, the shape a fetch wrapper would throw
def httpError status, extra = {}
	Object.assign(new Error(String(status)), { status: status }, extra)

# The example's labels stay in English like all code on the site; the live demo uses the
# page language.


# The form submit guide: a live form whose submit button goes through every state a real
# one meets (sent, partly sent, field errors, retries, failure, timeout, rate limit,
# expired session, offline, cancel), against a pretend server you pick, with a log of what
# that server received.
export tag FormSubmitPage
	send = createButtonStore(
		type: 'submit'
		successDuration: 2500
		errorDuration: 3000
		timeout: TIMEOUT
		slowAfter: SLOW_AFTER
		retries: 2
		retryDelay: 1000
	)
	values = { name: '', email: '' }
	errors = {}
	mode = 'ok'
	offline = no
	loggedIn = yes
	key = null
	queued = no # an offline send waits for the connection
	message = null # { kind: 'status' | 'error', text, login? }
	log = []
	stored = new Set

	# --- the pretend server ------------------------------------------------------------

	def record name, attempt, result
		log = [{ name: name, attempt: attempt, result: result }, ...log].slice(0, 8)
		imba.commit!

	# stores a message unless the key was stored before
	def keep name, attempt, key
		if stored.has(key)
			record(name, attempt, 'repeat')
		else
			stored.add(key)
			record(name, attempt, 'stored')

	# What one request does. The server's side runs to the end even when the browser stops
	# waiting (a timeout or a cancel): a slow request can still be stored later.
	def pretendSend signal, info
		throw namedError('OfflineError', 'offline') if offline
		const name = values.name
		const m = mode
		new Promise do(resolve, reject)
			signal.addEventListener('abort') do reject(signal.reason)
			setTimeout(&, m == 'slow' ? SLOW : ANSWER) do
				if m == 'expired' and !loggedIn
					record(name, info.attempt, 'expired')
					# quiet: nothing failed, the user only has to log in again
					reject(httpError(401, quiet: yes))
				elif m == 'rejects'
					record(name, info.attempt, 'rejected')
					reject(httpError(422, fields: { email: t("formSubmit.demo.errors.emailTaken") }))
				elif m == 'limited'
					record(name, info.attempt, 'limited')
					reject(httpError(429, retryAfter: LIMIT))
				elif m == 'fails' or (m == 'flaky' and info.attempt == 1)
					record(name, info.attempt, 'error')
					reject(httpError(503))
				else
					keep(name, info.attempt, info.key)
					m == 'partial' ? resolve({ warning: t("formSubmit.demo.partialWhy") }) : resolve({ ok: yes })

	# --- the form ----------------------------------------------------------------------

	def edit field, value
		values[field] = value
		errors[field] = null
		key = null # a changed message is a new message

	def check
		const found = {}
		found.name = t("formSubmit.demo.errors.nameRequired") unless values.name.trim!
		if !values.email.trim!
			found.email = t("formSubmit.demo.errors.emailRequired")
		elif !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(values.email.trim!)
			found.email = t("formSubmit.demo.errors.emailInvalid")
		found

	# after the next render, so the field is marked first
	def focusFirstError
		Promise.resolve(imba.commit!).then do
			self.querySelector('.docs-FormDemo [aria-invalid="true"]')..focus!

	def submit
		message = null
		queued = no
		errors = check!
		return focusFirstError! if Object.keys(errors).length
		key ||= globalThis.crypto..randomUUID ? globalThis.crypto.randomUUID! : String(Math.random!)
		const name = values.name
		try
			const result = await send.run(pretendSend.bind(self), key: key)
			message = { kind: 'status', text: result..warning ? t("formSubmit.demo.partial", name: name, why: result.warning) : t("formSubmit.demo.thanks", name: name) }
			values = { name: '', email: '' }
			key = null
		catch e
			if e.fields
				errors = e.fields
				focusFirstError!
			elif e.name == 'AbortError'
				message = { kind: 'status', text: t("formSubmit.demo.cancelled") }
			elif e.name == 'OfflineError'
				queued = yes
				message = { kind: 'status', text: t("formSubmit.demo.offline") }
			elif e.name == 'TimeoutError'
				message = { kind: 'error', text: t("formSubmit.demo.timedOut", seconds: TIMEOUT / 1000) }
			elif e.status == 429
				message = { kind: 'error', text: t("formSubmit.demo.limited") }
			elif e.status == 401
				message = { kind: 'error', text: t("formSubmit.demo.expired"), login: yes }
			else
				message = { kind: 'error', text: t("formSubmit.demo.failedAll", tries: send.retries + 1) }
		imba.commit!

	def setOffline value
		offline = value
		# back online: the queued message sends by itself
		submit! if !offline and queued

	def setMode value
		mode = value
		loggedIn = value != 'expired'

	def logIn
		loggedIn = yes
		message = { kind: 'status', text: t("formSubmit.demo.loggedIn") }

	def mount
		#leave = do(e)
			if send.pending or values.name or values.email
				e.preventDefault!
				e.returnValue = ''
		globalThis.addEventListener('beforeunload', #leave)

	# leaving the page mid-send stops the request
	def unmount
		globalThis.removeEventListener('beforeunload', #leave)
		send.cancel!

	def render
		# the button's words follow the page language
		send.update(
			label: t("formSubmit.demo.send")
			pendingLabel: t("formSubmit.demo.pending")
			successLabel: t("formSubmit.demo.sent")
			warningLabel: t("formSubmit.demo.partlySent")
			errorLabel: t("formSubmit.demo.failed")
			slowLabel: t("formSubmit.demo.stillSending")
			waitLabel: t("formSubmit.demo.wait")
		)
		<self.docs-Guide>
			<h1.docs-H1> t("guides.formSubmit")
			<p.docs-DocPage-description> <Rich text=t("formSubmit.description")>

			<nav.docs-Guide-toc aria-label=t('getStarted.toc')>
				for id in SECTIONS
					<Link href="#{id}" quiet> t("formSubmit.sections.{id}")

			<section id='demo'>
				<h2.docs-H2> t("formSubmit.sections.demo")
				<p> t("formSubmit.demo.intro")
				<div.docs-FormDemo>
					<div.docs-FormDemo-server>
						# simba controls: their `change` carries a detail, and the native events inside
						# them, which bubble up after it without one, are passed over
						<Picker
							label=t("formSubmit.demo.server")
							options=MODES.map(do(id) "{id}={t("formSubmit.demo.modes.{id}")}\n").join('')
							value=mode
							disabled=send.pending
							@change=(setMode(e.detail.value) if e.detail and e.detail.value)
						>
						<Checkbox
							label=t("formSubmit.demo.pretendOffline")
							checked=offline
							@change=(setOffline(e.detail.checked) if e.detail)
						>
					<form.docs-FormDemo-form noValidate=yes @submit.prevent=submit>
						<fieldset.docs-FormDemo-fields disabled=send.pending>
							# TextField draws the label, and the error under the field in place of a span
							# of our own, tied to it for a screen reader; its input is `fs-name-input`.
							<TextField#fs-name.docs-FormDemo-field
								label=t("formSubmit.demo.name")
								value=values.name
								autoComplete='name'
								validation=(errors.name ? 'invalid' : 'neutral')
								errorText=(errors.name or '')
								clearable=no
								fullWidth=yes
								@input=(edit('name', e.detail.value) if e.detail)
							>
							<TextField#fs-email.docs-FormDemo-field
								label=t("formSubmit.demo.email")
								type='email'
								value=values.email
								autoComplete='email'
								validation=(errors.email ? 'invalid' : 'neutral')
								errorText=(errors.email or '')
								clearable=no
								fullWidth=yes
								@input=(edit('email', e.detail.value) if e.detail)
							>
						<div.docs-FormDemo-actions>
							<Button store=send>
							if send.pending
								<Button variant='secondary' treatment='outline' @click=send.cancel!> t("formSubmit.demo.cancel")
						# one block for both messages: the (empty) status line takes no room
						<div.docs-FormDemo-messages>
							<p.docs-FormDemo-status role='status'>
								if message and message.kind == 'status'
									message.text
							if message and message.kind == 'error'
								<p.docs-FormDemo-error role='alert'>
									message.text
									if message.login
										" "
										<ActionButton quiet size='S' label=t("formSubmit.demo.logIn") @click=logIn>
					<div.docs-FormDemo-log>
						<h3.docs-FormDemo-logTitle> t("formSubmit.demo.logTitle")
						if log.length
							<ol>
								for entry in log
									<li> t("formSubmit.demo.log.{entry.result}", name: entry.name, attempt: entry.attempt)
						else
							<p> t("formSubmit.demo.logEmpty")

			<section id='how'>
				<h2.docs-H2> t("formSubmit.sections.how")
				<ol>
					<li> <Rich text=t("formSubmit.how.store")>
					<li> <Rich text=t("formSubmit.how.submit")>
					<li> <Rich text=t("formSubmit.how.pending")>
					<li> <Rich text=t("formSubmit.how.success")>

			for id in ['validation', 'errors', 'timeout', 'duplicates', 'offline', 'limits', 'partial', 'leaving']
				<section id=id>
					<h2.docs-H2> t("formSubmit.sections.{id}")
					<p> <Rich text=t("formSubmit.{id}.body")>

			<section id='code'>
				<h2.docs-H2> t("formSubmit.sections.code")
				<CodeBlock title='contact-form.imba' language='imba' code=CODE>
				<p> <Rich text=t("formSubmit.code.action")>
