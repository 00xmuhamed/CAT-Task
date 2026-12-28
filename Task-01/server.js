const app = require('./app')
const connectDb = require('./config/connectDb')

const port = process.env.PORT


async function startServer() {

    await connectDb()

    app.listen(port, () => {
        console.log(`Server is running in port: ${port}`)
    })

}

startServer()