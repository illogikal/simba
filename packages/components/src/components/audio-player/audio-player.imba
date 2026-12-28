# All of the AudioPlayer's styles. Spectrum ships no CSS for this one, so every rule in
# audio-player.styles.imba is ours, written from Spectrum's tokens.
import './audio-player.styles'
# the speed button is a button of ours, so it presses like every other one
import '../../lib/press.styles'
import { AudioPlayerStore, formatTime } from './audio-player.store'
import { connectStore } from '../../lib/store-tag'
import { ActionButton } from '../action-button/action-button'
import { Icon } from '../icon/icon'
import { Slider } from '../slider/slider'
import { Dial } from '../dial/dial'
import { Well } from '../well/well'
import { Link } from '../link/link'
import { strings } from '../../lib/strings'
import { loadPeaks } from '../../lib/waveform'

export * from './audio-player.store'

# what the speed button steps through, in the order it steps
const RATES = [1, 1.5, 2, 0.5]

# Spectrum audio player: play, pause, scrub, and set how loud and how fast. Its own data lives
# in an AudioPlayerStore (audio-player.store.imba).
#
#   <AudioPlayer src='/sounds/take-1.mp3'>
#   <AudioPlayer src=url label='Interview, take 1' size='L' download>
#   <AudioPlayer store=myStore>
#
# Spectrum has no audio player of its own, so this one is built from the parts that are here:
# a Well for the frame, action buttons for play and mute, a Slider for the scrubber, a Dial for
# the volume, and a Link for the download. The speed is a small text button, because no icon
# says 1.5×.
#
# The sound itself is a plain `<audio>` element, hidden: it is the thing that plays, and the
# store follows what it reports rather than guessing. A page can set `playing`, `muted`,
# `volume`, `rate` or `currentTime` on the store and the element is asked to match.
#
# Keyboard: the controls are buttons and range inputs, so everything is reachable and the
# arrow keys work on the scrubber and the volume as they do anywhere else. Space on the play
# button plays and pauses; there is no global space shortcut, which would take the key away
# from whatever else is on the page.
export tag AudioPlayer
	# What the element reports rather than what a page sets: where the sound has got to, how
	# long it turned out to be, and whether it could be loaded at all. These live here and not
	# in the store, because nothing sets them from outside.
	currentTime = 0
	duration = 0
	failed = no

	# the waveform's bars, 0 to 1, for the sound they were worked out for
	peaks = []
	peaksFor = ''

	get audio
		$audio

	# Asks for the bars once per sound, only while `waveform` is on.
	def wantPeaks
		return unless store.waveform and store.src
		return if peaksFor == store.src
		const src = store.src
		peaksFor = src
		peaks = []
		const found = await loadPeaks(src)
		return unless peaksFor == src
		peaks = found
		imba.commit!

	# a bar's height out of 100: at most 80, and at least 4 so a quiet stretch still shows
	def barHeight peak
		Math.max(4, peak * 80)

	# A press on the waveform seeks there, as a press on the scrubber does. The bars are a picture
	# for the eye; the Slider under them is what the keyboard and a screen reader use.
	def seekWave e
		return unless usable and $wave
		const box = $wave.getBoundingClientRect!
		return unless box.width > 0
		let fraction = (e.clientX - box.left) / box.width
		fraction = 1 - fraction if window.getComputedStyle($wave).direction == 'rtl'
		const to = Math.min(1, Math.max(0, fraction)) * duration
		currentTime = to
		audio.currentTime = to
		imba.commit!

	get ready
		!failed and store.src != '' and duration > 0

	get usable
		ready and !store.disabled

	get idle
		store.disabled or !ready

	# How far along, 0 to 100, for the scrubber and its fill.
	get progress
		return 0 unless duration > 0
		Math.min(100, Math.max(0, currentTime / duration * 100))

	get elapsedLabel
		formatTime(currentTime)

	get durationLabel
		ready ? formatTime(duration) : '--:--'

	get timeLabel
		"{elapsedLabel} / {durationLabel}"

	def playPause
		return unless usable
		store.setPlaying(!store.playing)

	def toggleMute
		return unless usable
		store.setMuted(!store.muted)

	def stepRate
		return unless usable
		store.setRate(RATES[(RATES.indexOf(store.rate) + 1) % RATES.length])

	# The Slider and the Dial each say where they are in their event's detail.
	def scrub e
		e.stopPropagation!
		return unless usable and e.detail
		const to = Number(e.detail.value) / 100 * duration
		return unless Number.isFinite(to)
		currentTime = to
		audio.currentTime = to

	def setVolume e
		e.stopPropagation!
		return unless e.detail
		store.setVolume(Number(e.detail.value) / 100)
		store.setMuted(no) if store.volume > 0

	# what the download is saved as: the file's own name, from the end of its address
	get downloadName
		const last = String(store.src).split(/[?#]/)[0].split('/').pop() or ''
		try
			return decodeURIComponent(last) or 'audio'
		catch error
			return last or 'audio'

	# What the element reports is what the store says: a sound that ends, a file that will not
	# load, or a user pausing from the operating system's own controls all land here.
	def handlePlay
		store.setPlaying(yes)

	def handlePause
		store.setPlaying(no)

	def handleEnded
		store.setPlaying(no)
		currentTime = 0

	def handleTime
		currentTime = audio.currentTime
		imba.commit!

	def handleLoaded
		failed = no
		duration = Number.isFinite(audio.duration) ? audio.duration : 0
		currentTime = audio.currentTime
		imba.commit!

	def handleError
		failed = yes
		duration = 0
		store.setPlaying(no)
		imba.commit!

	# The element is told what the store wants, and only where the two differ: setting
	# `currentTime` to what it already is would stutter the sound, and calling play() on every
	# render would fight the user.
	def rendered
		wantPeaks!
		return unless audio
		# the attribute, not the property: the property gives back the absolute URL the browser
		# worked out, which never equals the path a page wrote, and setting src again reloads
		# the sound and drops it back to the beginning
		if audio.getAttribute('src') != store.src and store.src
			audio.setAttribute('src', store.src)
			failed = no
		audio.muted = store.muted
		audio.volume = store.volume
		audio.playbackRate = store.rate
		audio.loop = store.loop
		if store.playing and audio.paused
			# a browser can refuse to play — autoplay rules, a file it cannot decode — and says
			# so by rejecting the promise rather than by throwing
			const started = audio.play!
			started and started.catch do store.setPlaying(no)
		elif !store.playing and !audio.paused
			audio.pause!

	def render
		<self.spectrum-AudioPlayer.{store.sizeClass}
			.is-disabled=idle
			role='group'
			ariaLabel=(store.label or strings.audioPlayer)
		>
			<Well.spectrum-AudioPlayer-frame>
				# `auto`, not `metadata`: a player whose scrubber can be dragged has to be able to
				# seek, and a browser will not seek into a stretch it has not fetched
				<audio$audio.spectrum-AudioPlayer-audio
					preload='auto'
					autoplay=store.autoplay
					@play=handlePlay
					@pause=handlePause
					@ended=handleEnded
					@timeupdate=handleTime
					@loadedmetadata=handleLoaded
					@error=handleError
				>
				if store.label
					<div.spectrum-AudioPlayer-label> store.label
				if store.waveform and peaks.length
					# one bar per stretch of the sound; those before the playhead in the accent color
					<svg$wave.spectrum-AudioPlayer-waveform
						viewBox="0 0 {peaks.length} 100"
						preserveAspectRatio='none'
						aria-hidden='true'
						focusable='false'
						@pointerdown=seekWave
					>
						# The loudest bar takes four fifths of the height, not all of it, so the bars
						# never touch the edges and a steady sound reads as a band, not a block.
						for peak, at in peaks
							<rect.spectrum-AudioPlayer-bar
								.is-played=((at + 0.5) / peaks.length * 100 <= progress)
								x=(at + 0.15)
								width=0.7
								y=(50 - barHeight(peak) / 2)
								height=barHeight(peak)
							>
				<div.spectrum-AudioPlayer-controls>
					<ActionButton
						icon=store.playIcon
						label=(store.playing ? strings.pause : strings.play)
						hideLabel=yes
						quiet=yes
						size=store.buttonSize
						toggles=no
						disabled=idle
						@click=playPause
					>
					# the time in words for a screen reader — "1:12 of 3:40", not "33"
					<Slider.spectrum-AudioPlayer-scrubber
						label=strings.seek
						hideLabel=yes
						showValue=no
						min=0
						max=100
						step=0.1
						value=progress
						valueText="{elapsedLabel} {strings.of} {durationLabel}"
						filled=yes
						size=store.sliderSize
						disabled=idle
						@input=scrub
						@change=scrub
					>
					<div.spectrum-AudioPlayer-time> timeLabel
					<ActionButton
						icon=store.volumeIcon
						label=(store.muted ? strings.unmute : strings.mute)
						hideLabel=yes
						quiet=yes
						size=store.buttonSize
						toggles=no
						disabled=idle
						@click=toggleMute
					>
					<Dial.spectrum-AudioPlayer-volume
						label=strings.volume
						hideLabel=yes
						unit='%'
						min=0
						max=100
						step=1
						value=(store.muted ? 0 : Math.round(store.volume * 100))
						size='S'
						disabled=idle
						@input=setVolume
						@change=setVolume
					>
					<button.spectrum-AudioPlayer-rate.spectrum-Pressable
						type='button'
						disabled=idle
						ariaLabel="{strings.playbackSpeed}, {store.rateLabel}"
						@click=stepRate
					> store.rateLabel
					if store.download
						# a download is a link, not a button: it is the one control here that goes
						# somewhere, and a person may well want it in a new tab
						<Link.spectrum-AudioPlayer-download
							href=store.src
							download=downloadName
							quiet=yes
							disabled=!ready
						>
							<Icon name='Download' size='S' label=strings.download>
				if failed
					<div.spectrum-AudioPlayer-failed role='status'> strings.soundFailed

connectStore(AudioPlayer, AudioPlayerStore)
