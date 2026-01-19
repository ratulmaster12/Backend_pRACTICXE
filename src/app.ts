

import express from "express"
import cors from "cors"
import { postRouter } from "./modules/post/post.route";


const app= express();
app.use(express.json())
app.use("/posts",postRouter)
app.get("/",(req,res)=>{
    res.send("Hello ratul")
})

export default app;