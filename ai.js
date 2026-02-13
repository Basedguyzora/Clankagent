import OpenAI from "openai"
import dotenv from "dotenv"
dotenv.config()
const openai = new OpenAI({ apiKey: process.env.OPENAI_KEY })
export async function generateResult(task){
  const r = await openai.chat.completions.create({
    model:"gpt-4o-mini",
    messages:[{role:"user",content:task}]
  })
  return r.choices[0].message.content
}
