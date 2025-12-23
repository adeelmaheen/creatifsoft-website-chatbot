import { google } from "@ai-sdk/google"
import { consumeStream, convertToModelMessages, streamText, type UIMessage } from "ai"

export const maxDuration = 30

export async function POST(req: Request) {
  try {
    // Check for API key
    if (!process.env.GOOGLE_GENERATIVE_AI_API_KEY) {
      console.error("Missing GOOGLE_GENERATIVE_AI_API_KEY environment variable")
      return new Response(
        JSON.stringify({ error: "API key not configured" }), 
        { status: 500, headers: { "Content-Type": "application/json" } }
      )
    }

    // Parse request body
    const { messages }: { messages: UIMessage[] } = await req.json()

    // Validate messages
    if (!messages || !Array.isArray(messages) || messages.length === 0) {
      return new Response(
        JSON.stringify({ error: "Messages are required and must be a non-empty array" }), 
        { status: 400, headers: { "Content-Type": "application/json" } }
      )
    }

    // Convert to core messages
    const coreMessages = await convertToModelMessages(messages)

    // Stream the response
    const result = streamText({
      model: google("models/gemini-2.5-flash"),
      messages: coreMessages,
      abortSignal: req.signal,
    })

    return result.toUIMessageStreamResponse({
      onFinish: async ({ isAborted }) => {
        if (isAborted) {
          console.log("Stream aborted by client")
        }
      },
      consumeSseStream: consumeStream,
    })
  } catch (error) {
    console.error("Chat API Error:", error)
    return new Response(
      JSON.stringify({ 
        error: "An error occurred processing your request",
        details: error instanceof Error ? error.message : "Unknown error"
      }), 
      { status: 500, headers: { "Content-Type": "application/json" } }
    )
  }
}