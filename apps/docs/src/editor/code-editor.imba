import './code-editor.css'
import { theme } from 'simba/theme'
import { t } from '../i18n/index'

let monacoPromise = null

# Loads the separately built Monaco bundle (see src/editor/monaco.ts) once, from the folder
# of the current build (server.ts puts the build's manifest in the page as __ASSETS__).
export def loadMonaco base = globalThis.__ASSETS__..monaco
	# no manifest entry: Monaco hasn't been built (the error shows in place of the editor)
	return Promise.reject(new Error(t('editor.notBuilt'))) unless base
	monacoPromise ||= new Promise do(resolve, reject)
		unless globalThis.document.querySelector('link[data-monaco]')
			const link = globalThis.document.createElement('link')
			link.rel = 'stylesheet'
			link.href = "{base}monaco.css"
			link.dataset.monaco = ''
			globalThis.document.head.appendChild(link)
		const url = "{base}monaco.js"
		import(url).then(do(mod) resolve(mod.monaco)).catch(do(e)
			monacoPromise = null
			reject(e)
		)

# Monaco editor for Imba code.
#
#   <CodeEditor value=code issues=errors @change=(apply e.detail)>
#
# - `change` fires (debounced) only for edits made by the user, never when `value` is set.
# - While the editor has focus, a new `value` is held back so it doesn't fight the user's
#   typing; it is applied when the editor loses focus.
# - `issues`: [{ line, message, severity: 'error' | 'warning' }] shown as squiggles.
export tag CodeEditor
	prop value = ''
	prop issues = []
	prop readonly = no
	prop language = 'imba'
	prop debounce = 250

	editor = null
	monaco = null
	failed = null
	#applying = no
	#timer = null
	#unsubscribe = null
	#mounts = 0

	get monacoTheme
		theme.resolvedColor == 'dark' ? 'imba-dark' : 'imba-light'

	def mount
		# Monaco loads asynchronously: when the tag is unmounted (and maybe mounted again) in
		# the meantime, only the latest mount may create the editor
		const current = ++#mounts
		try
			monaco = await loadMonaco!
		catch e
			failed = e.message or String(e)
			imba.commit!
			return
		return unless current == #mounts and self.isConnected and $host and !editor
		editor = monaco.editor.create($host,
			value: value
			language: language
			theme: monacoTheme
			readOnly: readonly
			automaticLayout: yes
			minimap: { enabled: no }
			scrollBeyondLastLine: no
			fontSize: 13
			fontFamily: 'var(--spectrum-code-font-family-stack, ui-monospace, Menlo, monospace)'
			tabSize: 4
			insertSpaces: no
			wordWrap: 'on'
			renderLineHighlight: 'none'
			padding: { top: 12, bottom: 12 }
		)
		editor.onDidChangeModelContent do
			return if #applying
			globalThis.clearTimeout(#timer)
			#timer = globalThis.setTimeout((do flush!), debounce)
		# leaving the editor sends a pending edit at once; the new `value` comes back on render
		editor.onDidBlurEditorText do
			#timer ? flush! : syncValue!
		#unsubscribe = theme.subscribe do monaco.editor.setTheme(monacoTheme)
		syncIssues!
		imba.commit!

	def unmount
		#mounts++
		globalThis.clearTimeout(#timer)
		#unsubscribe..call!
		editor..dispose!
		editor = null

	# sends the debounced edit now
	def flush
		globalThis.clearTimeout(#timer)
		#timer = null
		emit('change', editor.getValue!) if editor

	def syncValue
		return unless editor
		# an edit is still on its way to `value`: keep the editor's text
		return if #timer
		return if editor.hasTextFocus!
		return if editor.getValue! == value
		#applying = yes
		editor.setValue(value or '')
		#applying = no

	def syncIssues
		return unless editor and monaco
		const model = editor.getModel!
		const markers = (issues or []).map do(issue)
			const line = Math.max(1, Math.min(issue.line or 1, model.getLineCount!))
			{
				startLineNumber: line
				endLineNumber: line
				startColumn: 1
				endColumn: model.getLineMaxColumn(line)
				message: issue.message
				severity: issue.severity == 'warning' ? monaco.MarkerSeverity.Warning : monaco.MarkerSeverity.Error
			}
		monaco.editor.setModelMarkers(model, 'simba', markers)

	def rendered
		syncValue!
		syncIssues!
		editor..updateOptions(readOnly: readonly)

	<self.docs-CodeEditor>
		<div$host.docs-CodeEditor-host>
		if failed
			<p.docs-CodeEditor-message> t("editor.failed", error: failed)
		elif !editor
			<p.docs-CodeEditor-message> t("editor.loading")
