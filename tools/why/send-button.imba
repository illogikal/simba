import { theme } from 'simba/theme'
import { Button } from 'simba/button'

theme.apply!
const send = do new Promise(do(done) setTimeout(done, 1000))
imba.mount <Button action=send timeout=5000
	successLabel='Sent' errorLabel='Failed'> "Send"
