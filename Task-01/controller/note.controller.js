const Note = require('../models/note.models')
const addNoteSchema = require('../validation/addNote.validation')
const mongoose = require('mongoose')


//  Add Note 

const addNote = async (req, res) => {

    try {

        await addNoteSchema.validate(req.body, {
            abortEarly: false,
            strict: true
        })

        const {
            content,
            expiresInSeconds,
            burnAfterRead
        } = req.body


        // Calculate expiration date

        const expiresAt = new Date(
            Date.now() + expiresInSeconds * 1000
        )

        if (Number.isNaN(expiresAt.getTime())) {
            return res.status(400).json({
                success: false,
                message: 'Invalid expiration date'
            })
        }


        // Create note

        const note = await Note.create({
            content,
            expiresAt,
            burnAfterRead
        })


        res.status(201).json({
            id: note._id,
            expiresAt: note.expiresAt
        })

    } catch (error) {

        if (error.name === 'ValidationError') {
            return res.status(400).json({
                success: false,
                message: error.errors
            })
        }

        res.status(500).json({
            success: false,
            message: 'Internal server error'
        })

    }
}


//  Get One Note 

const getOneNote = async (req, res) => {

    try {

        const { id } = req.params


        // Check ID

        if (!mongoose.isObjectIdOrHexString(id)) {
            return res.status(400).json({
                success: false,
                message: 'Invalid note ID'
            })
        }


        // Find note

        const note = await Note.findById(id)

        if (!note) {
            return res.status(404).json({
                success: false,
                message: 'Note not found'
            })
        }


        // Check expiration

        const now = Date.now()

        if (now >= note.expiresAt.getTime()) {

            await Note.findByIdAndDelete(id)

            return res.status(410).json({
                success: false,
                message: 'Note has expired'
            })
        }


        // Calculate remaining seconds

        const remainingSeconds = Math.ceil(
            (note.expiresAt.getTime() - now) / 1000
        )


        // Burn after read

        if (note.burnAfterRead) {

            const deletedNote = await Note.findOneAndDelete({
                _id: id,
                burnAfterRead: true,
                expiresAt: { $gt: new Date() }
            })

            if (!deletedNote) {
                return res.status(404).json({
                    success: false,
                    message: 'Note no longer available'
                })
            }
        }


        res.status(200).json({
            content: note.content,
            remainingSeconds
        })

    } catch (error) {

        res.status(500).json({
            success: false,
            message: 'Internal server error'
        })

    }
}


//  Delete Note 

const deleteNote = async (req, res) => {

    try {

        const { id } = req.params


        // Check ID

        if (!mongoose.isObjectIdOrHexString(id)) {
            return res.status(400).json({
                success: false,
                message: 'Invalid note ID'
            })
        }


        // Delete note

        const note = await Note.findByIdAndDelete(id)

        if (!note) {
            return res.status(404).json({
                success: false,
                message: 'Note not found'
            })
        }


        res.status(200).json({
            success: true,
            message: 'Note deleted successfully'
        })

    } catch (error) {

        res.status(500).json({
            success: false,
            message: 'Internal server error'
        })

    }
}


module.exports = {
    addNote,
    getOneNote,
    deleteNote
}