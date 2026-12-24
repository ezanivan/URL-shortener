import {z} from "zod"

export const longURLSchema = z.url().refine(url=>{
    return /^https?:\/\//.test(url) // ^ means starts with, ? after the s means that the s is optional
}, {message: "scheme must be http or https"});

export const customAliasSchema = z.string().length(6).regex(/^[a-zA-Z0-9]+$/, {message:"must be alphanumeric"}) // $ means ends with, + means that it requires one or more, the entire regex checks if the string is alphanumeric
export const shortURLCodeSchema = customAliasSchema

export const createURLSchema = z.object({
    longURL:longURLSchema,
    customAlias:customAliasSchema.or(z.string().length(0))
})
export const deleteURLSchema = z.object({
    shortURLCode:shortURLCodeSchema
})
export const getURLSchema = z.object({
    shortURLCode:shortURLCodeSchema
})

export type LongURL = z.infer<typeof longURLSchema>
export type CustomAlias = z.infer<typeof customAliasSchema>
export type ShortURLCode = z.infer<typeof shortURLCodeSchema>
export type CreateURLInput = z.infer<typeof createURLSchema>
export type DeleteURLInput = z.infer<typeof deleteURLSchema>
export type GetURLInput = z.infer<typeof getURLSchema>

export type URLSchema = LongURL | CustomAlias | ShortURLCode | CreateURLInput | DeleteURLInput | GetURLInput