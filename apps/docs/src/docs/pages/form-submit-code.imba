export const CODE = """
import \{ Button, createButtonStore \} from 'simba/button'

const send = createButtonStore(
	label: 'Send', type: 'submit'
	successLabel: 'Sent', warningLabel: 'Partly sent', errorLabel: 'Failed'
	timeout: 10000, slowAfter: 3000, slowLabel: 'Still sending…'
	retries: 2, waitLabel: 'Try again in \{seconds\} s'
)

tag ContactForm
	values = \{ name: '', email: '' \}
	errors = \{\}       # per field, from the browser's checks or the server
	message = ''
	key = null        # one idempotency key per message, until it's stored
	queued = no       # offline: send when the connection is back

	def edit field, value
		values[field] = value
		errors[field] = null
		key = null      # a changed message is a new message

	def submit
		message = ''
		queued = no
		errors = check(values)                 # \{ email: 'Enter an email address' \} …
		return focusFirstError! if Object.keys(errors).length
		key ||= crypto.randomUUID!
		try
			const result = await send.run((do(signal) post('/contact', values, key, signal)), key: key)
			message = result.warning ? "Sent, but \{result.warning\}" : 'Sent. Thanks!'
			values = \{ name: '', email: '' \}
			key = null
		catch e
			if e.fields                           # 422: the server marks fields
				errors = e.fields
				focusFirstError!
			elif e.name == 'AbortError' then message = 'Sending cancelled.'
			elif e.name == 'OfflineError'
				queued = yes
				message = "You're offline; it sends when you're back."
			elif e.name == 'TimeoutError' then message = 'The server is slow. Press Send again; it won't be stored twice.'
			elif e.status == 429 then message = 'Too many attempts; wait a moment.'
			elif e.status == 401 then message = 'Your session expired. Log in again; your message is still here.'
			else message = "Couldn't send: \{e.message\}"

	# the request: the key lets the server ignore a repeat of the same message
	def post url, body, key, signal
		const res = await fetch(url, method: 'POST', body: JSON.stringify(body), signal: signal, headers: \{ 'Idempotency-Key': key \})
		return res.json! if res.ok
		const error = Object.assign(new Error("server said \{res.status\}"), status: res.status)
		error.fields = (await res.json!).fields if res.status == 422
		error.retryAfter = Number(res.headers.get('Retry-After')) if res.status == 429
		error.quiet = yes if res.status == 401   # only needs logging in again: no red button
		throw error

	def mount
		# offline: send once the connection is back
		window.addEventListener('online', #online = do submit! if queued)
		# unsent text or a send in progress: the browser asks before leaving
		window.addEventListener('beforeunload', #leave = do(e) e.preventDefault! if send.pending or values.name or values.email)

	def unmount
		window.removeEventListener('online', #online)
		window.removeEventListener('beforeunload', #leave)
		send.cancel!                           # leaving mid-send stops the request

	<self>
		<form noValidate=yes @submit.prevent=submit>
			<fieldset disabled=send.pending>
				<label> "Name"
					<input value=values.name @input=edit('name', e.target.value) aria-invalid=!!errors.name aria-describedby='name-error'>
				<span#name-error> errors.name
				# … the same for email
			<Button store=send>
			if send.pending
				<Button variant='secondary' treatment='outline' @click=send.cancel!> "Cancel"
			<p role='status'> message
"""