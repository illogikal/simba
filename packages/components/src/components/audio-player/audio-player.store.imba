import { types } from 'mobx-state-tree'
import { storeActions, storeFactory } from '../../lib/store-tag'

export const AUDIO_PLAYER_SIZES = ['S', 'M', 'L']

# What the clock shows: 1:04, or 1:02:03 once there is an hour to show.
export const formatTime = do(seconds)
	return '--:--' unless Number.isFinite(seconds) and seconds >= 0
	const whole = Math.floor(seconds)
	const parts = [Math.floor(whole / 3600), Math.floor(whole % 3600 / 60), whole % 60]
	parts.shift! unless parts[0]
	parts.map(do(part, at) at == 0 ? String(part) : String(part).padStart(2, '0')).join(':')

# Everything an AudioPlayer shows. Add a field per attribute; `<AudioPlayer src='…'>` sets it.
export const AudioPlayerStore = types.model('AudioPlayerStore', {
	# The sound to play. Anything an <audio> element can load: a file, a stream, a data URI.
	src: types.optional(types.string, '')
	# What is playing, shown beside the controls. An empty label leaves the row out.
	label: types.optional(types.string, '')
	size: types.optional(types.enumeration('AudioPlayerSize', AUDIO_PLAYER_SIZES), 'M')
	# Start as soon as the sound can play. Browsers only allow this when it is also muted.
	autoplay: types.optional(types.boolean, no)
	loop: types.optional(types.boolean, no)
	# Offer the sound as a download, beside the other controls.
	download: types.optional(types.boolean, no)
	# Draw the sound's waveform over the scrubber, the part already played in the accent color.
	# Worked out from the sound itself in the browser (lib/waveform.ts), so the sound has to be
	# one the page may fetch: from its own site, or another that allows it (CORS).
	waveform: types.optional(types.boolean, no)
	disabled: types.optional(types.boolean, no)

	# Below: what a page can ask the sound to do. The tag keeps these in step with the audio
	# element, so setting one here plays, mutes or speeds it up, and working the controls
	# comes back here. What the element reports instead — where it has got to, how long it is,
	# whether it failed to load — is the tag's, because nobody sets it.
	playing: types.optional(types.boolean, no)
	muted: types.optional(types.boolean, no)
	# 0 to 1, as the audio element counts it
	volume: types.optional(types.number, 1)
	# how fast it plays: 1 is as recorded
	rate: types.optional(types.number, 1)
}).views(do(store)
	{
		get sizeClass
			"spectrum-AudioPlayer--size{store.size}"

		# S and L players take the button size either side of the middle one.
		get buttonSize
			store.size == 'S' ? 'S' : store.size == 'L' ? 'L' : 'M'

		# the scrubber's size, the same step as the buttons
		get sliderSize
			store.size == 'S' ? 'S' : store.size == 'L' ? 'L' : 'M'

		# The speaker wears as many waves as there is sound to hear. Spectrum draws three of
		# these — off, one wave, two — and no more, so two waves is as loud as the icon gets.
		get volumeIcon
			return 'VolumeOff' if store.muted or store.volume == 0
			store.volume < 0.5 ? 'VolumeOne' : 'VolumeTwo'

		get playIcon
			store.playing ? 'Pause' : 'Play'

		get rateLabel
			"{store.rate}×"
	}
).actions(do(store)
	{
		...storeActions(store)

		setPlaying: do(playing) store.playing = !!playing
		setMuted: do(muted) store.muted = !!muted
		setVolume: do(volume) store.volume = Math.min(1, Math.max(0, volume))
		setRate: do(rate) store.rate = rate
		toggle: do store.playing = !store.playing
	}
)

# An AudioPlayerStore from loose values (invalid ones are dropped instead of throwing).
export const createAudioPlayerStore = storeFactory(AudioPlayerStore)
