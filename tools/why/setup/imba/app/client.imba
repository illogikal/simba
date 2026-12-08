tag app-counter
	count = 0
	<self> <button @click=(count++)> "Clicked {count} times"

imba.mount <app-counter>
