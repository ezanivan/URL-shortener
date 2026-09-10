import Client from "../../shared/database.js"
import AppError from "../../shared/AppError.js"
import {type ShortURLCode,type LongURL} from "./schema.js"
import { GetCommand,PutCommand,DeleteCommand } from "@aws-sdk/lib-dynamodb"

export async function saveUrlMatch(shortURL:ShortURLCode,longURL:LongURL):Promise<boolean>{
    const command = new PutCommand({TableName:"URLs",Item:{shortCode:shortURL,longURL:longURL},ConditionExpression:"attribute_not_exists(shortCode)"})
    try{
        await Client.send(command)
        return true
    }catch(error){
        if (error instanceof Error && error.name === "ConditionalCheckFailedException"){
            throw new AppError("AliasAlreadyExists")
        }
        throw error
    }
}   

export async function getUrlMatch(shortURL:ShortURLCode):Promise<LongURL> {
    const command = new GetCommand({TableName:"URLs",Key:{shortCode:shortURL}})
    const result = (await Client.send(command)).Item
    if (result === undefined)
        throw new AppError("CodeNotFound")
    return result.longURL
}

export async function deleteURLMatch(shortURL:ShortURLCode):Promise<boolean> {
    const command = new DeleteCommand({TableName:"URLs",Key:{shortCode:shortURL},ConditionExpression:"attribute_exists(shortCode)"})
    try{
        await Client.send(command)
        return true
    }catch(error){
        if (error instanceof Error && error.name === "ConditionalCheckFailedException"){
            throw new AppError("CodeNotFound")
        }
        throw error
    }
}
