const express = require('express')
// import express from "express"
const app = express()
require('@dotenvx/dotenvx').config();


const port = process.env.PORT || 3000


app.get('/', (req, res) => {
  res.send('Hello World!')
})

app.get('/about', (req, res) => {
    res.send('About Page');
})

app.get('/login', (req, res) => {
    res.send('<h1>Please login into your account</h1>');
})
app.get('/signup', (req, res) => {
    res.send('<h2>Please signup for an account</h2>');
})

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`)
})