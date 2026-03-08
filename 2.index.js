//setup mongodb as a database
//has a free plan to create account
//its possible to run mongo db locally but use the online version that store everything on the cloud

import app from "./3.server.js"
import mongodb from "mongodb"
import ReviewsDAO from ".dao/reviewsDAO.js"


const MongoClient = mongodb.MongoClient
const mongo_username = process.env['MONGO_USERNAME']
const mongo_password = process.env['MONGO_PASSWORD']
const uri = `mongodb+srv://${mongo_username}:${mongo_password}@cluster0.ayr9czp.mongodb.net/?retryWrites=true&w=majority` //this is a connection string

const port = 8000

MongoClient.connect(uri,
    {
        maxPoolSize: 50, //max number of people that can connect each time
        wtimeoutMS: 2500, //how long a connection can be trying to connect before it times out
        useNewUrlParser: true
    }
)
.catch(err =>{
    console.error(err.stack)
    process.exit(1)
}) //catch any errors that happened when trying to connect to external source
.then( async client => {
    app.listen(port, () => {
        console.log(`listening on port ${port}`)
    })
})





