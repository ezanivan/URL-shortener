import {type Request,type Response,type NextFunction,} from "express"
import AppError from "../AppError.js"
const errorsMap:Record<string,{message:string,status:number}> = {
    "ValidationError":{message:"invalid input",status:400},
    "CodeNotFound":{message:"code could not be found",status:404},
    "AliasAlreadyExists":{message:"alias already in use",status:409},
}
export default (error:Error,req:Request,res:Response,next:NextFunction)=>{
    if (error instanceof AppError) {
        const errorDetails = errorsMap[error.code] 
        if(errorDetails !== undefined)
            return res.status(errorDetails.status).json({"error":errorDetails.message})
    }
    res.status(500).send("server error")
    console.log(error)
    next()
}