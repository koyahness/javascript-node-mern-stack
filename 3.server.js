//create an express server
import express from 'express'
import cors from 'cors' //helps with cross origin resource sharing
import reviews from "./api/reviews.route.js" //url routes will be separate from server files

const app = express() //load express into it to use to create server

app.use(cors()) //allow to use middleware
app.use(express.json) //allows server to accept and read json

//initial routes to use from the reviews file
app.use("/api/v1/reviews", reviews)

app.use("*", (req, res) => res.status(404).json({error: "not found"}))

//export app as a module, allow to import app in the file that access the databsase, file to run to get server running
//when running using code between file use export
export default app




