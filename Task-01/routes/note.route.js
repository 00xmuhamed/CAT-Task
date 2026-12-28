const express = require('express')

const router = express.Router()

const {
    addNote,
    getOneNote,
    deleteNote
} = require('../controller/note.controller')


router.post('/', addNote)

router.get('/:id', getOneNote)

router.delete('/:id', deleteNote)


module.exports = router