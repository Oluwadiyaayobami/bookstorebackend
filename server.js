const express = require('express');
const dbconection = require('./database/db.js')
const env = require('dotenv').config();
const server = express()
const bookrouthes = require('./routes/books-routes.js')


const port = process.env.port
server.listen(port,()=>console.log(`server listen at port ${port}`))
dbconection()

// middlewera 
server.use(express.json())
// routhes
server.use('/api',bookrouthes)