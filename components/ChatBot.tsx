
import React, { useState, useRef, useEffect } from 'react';
import { MessageCircle, X, Send, Loader2, Sparkles, Lock, Check } from 'lucide-react';
import { generateChatMessage } from '../services/geminiService';
import { useAuthStore } from '../store';
import { useNavigate } from 'react-router-dom';

interface Message {
  role: 'user' | 'ai';
  text: string;
  action?: string;
  suggestions?: string[];
}

const ChatBot: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);
  const { user, login } = useAuthStore();
  const navigate = useNavigate();
  const hasGreetingRun = useRef(false);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isOpen, loading]);

  // Handle resetting state when chat is closed
  useEffect(() => {
    if (!isOpen) {
      setMessages([]);
      hasGreetingRun.current = false;
    }
  }, [isOpen]);

  // Initialize greeting messages with staggered animation when chat opens
  useEffect(() => {
    if (isOpen && !hasGreetingRun.current && messages.length === 0) {
      hasGreetingRun.current = true;

      const runGreetingSequence = async () => {
        setLoading(true);

        // First Message
        await new Promise(resolve => setTimeout(resolve, 800));
        setMessages(prev => [...prev, { role: 'ai', text: "Hello Bachee!" }]);
        
        // Second Message
        await new Promise(resolve => setTimeout(resolve, 1000));
        setMessages(prev => [...prev, { role: 'ai', text: "This is the first time we are interacting 🤝" }]);

        // Third Message with Suggestions
        await new Promise(resolve => setTimeout(resolve, 1200));
        setMessages(prev => [...prev, { 
          role: 'ai', 
          text: "I am here to provide quick solution to your doubts 🤔 and other tasks 🚀. Try asking one of the question below and see results unfold.",
          suggestions: [
            "Motivational tip of the day",
            "Best strategy for exam prep",
            "Latest News"
          ]
        }]);

        setLoading(false);
      };

      runGreetingSequence();
    }
  }, [isOpen]);

  const handleAdminLogin = () => {
     login({
        id: 'admin',
        name: 'Administrator',
        email: 'admin@pathshalax.com',
        role: 'admin',
        avatar: 'https://ui-avatars.com/api/?name=Admin&background=0D8ABC&color=fff'
      });
      setIsOpen(false);
      navigate('/admin/dashboard');
  };

  const handleSend = async (manualInput?: string) => {
    // Handle both manual string input (from suggestions) and state input
    const textToSend = typeof manualInput === 'string' ? manualInput : input;
    
    if (!textToSend.trim() || loading) return;

    setInput('');
    setMessages(prev => [...prev, { role: 'user', text: textToSend }]);
    setLoading(true);

    // Mystery Secret Input for Admin Access
    if (textToSend.toLowerCase() === 'admin access') {
        setTimeout(() => {
            setMessages(prev => [...prev, { 
                role: 'ai', 
                text: 'Access Code Verified. System Override Initiated.',
                action: 'ADMIN_ACCESS'
            }]);
            setLoading(false);
        }, 1000);
        return;
    }

    try {
      const response = await generateChatMessage(messages, textToSend);
      setMessages(prev => [...prev, { role: 'ai', text: response }]);
    } catch (error) {
      setMessages(prev => [...prev, { role: 'ai', text: "I apologize, but I'm having trouble connecting right now. Please try again." }]);
    } finally {
      setLoading(false);
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  return (
    <div className="fixed bottom-6 right-6 z-40 flex flex-col items-end">
      {isOpen && (
        <div className="mb-4 w-80 md:w-96 h-[550px] bg-white rounded-2xl shadow-2xl flex flex-col border border-slate-200 overflow-hidden animate-[slideUp_0.3s_ease-out]">
          <div className="bg-gradient-to-r from-blue-600 to-indigo-600 p-4 flex justify-between items-center text-white">
            <div className="flex items-center gap-2">
              <Sparkles size={18} />
              <span className="font-semibold">PathshalaX AI</span>
            </div>
            <button onClick={() => setIsOpen(false)} className="hover:bg-white/20 p-1 rounded-full">
              <X size={18} />
            </button>
          </div>
          
          <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-slate-50" ref={scrollRef}>
            {messages.map((msg, idx) => (
              <div key={idx} className={`flex flex-col ${msg.role === 'user' ? 'items-end' : 'items-start'} animate-[fadeIn_0.3s_ease-out]`}>
                <div className={`max-w-[85%] rounded-2xl px-4 py-3 text-sm leading-relaxed shadow-sm ${
                  msg.role === 'user' 
                    ? 'bg-blue-600 text-white rounded-br-none' 
                    : 'bg-white text-slate-800 border border-slate-200 rounded-bl-none'
                }`}>
                  {msg.text}
                </div>
                
                {/* Suggestions List */}
                {msg.suggestions && (
                  <div className="flex flex-col gap-2 mt-3 w-full max-w-[85%] animate-[fadeIn_0.5s_ease-out]">
                    {msg.suggestions.map((suggestion, sIdx) => (
                      <button
                        key={sIdx}
                        onClick={() => handleSend(suggestion)}
                        className="flex items-center gap-3 w-full p-3 bg-white border border-slate-200 rounded-xl text-sm text-slate-700 hover:bg-slate-50 hover:border-blue-200 hover:text-blue-700 transition-all text-left shadow-sm group"
                      >
                         <div className="w-5 h-5 rounded-full bg-slate-100 flex items-center justify-center group-hover:bg-blue-100 transition-colors flex-shrink-0">
                           <Check size={12} className="text-slate-500 group-hover:text-blue-600" />
                         </div>
                         <span className="font-medium">{suggestion}</span>
                      </button>
                    ))}
                  </div>
                )}

                {msg.action === 'ADMIN_ACCESS' && (
                    <button 
                        onClick={handleAdminLogin}
                        className="mt-2 flex items-center gap-2 bg-slate-900 text-white text-xs px-4 py-2 rounded-lg hover:bg-slate-800 transition-colors shadow-sm"
                    >
                        <Lock size={12} /> Enter Admin Dashboard
                    </button>
                )}
              </div>
            ))}
            {loading && (
              <div className="flex justify-start animate-pulse">
                <div className="bg-white border border-slate-200 rounded-2xl rounded-bl-none px-4 py-2 shadow-sm flex items-center gap-2">
                  <div className="w-2 h-2 bg-blue-400 rounded-full animate-bounce" style={{ animationDelay: '0s' }}></div>
                  <div className="w-2 h-2 bg-blue-400 rounded-full animate-bounce" style={{ animationDelay: '0.15s' }}></div>
                  <div className="w-2 h-2 bg-blue-400 rounded-full animate-bounce" style={{ animationDelay: '0.3s' }}></div>
                </div>
              </div>
            )}
          </div>

          <div className="p-3 bg-white border-t border-slate-100">
            <div className="relative">
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={handleKeyPress}
                placeholder="Ask a doubt..."
                className="w-full pl-4 pr-10 py-3 bg-slate-100 text-slate-900 placeholder-slate-500 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500/20 text-sm border-transparent focus:border-blue-200"
              />
              <button 
                onClick={() => handleSend()}
                disabled={!input.trim() || loading}
                className="absolute right-2 top-1/2 -translate-y-1/2 p-1.5 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:opacity-50 transition-colors"
              >
                <Send size={14} />
              </button>
            </div>
          </div>
        </div>
      )}

      <button
        onClick={() => setIsOpen(!isOpen)}
        className="h-14 w-14 rounded-full bg-blue-600 text-white shadow-lg shadow-blue-600/30 flex items-center justify-center hover:scale-105 transition-transform duration-200"
      >
        {isOpen ? <X size={24} /> : <MessageCircle size={28} />}
      </button>

      <style>{`
        @keyframes slideUp {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(10px); }
          to { opacity: 1; transform: translateY(0); }
        }
      `}</style>
    </div>
  );
};

export default ChatBot;
