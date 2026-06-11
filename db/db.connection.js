const mongoose = require("mongoose")

require("dotenv").config()

const mongoUri = process.env.MONGOURI

console.log("Mongo URI:", mongoUri)

const initializeDatabase = async () => {
    try {
        const connection = await mongoose.connect(mongoUri)
        if(connection){
            console.log("connected Successfully")
        }
    }
    catch (error) {
            console.log("Error loading data", error)
    }
    
}

module.exports = {initializeDatabase}
