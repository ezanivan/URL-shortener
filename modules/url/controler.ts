import * as schema from "./schema.js"
import {type Request,type Response} from "express"
import * as URLService from "./service.js"

export async function getMatchingURLRedirection(req:Request<schema.GetURLInput>,res:Response){
    const getURLInput:schema.GetURLInput = req.params
    try{
        res.status(301).redirect(await URLService.getUrlMatch(getURLInput))
    }catch(error){
        if (error instanceof Error && error.message === "CodeNotFound"){
            return res.sendFile("404.html",{root:"public"})
        }else{
            throw error
        }
    }
}

export async function getMatchingURL(req:Request<schema.GetURLInput>,res:Response){
    const getURLInput:schema.GetURLInput = req.params
    res.status(200).json({"longURL":await URLService.getUrlMatch(getURLInput)})
}

export async function deleteURLMatch(req:Request<schema.DeleteURLInput>,res:Response){
    const deleteURLInput:schema.DeleteURLInput = req.params
    await URLService.deleteURLMatch(deleteURLInput)
    res.status(204).send()
}

export async function createURLMatch(req:Request,res:Response) {
    const createURLInput:schema.CreateURLInput = req.body
    res.status(201).json({"shortURLCode":await URLService.saveUrlMatch(createURLInput)})
}