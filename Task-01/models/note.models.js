const mongoose = require('mongoose')

const noteSchema = mongoose.Schema({

    content: {
        type: String,
        required: true,
        trim: true
    },

    expiresAt: {
        type: Date,
        required: true,
        expires: 0
    },

    burnAfterRead: {
        type: Boolean,
        default: false
    }

})

const Note = mongoose.model('Note', noteSchema)

module.exports = Note