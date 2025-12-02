const mongoose = require('mongoose');
const env = require('dotenv').config()
async function dbconection() {
    try{
        await mongoose.connect(process.env.Mongoose)
        console.log('conection made to mongoose db')
    }
    
    catch(error){
        console.error('database conection failed ',error)

    }

}

// const dbconection = mongoose.connect(process.env.mongoose).then(()=>console.log('conection made to mongooes db')).catch((e)=> console.log(e))
module.exports = dbconection
