const express = require('express')
require('dotenv').config()

const noteRouter = require('./routes/note.route')


const app = express()


app.use(express.json())


app.use('/notes', noteRouter)


module.exports = app