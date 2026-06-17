
"use client"

import * as React from "react"
import { farmerAiAssistant } from "@/ai/flows/farmer-ai-assistant"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { ScrollArea } from "@/components/ui/scroll-area"
import { 
  MessageSquare, 
  Send, 
  Bot, 
  User, 
  Leaf, 
  Bug, 
  CloudRain, 
  Loader2,
  Trash2
} from "lucide-react"

type Message = {
  role: 'user' | 'assistant'
  content: string
}

export default function AssistantPage() {
  const [messages, setMessages] = React.useState<Message[]>([
    { role: 'assistant', content: 'Namaste! I am Kisan Saathi AI. How can I help you with your crops today? You can ask me about diseases, pests, or cultivation tips.' }
  ])
  const [input, setInput] = React.useState('')
  const [loading, setLoading] = React.useState(false)
  const scrollRef = React.useRef<HTMLDivElement>(null)

  const handleSend = async (e?: React.FormEvent) => {
    if (e) e.preventDefault()
    if (!input.trim() || loading) return

    const userMessage = input.trim()
    setInput('')
    setMessages(prev => [...prev, { role: 'user', content: userMessage }])
    setLoading(true)

    try {
      const response = await farmerAiAssistant(userMessage)
      setMessages(prev => [...prev, { role: 'assistant', content: response }])
    } catch (error) {
      setMessages(prev => [...prev, { role: 'assistant', content: "I'm sorry, I'm having trouble connecting right now. Please try again later." }])
    } finally {
      setLoading(false)
    }
  }

  const quickQuestions = [
    { text: 'Wheat leaf rust control', icon: Leaf },
    { text: 'Best time for mustard sowing', icon: CloudRain },
    { text: 'Potato pest management', icon: Bug }
  ]

  React.useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollIntoView({ behavior: 'smooth' })
    }
  }, [messages])

  return (
    <div className="container mx-auto px-4 py-8 max-w-4xl space-y-8">
      <div className="text-center space-y-2">
        <h1 className="text-3xl md:text-4xl font-bold text-primary font-headline flex items-center justify-center gap-3">
          <Bot className="w-10 h-10" />
          AI Agri-Expert
        </h1>
        <p className="text-muted-foreground">Expert advice for your farm, instantly.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
        {/* Sidebar Hints */}
        <div className="md:col-span-1 space-y-4">
          <h3 className="text-sm font-bold uppercase tracking-wider text-primary px-1">Try Asking</h3>
          {quickQuestions.map((q, i) => (
            <button 
              key={i} 
              onClick={() => setInput(q.text)}
              className="w-full text-left p-3 rounded-xl bg-muted hover:bg-primary/10 transition-colors border border-transparent hover:border-primary/20 flex items-center gap-3 text-sm text-muted-foreground hover:text-primary group"
            >
              <q.icon className="w-4 h-4 text-primary opacity-60 group-hover:opacity-100" />
              {q.text}
            </button>
          ))}
          <div className="pt-4 border-t mt-4">
             <Button variant="ghost" size="sm" className="w-full text-muted-foreground hover:text-red-500 gap-2" onClick={() => setMessages([messages[0]])}>
               <Trash2 className="w-4 h-4" /> Clear Chat
             </Button>
          </div>
        </div>

        {/* Chat Interface */}
        <Card className="md:col-span-3 border-none shadow-2xl flex flex-col h-[600px] overflow-hidden">
          <CardHeader className="bg-primary text-white py-4 px-6 flex flex-row items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-white/20 flex items-center justify-center">
              <Bot className="w-6 h-6" />
            </div>
            <div>
              <CardTitle className="text-lg">Kisan Saathi Assistant</CardTitle>
              <div className="flex items-center gap-1.5 text-xs text-white/70">
                <div className="w-2 h-2 rounded-full bg-green-400 animate-pulse" /> Online
              </div>
            </div>
          </CardHeader>
          
          <CardContent className="flex-1 p-0 bg-background overflow-hidden">
            <ScrollArea className="h-full p-6">
              <div className="space-y-6">
                {messages.map((msg, idx) => (
                  <div key={idx} className={`flex items-start gap-3 ${msg.role === 'user' ? 'flex-row-reverse' : ''}`}>
                    <div className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 ${msg.role === 'assistant' ? 'bg-primary text-white' : 'bg-muted text-muted-foreground'}`}>
                      {msg.role === 'assistant' ? <Bot className="w-5 h-5" /> : <User className="w-5 h-5" />}
                    </div>
                    <div className={`max-w-[80%] rounded-2xl px-4 py-3 text-sm leading-relaxed ${
                      msg.role === 'assistant' 
                        ? 'bg-muted text-foreground rounded-tl-none' 
                        : 'bg-primary text-primary-foreground rounded-tr-none'
                    }`}>
                      {msg.content}
                    </div>
                  </div>
                ))}
                {loading && (
                  <div className="flex items-start gap-3">
                    <div className="w-8 h-8 rounded-full bg-primary text-white flex items-center justify-center">
                      <Bot className="w-5 h-5" />
                    </div>
                    <div className="bg-muted rounded-2xl px-4 py-3 rounded-tl-none">
                      <Loader2 className="w-4 h-4 animate-spin text-primary" />
                    </div>
                  </div>
                )}
                <div ref={scrollRef} />
              </div>
            </ScrollArea>
          </CardContent>

          <CardFooter className="p-4 bg-muted/30 border-t">
            <form onSubmit={handleSend} className="w-full flex gap-2">
              <Input 
                placeholder="Ask something about farming..." 
                value={input}
                onChange={(e) => setInput(e.target.value)}
                disabled={loading}
                className="rounded-full bg-background border-primary/20 h-12 px-6 shadow-sm"
              />
              <Button type="submit" size="icon" disabled={loading || !input.trim()} className="rounded-full h-12 w-12 bg-primary hover:bg-primary/90 shadow-lg">
                {loading ? <Loader2 className="w-5 h-5 animate-spin" /> : <Send className="w-5 h-5" />}
              </Button>
            </form>
          </CardFooter>
        </Card>
      </div>

      <div className="bg-accent/10 p-6 rounded-2xl border border-accent/20 text-center">
        <p className="text-sm text-accent font-bold">Disclaimer: Always verify AI advice with local agriculture officers before taking critical actions on your farm.</p>
      </div>
    </div>
  )
}
