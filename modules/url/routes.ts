import {Router} from "express"
import {getMatchingURL,deleteURLMatch,createURLMatch,getMatchingURLRedirection} from "./controler.js"
import validate from "../../shared/middleware/validate.js"
import { createURLSchema, deleteURLSchema, getURLSchema } from "./schema.js"

const url = Router()

// when calling the validation check twice if the controller uses the same output that was validated, typescript doesnt check that

url.get("/:shortURLCode",validate({params:getURLSchema}),getMatchingURLRedirection)

url.route("/api/:shortURLCode")
.get(validate({params:getURLSchema}),getMatchingURL)
.delete(validate({params:deleteURLSchema}),deleteURLMatch)

url.route("/api/shorten").post(validate({body:createURLSchema}),createURLMatch)

export default url  