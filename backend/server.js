import express from "express"
import cors from "cors"
import 'dotenv/config'
import { connect } from "mongoose"
import connectDB from "./config/mongodb.js"
import connectCloudinary from "./config/cloudinary.js"
import userRouter from "./routes/userRoute.js"
import productRouter from "./routes/productRoute.js"



// app config

const app=express()
const port = process.env.PORT || 4000
connectDB()
connectCloudinary()


// middlewares

app.use(express.json({
    // limit:"16kb"
    
}))

app.use(cors({
// origin:process.env.CORS_ORIGIN,
// credentials:true
}))

// app.use(express.urlencoded({
//     extended:true,
//     // limit:"16kb"
// }))


//api endpoints


app.use('/api/user',userRouter)
app.use('/api/product',productRouter)

app.get('/',(req,res)=>{
res.send("API working")
})




app.listen(port,()=>{
    console.log(`Server is running at http://localhost:${port}`)
})