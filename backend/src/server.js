import express from "express"
import notesRoutes from "../src/routes/notesRoutes.js"
import { connectDB } from "../config/db.js"
import dotenv from "dotenv"

dotenv.config()

const PORT = process.env.PORT

const app = express()

app.use(express.json())

connectDB()

app.use("/api/notes",notesRoutes)

app.listen(PORT, () => [
    console.log("success",PORT)
])