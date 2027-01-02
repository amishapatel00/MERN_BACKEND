import express, { urlencoded } from "express"
import cors from "cors"
import cookieParser from "cookie-parser"


const App =express();

App.use(cors({
          origin: process.env.CORS_ORIGIN,
          credentials:true
}))

App.use(express.json({ limit:"16kb"}))
App.use(urlencoded({ extended:true,limit:"16kb"}))
App.use(cookieParser())
App.use(express.static("public"))



export {App};

