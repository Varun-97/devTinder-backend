import mongoose from "mongoose"

const connnectDB = async () => {
    try {
        await mongoose.connect(process.env.DB_CONNECTION_SECRET)
        console.log("Db connected successfully")
    } catch (error) {
        console.log("Error while connecting DB", error)
    }
}

export default connnectDB