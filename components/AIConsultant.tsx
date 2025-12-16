import React, { useState, useRef, useEffect } from 'react';
import { Send, Sparkles, User, Bot, Loader2 } from 'lucide-react';
import { ChatMessage } from '../types';
import { initChatSession, sendMessageToConsultant } from '../services/geminiService';

export const AIConsultant: React.FC = () => {
  const [messages, setMessages] = useState<ChatMessage[]>([
    { role: 'model', text: "Bonjour ! Je suis Élise, votre experte P.H.P. Décrivez-moi vos cheveux et la forme de votre visage pour commencer votre Programme Hyper-Personnalisé." }
  ]);
  const [inputText, setInputText] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    initChatSession();
  }, []);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const handleSendMessage = async (e?: React.FormEvent) => {
    e?.preventDefault();
    if (!inputText.trim() || isLoading) return;

    const userMessage = inputText;
    setInputText('');
    setMessages(prev => [...prev, { role: 'user', text: userMessage }]);
    setIsLoading(true);

    const response = await sendMessageToConsultant(userMessage);

    setMessages(prev => [...prev, { role: 'model', text: response }]);
    setIsLoading(false);
  };

  return (
    <section className="py-20 bg-gradient-to-b from-white to-secondary/40">
      <div className="container mx-auto px-4">
        <div className="flex flex-col lg:flex-row gap-12 items-center">
          
          {/* Text Side */}
          <div className="lg:w-1/2 space-y-6">
            <div className="inline-flex items-center gap-2 bg-primary/10 text-primary px-4 py-2 rounded-full">
              <Sparkles size={18} />
              <span className="text-sm font-medium uppercase tracking-wider">Innovation Salon</span>
            </div>
            <h2 className="text-4xl md:text-5xl font-serif font-bold text-dark">
              Programme <span className="text-primary">P.H.P</span> <br/> Hyper-Personnalisé
            </h2>
            <p className="text-lg text-gray-600 leading-relaxed">
              Le <strong>P.H.P</strong> est notre protocole signature. Il commence ici, avec <strong>Élise</strong>, et se termine au salon par un soin moléculaire créé sur-mesure pour vous.
            </p>
            <ul className="space-y-3 text-gray-600">
               <li className="flex items-center gap-2">
                 <span className="w-6 h-6 rounded-full bg-primary text-white flex items-center justify-center text-xs font-bold">1</span>
                 <span>Diagnostic IA (Morphologie & Texture)</span>
               </li>
               <li className="flex items-center gap-2">
                 <span className="w-6 h-6 rounded-full bg-primary text-white flex items-center justify-center text-xs font-bold">2</span>
                 <span>Soin Moléculaire Sur-Mesure (Au salon)</span>
               </li>
               <li className="flex items-center gap-2">
                 <span className="w-6 h-6 rounded-full bg-primary text-white flex items-center justify-center text-xs font-bold">3</span>
                 <span>Coupe Architecture & Coiffage</span>
               </li>
            </ul>
            <div className="flex gap-4 pt-4">
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></div>
                <span className="text-sm text-gray-500">Élise est en ligne pour votre diagnostic</span>
              </div>
            </div>
          </div>

          {/* Chat Interface Side */}
          <div className="lg:w-1/2 w-full">
            <div className="bg-white rounded-2xl shadow-xl overflow-hidden border border-gray-100 h-[500px] flex flex-col">
              {/* Chat Header */}
              <div className="bg-primary p-4 flex items-center justify-between text-white">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-white/20 flex items-center justify-center">
                    <Bot size={24} />
                  </div>
                  <div>
                    <h3 className="font-serif font-bold">Élise - Expert P.H.P</h3>
                    <p className="text-xs text-white/80">Diagnostic Préliminaire</p>
                  </div>
                </div>
              </div>

              {/* Messages Area */}
              <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-gray-50">
                {messages.map((msg, idx) => (
                  <div 
                    key={idx} 
                    className={`flex items-start gap-3 ${msg.role === 'user' ? 'flex-row-reverse' : ''}`}
                  >
                    <div className={`w-8 h-8 rounded-full flex-shrink-0 flex items-center justify-center ${
                      msg.role === 'user' ? 'bg-dark text-white' : 'bg-primary text-white'
                    }`}>
                      {msg.role === 'user' ? <User size={16} /> : <Bot size={16} />}
                    </div>
                    <div className={`max-w-[80%] rounded-2xl px-4 py-3 text-sm shadow-sm ${
                      msg.role === 'user' 
                        ? 'bg-dark text-white rounded-tr-none' 
                        : 'bg-white text-gray-700 border border-gray-100 rounded-tl-none'
                    }`}>
                      {msg.text}
                    </div>
                  </div>
                ))}
                {isLoading && (
                   <div className="flex items-start gap-3">
                    <div className="w-8 h-8 rounded-full bg-primary text-white flex-shrink-0 flex items-center justify-center">
                       <Bot size={16} />
                    </div>
                    <div className="bg-white text-gray-500 border border-gray-100 rounded-2xl rounded-tl-none px-4 py-3 shadow-sm flex items-center gap-2">
                       <Loader2 size={16} className="animate-spin" />
                       <span className="text-xs">Élise analyse votre profil P.H.P...</span>
                    </div>
                   </div>
                )}
                <div ref={messagesEndRef} />
              </div>

              {/* Input Area */}
              <form onSubmit={handleSendMessage} className="p-4 bg-white border-t border-gray-100">
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={inputText}
                    onChange={(e) => setInputText(e.target.value)}
                    placeholder="Décrivez vos cheveux et votre visage..."
                    className="flex-1 px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-primary/50 text-sm"
                    disabled={isLoading}
                  />
                  <button 
                    type="submit"
                    disabled={isLoading || !inputText.trim()}
                    className="bg-primary text-white p-3 rounded-xl hover:bg-[#A05D68] disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                  >
                    <Send size={20} />
                  </button>
                </div>
                <p className="text-[10px] text-gray-400 mt-2 text-center">
                  Le diagnostic IA est une étape préliminaire au Programme P.H.P en salon.
                </p>
              </form>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};