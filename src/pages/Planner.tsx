import { useState, useEffect, useRef } from 'react';
import { useSearchParams } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Send, Sparkles, Bot, User, ArrowRight } from 'lucide-react';
import { searchTrips, vibeExamples, getTripById } from '../data/trips';
import TripCard from '../components/TripCard';

interface Message {
  id: number;
  role: 'user' | 'ai';
  content: string;
  tripIds?: string[];
}

export default function Planner() {
  const [searchParams] = useSearchParams();
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const hasInitialized = useRef(false);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isTyping]);

  // Handle initial query from URL
  useEffect(() => {
    if (hasInitialized.current) return;
    const q = searchParams.get('q');
    if (q) {
      hasInitialized.current = true;
      handleSend(q);
    }
  }, [searchParams]);

  const handleSend = (text?: string) => {
    const msg = text || input.trim();
    if (!msg) return;

    const userMsg: Message = {
      id: Date.now(),
      role: 'user',
      content: msg,
    };

    setMessages((prev) => [...prev, userMsg]);
    setInput('');
    setIsTyping(true);

    // Simulate AI thinking
    setTimeout(() => {
      const result = searchTrips(msg);
      const aiMsg: Message = {
        id: Date.now() + 1,
        role: 'ai',
        content: result.aiResponse,
        tripIds: result.trips,
      };
      setMessages((prev) => [...prev, aiMsg]);
      setIsTyping(false);
    }, 1200 + Math.random() * 800);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    handleSend();
  };

  return (
    <div className="pt-16 min-h-screen flex flex-col">
      <div className="flex-1 max-w-4xl mx-auto w-full px-6 flex flex-col">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="py-10 text-center"
        >
          <div className="inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-gradient-to-br from-purple-500 to-blue-600 mb-4">
            <Sparkles size={24} className="text-white" />
          </div>
          <h1 className="text-3xl font-bold text-apple-text mb-2">AI Trip Planner</h1>
          <p className="text-apple-secondary">
            Describe your dream trip and I'll find the perfect destination
          </p>
        </motion.div>

        {/* Messages */}
        <div className="flex-1 space-y-6 pb-6">
          {messages.length === 0 && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.3 }}
              className="space-y-6"
            >
              <p className="text-center text-sm text-apple-secondary">
                Try one of these to get started:
              </p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3 max-w-2xl mx-auto">
                {vibeExamples.map((vibe) => (
                  <button
                    key={vibe}
                    onClick={() => handleSend(vibe)}
                    className="p-4 rounded-xl bg-white shadow-apple hover:shadow-apple-lg text-left text-sm text-apple-text border-none cursor-pointer transition-all duration-200 group"
                  >
                    <div className="flex items-start justify-between gap-3">
                      <span>{vibe}</span>
                      <ArrowRight
                        size={14}
                        className="text-apple-secondary opacity-0 group-hover:opacity-100 transition-opacity mt-0.5 flex-shrink-0"
                      />
                    </div>
                  </button>
                ))}
              </div>
            </motion.div>
          )}

          <AnimatePresence>
            {messages.map((msg) => (
              <motion.div
                key={msg.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3 }}
              >
                <div className={`flex gap-3 ${msg.role === 'user' ? 'justify-end' : ''}`}>
                  {msg.role === 'ai' && (
                    <div className="w-8 h-8 rounded-full bg-gradient-to-br from-purple-500 to-blue-600 flex items-center justify-center flex-shrink-0 mt-1">
                      <Bot size={16} className="text-white" />
                    </div>
                  )}
                  <div className={`max-w-xl ${msg.role === 'user' ? 'order-first' : ''}`}>
                    <div
                      className={`px-4 py-3 rounded-2xl text-sm leading-relaxed ${
                        msg.role === 'user'
                          ? 'bg-apple-blue text-white rounded-br-md'
                          : 'bg-white shadow-apple text-apple-text rounded-bl-md'
                      }`}
                    >
                      {msg.content}
                    </div>

                    {/* Trip cards for AI response */}
                    {msg.tripIds && msg.tripIds.length > 0 && (
                      <div className="mt-4 grid grid-cols-1 md:grid-cols-2 gap-4">
                        {msg.tripIds.map((tripId, i) => {
                          const trip = getTripById(tripId);
                          if (!trip) return null;
                          return <TripCard key={trip.id} trip={trip} index={i} />;
                        })}
                      </div>
                    )}
                  </div>
                  {msg.role === 'user' && (
                    <div className="w-8 h-8 rounded-full bg-gradient-to-br from-orange-400 to-pink-500 flex items-center justify-center flex-shrink-0 mt-1">
                      <User size={16} className="text-white" />
                    </div>
                  )}
                </div>
              </motion.div>
            ))}
          </AnimatePresence>

          {/* Typing indicator */}
          {isTyping && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="flex gap-3"
            >
              <div className="w-8 h-8 rounded-full bg-gradient-to-br from-purple-500 to-blue-600 flex items-center justify-center flex-shrink-0">
                <Bot size={16} className="text-white" />
              </div>
              <div className="bg-white shadow-apple rounded-2xl rounded-bl-md px-4 py-3">
                <div className="flex items-center gap-1.5">
                  <motion.div
                    className="w-2 h-2 rounded-full bg-apple-secondary/40"
                    animate={{ opacity: [0.4, 1, 0.4] }}
                    transition={{ duration: 1.2, repeat: Infinity, delay: 0 }}
                  />
                  <motion.div
                    className="w-2 h-2 rounded-full bg-apple-secondary/40"
                    animate={{ opacity: [0.4, 1, 0.4] }}
                    transition={{ duration: 1.2, repeat: Infinity, delay: 0.2 }}
                  />
                  <motion.div
                    className="w-2 h-2 rounded-full bg-apple-secondary/40"
                    animate={{ opacity: [0.4, 1, 0.4] }}
                    transition={{ duration: 1.2, repeat: Infinity, delay: 0.4 }}
                  />
                </div>
              </div>
            </motion.div>
          )}

          <div ref={messagesEndRef} />
        </div>

        {/* Input Bar */}
        <div className="sticky bottom-0 py-4 bg-gradient-to-t from-apple-bg via-apple-bg to-transparent">
          <form onSubmit={handleSubmit} className="relative">
            <div className="flex items-center bg-white rounded-2xl shadow-apple-lg">
              <input
                ref={inputRef}
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Describe your dream trip..."
                className="flex-1 py-4 px-5 bg-transparent border-none outline-none text-sm text-apple-text placeholder:text-apple-secondary/60"
              />
              <button
                type="submit"
                disabled={!input.trim() || isTyping}
                className="mr-2 w-10 h-10 rounded-xl bg-apple-blue disabled:bg-gray-200 flex items-center justify-center border-none cursor-pointer hover:bg-blue-600 disabled:cursor-not-allowed transition-colors"
              >
                <Send size={16} className="text-white" />
              </button>
            </div>
          </form>
          <p className="text-center text-[11px] text-apple-secondary/60 mt-2">
            Wanderlust AI uses demo data. In production, results would be powered by real-time travel APIs.
          </p>
        </div>
      </div>
    </div>
  );
}
