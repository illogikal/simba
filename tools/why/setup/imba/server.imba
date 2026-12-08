import express from 'express'
import index from './app/index.html'

const app = express!
app.get('/') do(req, res) res.send(index.body)
imba.serve app.listen(process.env.PORT or 3000)
