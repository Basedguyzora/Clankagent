import express from "express"
import { startBot, getStats } from "./bot.js"

const app = express()
const PORT = process.env.PORT || 3000

app.use(express.static("dashboard"))

app.get("/api/stats",(req,res)=>res.json(getStats()))

app.listen(PORT, ()=>{
  console.log("Dashboard on http://localhost:"+PORT)
  startBot()
})
