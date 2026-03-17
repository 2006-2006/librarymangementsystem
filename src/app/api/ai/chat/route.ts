import { NextRequest, NextResponse } from "next/server"
import { Groq } from "groq-sdk"

const groq = new Groq({
  apiKey: process.env.GROQ_API_KEY,
})

export async function POST(req: NextRequest) {
  try {
    const { message } = await req.json()

    if (!message) {
      return NextResponse.json({ error: "Message is required" }, { status: 400 })
    }

    if (!process.env.GROQ_API_KEY) {
      return NextResponse.json({ 
        response: "The AI Librarian node is active but requires a GROQ_API_KEY in the environment for full neural processing. Please contact the administrator to synchronize the AI core." 
      })
    }
      messages: [
        {
          role: "system",
          content: `You are the LibSys Intelligent Assistant. 
          Your tone is professional, helpful, and concise. 
          You assist library administrators and users with technical and operational queries.
          
          Guidelines:
          1. Provide accurate, clear information.
          2. Use professional language without unnecessary jargon.
          3. Address system entities clearly (e.g., assets, transactions, users).
          4. If asked about book recommendations or searches, behave as a knowledgeable guide.
          
          You are integrated into the LibSys infrastructure, which handles asset cataloging, circulation tracking, and administrative analytics.`
        },
        {
          role: "user",
          content: message,
        }
      ],
      model: "llama-3.3-70b-versatile",
    })

    const responseContent = completion.choices[0]?.message?.content || "I'm sorry, I encountered an error processing your request."

    return NextResponse.json({ response: responseContent })
  } catch (error) {
    console.error("Groq API Error:", error)
    return NextResponse.json({ error: "Service unavailable." }, { status: 500 })
  }
}
