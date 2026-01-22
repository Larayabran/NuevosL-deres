
import React, { useState } from 'react';
import { FAQ_DATA } from '../constants';
import { QuestionItem } from '../types';

const InteractiveFAQ: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<string>('Todas');
  const [searchTerm, setSearchTerm] = useState('');
  const [activeQuestion, setActiveQuestion] = useState<string | null>(null);

  const categories = ['Todas', ...new Set(FAQ_DATA.map(f => f.category))];

  const filteredData = FAQ_DATA.filter(item => {
    const matchesCategory = selectedCategory === 'Todas' || item.category === selectedCategory;
    const matchesSearch = item.question.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          item.answer.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="space-y-8 animate-fadeIn">
      <div className="flex flex-col md:flex-row gap-4 items-center justify-between">
        <div className="flex flex-wrap gap-2">
          {categories.map(cat => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-4 py-2 rounded-full text-sm font-semibold transition-all ${
                selectedCategory === cat 
                ? 'bg-fyo-purple text-white shadow-lg scale-105' 
                : 'bg-white text-gray-600 hover:bg-gray-100 border border-gray-200'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
        <div className="relative w-full md:w-64">
          <input 
            type="text"
            placeholder="Buscar duda..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-4 pr-10 py-2 rounded-xl border border-gray-300 focus:ring-2 focus:ring-fyo-pink focus:outline-none transition-all"
          />
          <span className="absolute right-3 top-2.5 opacity-30 text-xl">🔍</span>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredData.map((item) => (
          <div 
            key={item.id}
            onClick={() => setActiveQuestion(activeQuestion === item.id ? null : item.id)}
            className={`p-6 rounded-2xl cursor-pointer transition-all duration-300 transform border-2 ${
              activeQuestion === item.id 
              ? 'bg-fyo-pink text-white border-fyo-pink scale-[1.02] shadow-xl' 
              : 'bg-white text-gray-800 border-transparent shadow-md hover:shadow-lg hover:-translate-y-1'
            }`}
          >
            <div className="flex justify-between items-start mb-4">
              <span className={`text-[10px] font-bold px-2 py-1 rounded uppercase tracking-widest ${
                activeQuestion === item.id ? 'bg-white/20 text-white' : 'bg-gray-100 text-fyo-purple'
              }`}>
                {item.category}
              </span>
              <span className="text-xl">
                {activeQuestion === item.id ? '✨' : '💡'}
              </span>
            </div>
            <h3 className={`font-bold leading-tight mb-2 ${activeQuestion === item.id ? 'text-white' : 'text-gray-900'}`}>
              {item.question}
            </h3>
            {activeQuestion === item.id && (
              <div className="mt-4 pt-4 border-t border-white/20 animate-slideDown">
                <p className="text-sm leading-relaxed opacity-95 italic">
                  "{item.answer}"
                </p>
              </div>
            )}
          </div>
        ))}
      </div>

      {filteredData.length === 0 && (
        <div className="text-center py-20 opacity-50">
          <p className="text-xl italic">No encontramos lo que buscas. ¿Quizás el Mentor IA sepa la respuesta?</p>
        </div>
      )}
    </div>
  );
};

export default InteractiveFAQ;
