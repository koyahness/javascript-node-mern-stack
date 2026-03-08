//create an express server
import express from 'express'
import cors from 'cors' //helps with cross origin resource sharing
import reviews from "./api/reviews.route.js" //url routes will be separate from server files

const app = express() //load express into it to use to create server

app.use(cors())
app.use(express.json)




