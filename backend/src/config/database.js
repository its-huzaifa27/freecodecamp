import mongoose from "mongoose";

const connectDB = async() => {
    try {
        const connectionInstance = await mongoose.connect
        (`${process.env.MONGODB_URI}`)
        console.log(`\n mongoose connected ${connectionInstance.connection.host}`)
    } catch (error) {
        console.log('connection to database is failed')
        process.exit(1)
    }
}
export default connectDB;