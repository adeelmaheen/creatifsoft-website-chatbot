"use client"

import * as React from "react"
import { useChat } from "@ai-sdk/react"
import { DefaultChatTransport } from "ai"
import { X, Send, Loader2 } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { cn } from "@/lib/utils"

function ChatBubbleIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} xmlns="http://www.w3.org/2000/svg">
      <path d="M20 2H4c-1.1 0-2 .9-2 2v18l4-4h14c1.1 0 2-.9 2-2V4c0-1.1-.9-2-2-2zm-7 9h-2V5h2v6zm0 4h-2v-2h2v2z" />
      <circle cx="8" cy="12" r="1.5" />
      <circle cx="12" cy="12" r="1.5" />
      <circle cx="16" cy="12" r="1.5" />
    </svg>
  )
}

export function Chatbot() {
  const [isOpen, setIsOpen] = React.useState(false)
  const [input, setInput] = React.useState("")
  const messagesEndRef = React.useRef<HTMLDivElement>(null)

  const { messages, sendMessage, status } = useChat({
    transport: new DefaultChatTransport({ api: "/api/chat" }),
  })

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" })
  }

  React.useEffect(() => {
    scrollToBottom()
  }, [messages])

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!input.trim() || status !== "ready") return

    try {
      sendMessage({ text: input })
      setInput("")
    } catch (error) {
      console.error("[v0] Chat error:", error)
    }
  }

  return (
    <>
      {!isOpen && (
        <button
          onClick={() => setIsOpen(true)}
          className="fixed bottom-4 right-4 md:bottom-8 md:right-8 z-50 w-14 h-14 md:w-16 md:h-16 bg-gradient-to-br from-[#7B3F8D] to-[#E84370] rounded-full shadow-2xl flex items-center justify-center hover:scale-110 transition-transform duration-300 group"
          aria-label="Open chat"
        >
          <ChatBubbleIcon className="w-7 h-7 md:w-8 md:h-8 text-white group-hover:scale-110 transition-transform" />
          <span className="absolute -top-1 -right-1 w-3 h-3 md:w-4 md:h-4 bg-green-500 rounded-full border-2 border-white animate-pulse" />
        </button>
      )}

      {isOpen && (
        <div className="fixed bottom-0 right-0 md:bottom-8 md:right-8 z-50 w-full h-[100dvh] md:w-[400px] md:h-[600px] md:max-h-[calc(100vh-4rem)] bg-white md:rounded-2xl shadow-2xl flex flex-col overflow-hidden border-t md:border border-gray-200">
          {/* Header */}
          <div className="bg-gradient-to-r from-[#7B3F8D] to-[#E84370] p-4 flex items-center justify-between flex-shrink-0">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center">
                <ChatBubbleIcon className="w-6 h-6 text-white" />
              </div>
              <div>
                <h3 className="text-white font-semibold">Creatif Soft AI</h3>
                <p className="text-white/80 text-xs">Ask us anything</p>
              </div>
            </div>
            <button
              onClick={() => setIsOpen(false)}
              className="text-white hover:bg-white/20 p-2 rounded-lg transition-colors"
              aria-label="Close chat"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-gray-50 creatifsoft-scrollbar">
            {messages.length === 0 && (
              <div className="text-center text-gray-500 mt-8">
                <ChatBubbleIcon className="w-12 h-12 mx-auto mb-3 text-gray-400" />
                <p className="text-sm">Hi! How can I help you today?</p>
              </div>
            )}
            {messages.map((message) => (
              <div
                key={message.id}
                className={cn(
                  "flex gap-3 animate-in fade-in slide-in-from-bottom-2 duration-300",
                  message.role === "user" ? "flex-row-reverse" : "flex-row",
                )}
              >
                <div
                  className={cn(
                    "w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0",
                    message.role === "user" ? "bg-gradient-to-br from-[#7B3F8D] to-[#E84370]" : "bg-gray-300",
                  )}
                >
                  {message.role === "user" ? (
                    <span className="text-white text-sm font-semibold">U</span>
                  ) : (
                    <ChatBubbleIcon className="w-5 h-5 text-gray-700" />
                  )}
                </div>
                <div
                  className={cn(
                    "rounded-2xl px-4 py-3 max-w-[70%] md:max-w-[280px] break-words",
                    message.role === "user"
                      ? "bg-gradient-to-br from-[#7B3F8D] to-[#E84370] text-white"
                      : "bg-white text-gray-800 border border-gray-200",
                  )}
                >
                  {message.parts.map((part, index) => (
                    <p key={index} className="text-sm leading-relaxed">
                      {part.type === "text" ? part.text : ""}
                    </p>
                  ))}
                </div>
              </div>
            ))}
            {status === "streaming" && (
              <div className="flex gap-3">
                <div className="w-8 h-8 rounded-full bg-gray-300 flex items-center justify-center flex-shrink-0">
                  <Loader2 className="w-5 h-5 text-gray-700 animate-spin" />
                </div>
                <div className="rounded-2xl px-4 py-3 bg-white text-gray-800 border border-gray-200">
                  <div className="flex gap-1">
                    <span className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" />
                    <span
                      className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"
                      style={{ animationDelay: "0.1s" }}
                    />
                    <span
                      className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"
                      style={{ animationDelay: "0.2s" }}
                    />
                  </div>
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Input */}
          <form onSubmit={handleSubmit} className="p-4 border-t border-gray-200 bg-white flex-shrink-0">
            <div className="flex gap-2">
              <Input
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Type your message..."
                disabled={status !== "ready"}
                className="flex-1"
              />
              <Button
                type="submit"
                disabled={!input.trim() || status !== "ready"}
                size="icon"
                className="bg-gradient-to-br from-[#7B3F8D] to-[#E84370] hover:opacity-90 flex-shrink-0"
              >
                {status === "streaming" ? <Loader2 className="w-5 h-5 animate-spin" /> : <Send className="w-5 h-5" />}
              </Button>
            </div>
          </form>
        </div>
      )}
    </>
  )
}
