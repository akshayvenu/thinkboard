import mongoose from "mongoose"

export const connectDB = async()=>{
    try {
        await mongoose.connect(process.env.MONGO_URI)
    } catch (error) {
        console.log("error connecting DB" ,error)
        process.exit(1) //exit with failure
    }
}