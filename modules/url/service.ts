import * as repository from "./repository.js"
import * as schema from "./schema.js"

function generateRandomAlias() { // TODO actual generation function 
  const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
  let result = '';
  
  for (let i = 0; i < 6; i++) {
    const randomIndex = Math.floor(Math.random() * chars.length);
    result += chars.charAt(randomIndex);
  }
  
  return result;
}

export async function saveUrlMatch(input:schema.CreateURLInput):Promise<string>{
    if(input.customAlias == ""){
        input.customAlias = generateRandomAlias()
    } // TODO colision check
    await repository.saveUrlMatch(input.customAlias,input.longURL)
    return input.customAlias
}

export async function getUrlMatch(input:schema.GetURLInput):Promise<schema.LongURL> {
    return await repository.getUrlMatch(input.shortURLCode)
}

export async function deleteURLMatch(input:schema.DeleteURLInput) {
    return await repository.deleteURLMatch(input.shortURLCode) 
}