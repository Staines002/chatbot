"use client";

import { useState } from "react";
import { MessageCircle, X, Bot, ChevronDown, Check, ThumbsUp, ThumbsDown, Copy } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import ReactMarkdown from "react-markdown";

export default function ChatWidget() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([
    {
      id: 1,
      role: "assistant",
      content: "Hello 👋\n\nWelcome to Jeppiaar Engineering College AI Assistant.\n\nI can help you with:\n- Admissions\n- Courses\n- Fees\n- Hostel\n- Placements\n- Scholarships\n- Transportation\n- Campus Facilities",
    },
  ]);
  const [input, setInput] = useState("");
  const [isTyping, setIsTyping] = useState(false);

  const toggleChat = () => setIsOpen(!isOpen);

  const handleSend = async (e?: React.FormEvent) => {
    e?.preventDefault();
    if (!input.trim()) return;

    const userMessage = { id: Date.now(), role: "user", content: input };
    setMessages((prev) => [...prev, userMessage]);
    setInput("");
    setIsTyping(true);

    // Mock response for now
    setTimeout(() => {
      setMessages((prev) => [
        ...prev,
        {
          id: Date.now() + 1,
          role: "assistant",
          content: "I am the Jeppiaar Engineering College AI Assistant. I am currently being initialized, but I will soon be able to answer all your questions using our knowledge base!",
        },
      ]);
      setIsTyping(false);
    }, 1500);
  };

  const suggestedQuestions = [
    "How can I apply?",
    "What courses are offered?",
    "Hostel facilities",
    "Placement companies",
    "Fee structure",
    "Scholarships"
  ];

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end">
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            transition={{ duration: 0.2 }}
            className="mb-4 w-[380px] h-[600px] max-h-[80vh] flex flex-col bg-white/70 dark:bg-black/70 backdrop-blur-xl border border-white/20 shadow-2xl rounded-2xl overflow-hidden ring-1 ring-black/5"
          >
            {/* Header */}
            <div className="flex items-center justify-between px-4 py-3 bg-gradient-to-r from-blue-600/90 to-purple-600/90 text-white shadow-sm border-b border-white/10">
              <div className="flex items-center gap-3">
                <div className="relative flex h-10 w-10 shrink-0 overflow-hidden rounded-full bg-white/20 p-1">
                   <Bot className="w-full h-full text-white" />
                   <span className="absolute bottom-0 right-0 w-2.5 h-2.5 bg-green-400 border-2 border-transparent rounded-full"></span>
                </div>
                <div>
                  <h3 className="font-semibold text-sm">JEC Assistant</h3>
                  <p className="text-xs text-blue-100 opacity-90">Online</p>
                </div>
              </div>
              <button onClick={toggleChat} className="p-2 hover:bg-white/20 rounded-full transition-colors">
                <ChevronDown className="w-5 h-5 text-white" />
              </button>
            </div>

            {/* Chat Area */}
            <div className="flex-1 overflow-y-auto p-4 space-y-4 scroll-smooth">
              {messages.map((msg) => (
                <div key={msg.id} className={`flex ${msg.role === "user" ? "justify-end" : "justify-start"}`}>
                  <div className={`max-w-[85%] rounded-2xl p-3 ${
                    msg.role === "user" 
                      ? "bg-blue-600 text-white rounded-br-sm shadow-md" 
                      : "bg-white dark:bg-zinc-800 text-zinc-800 dark:text-zinc-200 rounded-bl-sm shadow-sm border border-black/5 dark:border-white/5"
                  }`}>
                    <ReactMarkdown className="prose prose-sm dark:prose-invert max-w-none text-[14px] leading-relaxed">
                      {msg.content}
                    </ReactMarkdown>
                  </div>
                </div>
              ))}
              {isTyping && (
                <div className="flex justify-start">
                  <div className="bg-white dark:bg-zinc-800 rounded-2xl rounded-bl-sm p-4 shadow-sm border border-black/5">
                    <div className="flex gap-1.5">
                      <span className="w-2 h-2 bg-blue-500 rounded-full animate-bounce [animation-delay:-0.3s]"></span>
                      <span className="w-2 h-2 bg-blue-500 rounded-full animate-bounce [animation-delay:-0.15s]"></span>
                      <span className="w-2 h-2 bg-blue-500 rounded-full animate-bounce"></span>
                    </div>
                  </div>
                </div>
              )}
            </div>
            
            {/* Suggestions (Show only if only 1 message) */}
            {messages.length === 1 && (
              <div className="px-4 pb-2">
                <div className="flex flex-wrap gap-2">
                  {suggestedQuestions.map((sq, i) => (
                    <button key={i} onClick={() => { setInput(sq); handleSend(); }} className="text-xs px-3 py-1.5 bg-blue-50 dark:bg-blue-900/20 text-blue-600 dark:text-blue-300 rounded-full hover:bg-blue-100 dark:hover:bg-blue-900/40 transition-colors border border-blue-100 dark:border-blue-800/50">
                      {sq}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Input Area */}
            <div className="p-3 bg-white/50 dark:bg-black/50 backdrop-blur-md border-t border-black/5 dark:border-white/5">
              <form onSubmit={handleSend} className="relative flex items-center">
                <input
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  placeholder="Ask me anything..."
                  className="w-full bg-zinc-100 dark:bg-zinc-900 border-none rounded-full py-3 pl-4 pr-12 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/50 shadow-inner"
                />
                <button
                  type="submit"
                  disabled={!input.trim()}
                  className="absolute right-1.5 p-2 bg-blue-600 text-white rounded-full hover:bg-blue-700 disabled:opacity-50 disabled:hover:bg-blue-600 transition-colors shadow-md"
                >
                  <MessageCircle className="w-4 h-4" />
                </button>
              </form>
              <div className="text-center mt-2">
                 <p className="text-[10px] text-zinc-400">Powered by JEC AI</p>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <motion.button
        onClick={toggleChat}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        className="w-14 h-14 bg-gradient-to-r from-blue-600 to-purple-600 rounded-full flex items-center justify-center text-white shadow-2xl hover:shadow-blue-500/50 transition-all border border-white/20 relative group"
      >
        <AnimatePresence mode="wait">
          {isOpen ? (
            <motion.div key="close" initial={{ rotate: -90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: 90, opacity: 0 }}>
              <X className="w-6 h-6" />
            </motion.div>
          ) : (
            <motion.div key="open" initial={{ rotate: 90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: -90, opacity: 0 }}>
              <MessageCircle className="w-6 h-6 group-hover:scale-110 transition-transform" />
            </motion.div>
          )}
        </AnimatePresence>
        {!isOpen && (
          <span className="absolute -top-1 -right-1 w-4 h-4 bg-red-500 rounded-full border-2 border-white text-[8px] font-bold flex items-center justify-center">
            1
          </span>
        )}
      </motion.button>
    </div>
  );
}
