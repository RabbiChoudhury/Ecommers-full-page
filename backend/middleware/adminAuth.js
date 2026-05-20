import e from "express"
import jwt from "jsonwebtoken"

const adminAuth = (req,res,next)=>{
    try {
      const {token} = req.headers 
        if(!token){
            return res.json({success:false,message:"Unauthorized"})
        }
        const token_decoded = jwt.verify(token,process.env.JWT_SECRET_KEY)
        if(token_decoded !== process.env.ADMIN_EMAIL +process.env.ADMIN_PASSWORD){
            return res.json({success:false,message:"Unauthorized"})
            
        }
        next()

    } catch (error) {
        console.log(error)
        res.json({success:false,message:error.message})
    }
}

export default adminAuth