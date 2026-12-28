const yup = require('yup')

const addNoteSchema = yup.object({

    content: yup.string()
        .required('Content is required')
        .matches(/\S/, 'Content cannot be empty'),

    expiresInSeconds: yup.number()
        .required('Expiration time is required')
        .integer('Expiration time must be an integer')
        .positive('Expiration time must be greater than zero'),

    burnAfterRead: yup.boolean()
        .optional()

}).required('Request body is required')

module.exports = addNoteSchema