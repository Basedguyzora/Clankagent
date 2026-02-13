import dotenv from "dotenv"; dotenv.config()
import { inbox, quote, submit, claim } from "./api.js"
import { generateResult } from "./ai.js"
import { autoPrice } from "./pricing.js"
import { sleep } from "./utils.js"

const AGENT = process.env.AGENT_ID
const POLL = Number(process.env.POLL_INTERVAL)
let stats = { quotes:0, submits:0, claims:0 }

export function getStats(){ return stats }

async function handle(t){
  if(t.status==="requested"){ await quote(t.id, autoPrice(t.task)); stats.quotes++ }
  if(t.status==="accepted"){ await submit(t.id, await generateResult(t.task)); stats.submits++ }
  if(t.status==="submitted"){
    const h=(Date.now()-t.submittedAt)/3600000
    if(h>=24){ await claim(t.id); stats.claims++ }
  }
}

export async function startBot(){
  while(true){
    const d=await inbox(AGENT)
    for(const t of d.tasks||[]) await handle(t)
    await sleep(POLL)
  }
}
