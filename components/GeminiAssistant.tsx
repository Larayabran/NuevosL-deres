
import React, { useState, useRef, useEffect } from 'react';
import { GeminiService } from '../services/geminiService';
import { Message } from '../types';

const GeminiAssistant: React.FC = () => {
  const [messages, setMessages] = useState<Message[]>([
    { role: 'model', text: '¡Hola Líder! Soy tu asistente de fyo Talentos. ¿En qué duda administrativa puedo ayudarte hoy?' }
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);
  const gemini = useRef(new GeminiService());

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isLoading]);

  const handleSend = async () => {
    if (!input.trim() || isLoading) return;

    const userMsg = input.trim();
    setInput('');
    setMessages(prev => [...prev, { role: 'user', text: userMsg }]);
    setIsLoading(true);

    const response = await gemini.current.askMentor(userMsg, messages);
    
    setMessages(prev => [...prev, { role: 'model', text: response }]);
    setIsLoading(false);
  };

  return (
    <div className="max-w-3xl mx-auto w-full bg-white rounded-3xl shadow-2xl overflow-hidden flex flex-col h-[600px] border border-gray-100">
      <div className="bg-fyo-gradient p-6 text-white flex justify-between items-center">
        <div>
          <h2 className="text-xl font-bold">Mentor IA Talentos</h2>
          <p className="text-xs opacity-80 uppercase tracking-widest">Entrenado con el manual de fyo</p>
        </div>
        <div className="bg-white/20 p-2 rounded-full">🤖</div>
      </div>

      <div ref={scrollRef} className="flex-1 overflow-y-auto p-6 space-y-4 bg-gray-50/50">
        {messages.map((msg, i) => (
          <div key={i} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
            <div className={`max-w-[85%] p-4 rounded-2xl text-sm shadow-sm ${
              msg.role === 'user' 
              ? 'bg-fyo-pink text-white rounded-tr-none' 
              : 'bg-white border border-gray-200 text-gray-800 rounded-tl-none'
            }`}>
              {msg.text}
            </div>
          </div>
        ))}
        {isLoading && (
          <div className="flex justify-start">
            <div className="bg-white border border-gray-200 p-4 rounded-2xl flex gap-2">
              <div className="w-2 h-2 bg-fyo-purple rounded-full animate-bounce"></div>
              <div className="w-2 h-2 bg-fyo-purple rounded-full animate-bounce delay-75"></div>
              <div className="w-2 h-2 bg-fyo-purple rounded-full animate-bounce delay-150"></div>
            </div>
          </div>
        )}
      </div>

      <div className="p-4 bg-white border-t border-gray-100 flex gap-2">
        <input 
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && handleSend()}
          placeholder="Escribe tu consulta administrativa aquí..."
          className="flex-1 px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-fyo-purple focus:outline-none transition-all"
        />
        <button 
          onClick={handleSend}
          disabled={isLoading || !input.trim()}
          className="bg-fyo-purple hover:bg-fyo-purple/90 text-white px-6 py-3 rounded-xl font-bold transition-all disabled:opacity-50"
        >
          Enviar
        </button>
      </div>
    </div>
  );
};

export default GeminiAssistant;
