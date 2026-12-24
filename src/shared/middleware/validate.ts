import {type RequestHandler} from "express"

import z from "zod"
import AppError from "../AppError.js"

type Location = "body" | "params" | "query"
type Schema = z.ZodType

export default function 
    validate<S extends Partial<Record<Location,Schema>>>(userInput:S):
    RequestHandler{
        
    return (req,res, next)=>{
        const errors:Partial<Record<Location,z.ZodError>> = {}
        for (const location of Object.keys(userInput) as Array<keyof S & Location> ) {
            const schema = userInput[location]
            if (schema == undefined) continue // even though schema can never be undefined this is here so typescript doesnt mark it as an error
            const result = z.safeParse(schema,req[location])
            if (!result.success){
                errors[location] = result.error
                continue
            }
            req[location] = result.data as any
        }
        if (Object.keys(errors).length > 0){
            throw new AppError("ValidationError")
        }
        next()
    }
}