// import mongoose from "mongoose";


// const connectDB=async()=>{

//     mongoose.connection.on("connected",()=>{
//         console.log("DB connected")
//     })

//  await mongoose.connect(`${process.env.MONGODB_URI}/ecommers-first`)
// }


// export default connectDB


import mongoose from "mongoose";


const connectDB = async () => {
    try {
       const connectionInstance= await mongoose.connect(`${process.env.MONGODB_URI}/ecommers-first`);
        console.log(`/n MongoDB connected !! DB HOST:${connectionInstance.connection.host}`);
    } catch (error) {
        console.error("Error connecting to MongoDB:", error);
        process.exit(1); // Exit the process with an error code
    }   
};

export default connectDB;


