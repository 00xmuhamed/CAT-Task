const mongoose = require('mongoose')

const connectDb = async () => {
    try {

        const connection = await mongoose.connect(process.env.MONGODB_URI)

        console.log(`db connecting ${connection.connection.name}`)

    } catch (error) {

        console.log(error.message)
        process.exit(1)

    }
}

module.exports = connectDb