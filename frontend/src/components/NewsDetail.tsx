import axios from 'axios';
import { format } from 'date-fns';
import { ptBR } from 'date-fns/locale';
import { AlertCircle, ArrowLeft, Calendar, Languages, Loader2, Maximize2, User } from 'lucide-react';
import React, { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import type { NewsItem } from '../types/news';

const API_URL = import.meta.env.VITE_API_URL || 'https://nasa-api.jcraveiro.shop';

const NewsDetail: React.FC = () => {
  const { date } = useParams<{ date: string }>();
  const navigate = useNavigate();
  const [news, setNews] = useState<NewsItem | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [language, setLanguage] = useState<'pt' | 'en'>('pt');

  useEffect(() => {
    const fetchNewsDetail = async () => {
      try {
        const response = await axios.get(`${API_URL}/news/by-date`, {
          params: { date }
        });
        setNews(response.data);
      } catch (err) {
        setError('Não foi possível carregar os detalhes desta notícia.');
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    if (date) fetchNewsDetail();
  }, [date]);

  if (loading) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center">
        <Loader2 className="w-12 h-12 text-nasa-blue animate-spin mb-4" />
        <p className="text-gray-400">Recuperando dados da missão...</p>
      </div>
    );
  }

  if (error || !news) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center px-6">
        <AlertCircle className="w-16 h-16 text-nasa-red mb-6" />
        <h2 className="text-2xl font-bold mb-4">{error || 'Notícia não encontrada'}</h2>
        <button 
          onClick={() => navigate('/')}
          className="flex items-center gap-2 px-6 py-3 bg-nasa-blue rounded-full text-white hover:bg-nasa-blue/80 transition-colors"
        >
          <ArrowLeft size={18} /> Voltar ao Início
        </button>
      </div>
    );
  }

  const formattedDate = format(new Date(news.date), "dd 'de' MMMM 'de' yyyy", { locale: ptBR });
  const title = language === 'pt' ? news.title_pt : news.title_en;
  const explanation = language === 'pt' ? news.explanation_pt : news.explanation_en;

  return (
    <div className="min-h-screen pb-20">
      <div className="max-w-5xl mx-auto px-6 pt-12">
        <button 
          onClick={() => navigate('/')}
          className="group flex items-center gap-2 text-gray-400 hover:text-white transition-colors mb-8"
        >
          <ArrowLeft size={18} className="group-hover:-translate-x-1 transition-transform" />
          Voltar para as notícias
        </button>

        <div className="relative rounded-3xl overflow-hidden glass mb-12 shadow-2xl">
          {news.media_type === 'image' ? (
            <img 
              src={news.hdurl || news.url} 
              alt={title} 
              className="w-full h-auto object-cover max-h-[70vh]"
            />
          ) : (
            <div className="aspect-video w-full">
              <iframe 
                src={news.url} 
                title={title}
                className="w-full h-full border-0"
                allowFullScreen
              />
            </div>
          )}
          <div className="absolute inset-0 bg-gradient-to-t from-nasa-dark/80 via-transparent to-transparent" />
          
          <div className="absolute bottom-8 left-8 right-8 flex justify-between items-end">
             <div className="flex gap-4 text-xs text-white/80">
                <div className="flex items-center gap-1.5 glass px-3 py-1.5 rounded-full">
                  <Calendar size={14} className="text-nasa-blue" />
                  {formattedDate}
                </div>
                {news.copyright && (
                  <div className="flex items-center gap-1.5 glass px-3 py-1.5 rounded-full">
                    <User size={14} className="text-nasa-red" />
                    {news.copyright}
                  </div>
                )}
             </div>
             {news.hdurl && (
               <a 
                 href={news.hdurl} 
                 target="_blank" 
                 rel="noopener noreferrer"
                 className="p-3 bg-white/10 backdrop-blur-md rounded-full text-white hover:bg-white/20 transition-all hover:scale-110"
                 title="Ver em alta resolução"
               >
                 <Maximize2 size={24} />
               </a>
             )}
          </div>
        </div>

        <div className="flex flex-col md:flex-row gap-12">
          <div className="flex-1">
            <div className="flex items-center justify-between mb-6">
              <h1 className="text-3xl md:text-5xl font-black text-white leading-tight">
                {title}
              </h1>
            </div>

            <div className="prose prose-invert max-w-none">
              <p className="text-lg text-gray-300 leading-relaxed text-justify">
                {explanation}
              </p>
            </div>
          </div>

          <div className="md:w-64 shrink-0">
            <div className="sticky top-28 glass p-6 rounded-2xl border border-white/10">
              <h3 className="text-sm font-bold text-gray-400 uppercase tracking-widest mb-4 flex items-center gap-2">
                <Languages size={16} className="text-nasa-blue" /> Idioma
              </h3>
              <div className="flex flex-col gap-3">
                <button 
                  onClick={() => setLanguage('pt')}
                  className={`w-full py-3 rounded-xl font-bold transition-all ${
                    language === 'pt' 
                    ? 'bg-nasa-blue text-white shadow-lg shadow-nasa-blue/20' 
                    : 'bg-white/5 text-gray-400 hover:bg-white/10'
                  }`}
                >
                  Português (BR)
                </button>
                <button 
                  onClick={() => setLanguage('en')}
                  className={`w-full py-3 rounded-xl font-bold transition-all ${
                    language === 'en' 
                    ? 'bg-nasa-red text-white shadow-lg shadow-nasa-red/20' 
                    : 'bg-white/5 text-gray-400 hover:bg-white/10'
                  }`}
                >
                  English (US)
                </button>
              </div>
              
              <div className="mt-8 pt-8 border-t border-white/5">
                <p className="text-xs text-gray-500 italic">
                  * Tradução automática realizada por IA para o Portal NASA.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default NewsDetail;
