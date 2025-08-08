import express from 'express'
import { createMessage } from './utils.js'

const app = express()


app.get('/send-msg',(req,res) => 
    {
        createMessage()
        res.end()

    })

app.listen(3000,() => {
    console.log("server running at port:3000")
})