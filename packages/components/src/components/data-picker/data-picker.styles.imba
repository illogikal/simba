# A DataPicker draws nothing of its own: the field inside it is a ComboBox, and the combo box's
# styles are what it looks like. All this file holds is the box around it, so `fullWidth` has
# something to act on — the same two rules every field wrapper in this library has.
import '../combo-box/combo-box.styles'

global css .spectrum-DataPicker-host
	display: inline-block

global css .spectrum-DataPicker-host.is-full-width
	display: block
	inline-size: 100%
