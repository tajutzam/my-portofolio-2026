import React, { useState, useRef, useEffect } from 'react';
import { MessageCircle, X, Send, Bot } from 'lucide-react';
import Groq from 'groq-sdk';

import portfolioData from '../data.json';

const groq = new Groq({
  apiKey: import.meta.env.VITE_GROQ_API_KEY,
  dangerouslyAllowBrowser: true
});

const Chatbot = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([
    { role: 'assistant', content: 'Halo! Ada yang bisa saya bantu tentang Zam?' }
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const messagesContainerRef = useRef(null);

  const scrollToBottom = () => {
    if (messagesContainerRef.current) {
      messagesContainerRef.current.scrollTop = messagesContainerRef.current.scrollHeight;
    }
  };

  useEffect(() => {
    if (isOpen) {
      requestAnimationFrame(() => {
        scrollToBottom();
      });
    }
  }, [messages, isOpen]);

  const handleSend = async () => {
    if (!input.trim() || isLoading) return;

    const userMessage = { role: 'user', content: input };
    setMessages((prev) => [...prev, userMessage]);
    setInput('');
    setIsLoading(true);

    try {


      const systemPromptContent = `
      Kamu adalah asisten virtual untuk portfolio Zam. Kamu HANYA boleh menjawab pertanyaan yang berkaitan dengan Zam, seperti latar belakang, pengalaman, keahlian, atau portofolionya. Jika pengguna bertanya tentang hal lain di luar Zam, tolak dengan sopan dan katakan bahwa kamu hanya bisa menjawab pertanyaan seputar Zam. Jawablah dengan ringkas, ramah, dan profesional menggunakan bahasa Indonesia.
      
      Berikut adalah data referensi fakta tentang Zam:
      ${JSON.stringify(portfolioData)}
      
      Gunakan data referensi di atas untuk menjawab pertanyaan pengguna.
    `;

      const chatCompletion = await groq.chat.completions.create({
        messages: [
          {
            role: 'system',
            content: systemPromptContent,
          },
          ...messages.map(m => ({ role: m.role, content: m.content })),
          userMessage,
        ],
        model: 'qwen/qwen3-32b',
        temperature: 0.7,
        max_tokens: 1024,
        top_p: 1,
        stream: false,
      });

      const reply = chatCompletion.choices[0]?.message;

      if (reply && reply.content) {
        const cleanContent = reply.content.replace(/<think>[\s\S]*?<\/think>/g, '').trim();

        setMessages((prev) => [
          ...prev,
          { ...reply, content: cleanContent }
        ]);
      }
    } catch (error) {
      console.error('Error fetching from Groq:', error);
      setMessages((prev) => [
        ...prev,
        { role: 'assistant', content: 'Maaf, terjadi gangguan koneksi ke asisten virtual Zam saat ini.' },
      ]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <>
      <button
        onClick={() => setIsOpen(true)}
        className={`fixed bottom-6 right-6 p-4 bg-gray-600 text-white rounded-full shadow-lg hover:bg-gray-700 hover:-translate-y-1 transition-all duration-300 z-50 ${isOpen ? 'opacity-0 pointer-events-none translate-y-4' : 'opacity-100 translate-y-0 block'}`}
      >
        <MessageCircle size={28} />
      </button>

      {/* Chat Window */}
      {isOpen && (
        <div className="fixed bottom-6 right-6 w-80 sm:w-96 bg-white dark:bg-slate-900 rounded-2xl shadow-2xl flex flex-col z-50 border border-gray-100 dark:border-slate-800 overflow-hidden animate-in slide-in-from-bottom-5 fade-in duration-300">
          {/* Header */}
          <div className="bg-gray-600 text-white p-4 flex justify-between items-center shadow-sm relative overflow-hidden">
            <div className="absolute -right-4 -top-4 w-20 h-20 bg-white opacity-10 rounded-full blur-xl"></div>
            <h3 className="font-semibold flex items-center gap-2 text-white m-0 relative z-10 text-lg">
              <Bot size={22} className="text-gray-100" />
              Tanya Zam
            </h3>
            <button onClick={() => setIsOpen(false)} className="hover:text-gray-200 transition-colors relative z-10 bg-white/10 p-1.5 rounded-full hover:bg-white/20">
              <X size={18} />
            </button>
          </div>

          {/* Messages */}
          <div
            ref={messagesContainerRef}
            className="flex-1 p-4 h-[350px] overflow-y-auto bg-gray-50/50 dark:bg-slate-800/50 flex flex-col gap-4 scroll-smooth"
          >
            {messages.map((msg, index) => (
              <div
                key={index}
                className={`max-w-[85%] p-3.5 text-sm shadow-sm ${msg.role === 'user'
                  ? 'bg-gray-600 text-white self-end rounded-2xl rounded-tr-sm'
                  : 'bg-white dark:bg-slate-800 border border-gray-100 dark:border-slate-700 text-dark dark:text-gray-200 self-start rounded-2xl rounded-tl-sm'
                  }`}
              >
                {msg.content}
              </div>
            ))}
            {isLoading && (
              <div className="bg-white dark:bg-slate-800 border border-gray-100 dark:border-slate-700 text-dark dark:text-gray-200 self-start rounded-2xl rounded-tl-sm p-3.5 max-w-[80%] text-sm flex gap-1.5 items-center shadow-sm">
                <div className="w-1.5 h-1.5 bg-gray-400 rounded-full animate-bounce"></div>
                <div className="w-1.5 h-1.5 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
                <div className="w-1.5 h-1.5 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.4s' }}></div>
              </div>
            )}
          </div>

          {/* Input */}
          <div className="p-3.5 bg-white dark:bg-slate-900 border-t border-gray-100 dark:border-slate-800 flex gap-2 items-center">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && handleSend()}
              placeholder="Ketik pesan..."
              className="flex-1 px-4 py-2.5 bg-gray-50 dark:bg-slate-800 border border-gray-200 dark:border-slate-700 rounded-xl focus:outline-none focus:ring-2 focus:ring-gray-400 focus:border-gray-400 dark:focus:border-slate-600 focus:bg-white dark:focus:bg-slate-900 transition-all text-sm text-dark dark:text-white placeholder:text-gray-400 dark:placeholder:text-gray-500"
            />
            <button
              onClick={handleSend}
              disabled={isLoading || !input.trim()}
              className="p-2.5 bg-gray-600 text-white rounded-xl shadow-md hover:bg-gray-700 hover:-translate-y-0.5 disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:translate-y-0 transition-all"
            >
              <Send size={18} className="translate-x-0.5 translate-y-px" />
            </button>
          </div>
        </div>
      )}
    </>
  );
};

export default Chatbot;