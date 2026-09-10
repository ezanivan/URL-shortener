import Express from "express"
import URLrouter from "./modules/url/routes.js" 
import errorHandler from "./shared/middleware/errorHandler.js"

const PORT = process.env.PORT || 3000

const app = Express()
app.use(Express.json({limit:"1mb"}))
app.use(Express.static("public"))
app.use(URLrouter)
app.use(errorHandler)

const server = app.listen(PORT,()=>{
    console.log(`Server listening at PORT ${PORT}`)
})

process.on('SIGINT',()=>{
    console.log("SIGINT received... closing server")
    server.close()
})