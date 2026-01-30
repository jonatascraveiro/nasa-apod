import { format } from 'date-fns';
import { ptBR } from 'date-fns/locale';
import { Calendar, Maximize2, User } from 'lucide-react';
import React from 'react';
import { Link } from 'react-router-dom';
import type { NewsItem } from '../types/news';

interface NewsCardProps {
  news: NewsItem;
}

const NewsCard: React.FC<NewsCardProps> = ({ news }) => {
  const formattedDate = format(new Date(news.date), "dd 'de' MMMM 'de' yyyy", { locale: ptBR });

  return (
    <Link to={`/news/${news.date}`} className="group glass rounded-2xl overflow-hidden transition-all duration-500 hover:scale-[1.02] hover:shadow-2xl hover:shadow-nasa-blue/10">
      <div className="relative aspect-video overflow-hidden">
        {news.media_type === 'image' ? (
          <img 
            src={news.url} 
            alt={news.title_pt} 
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
          />
        ) : (
          <div className="w-full h-full bg-nasa-dark flex items-center justify-center">
            <iframe 
              src={news.url} 
              title={news.title_pt}
              className="w-full h-full border-0"
              allowFullScreen
            />
          </div>
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-nasa-dark via-transparent to-transparent opacity-60" />
        {news.hdurl && (
          <a 
            href={news.hdurl} 
            target="_blank" 
            rel="noopener noreferrer"
            className="absolute top-4 right-4 p-2 bg-black/50 backdrop-blur-md rounded-full text-white/70 hover:text-white transition-colors"
          >
            <Maximize2 size={20} />
          </a>
        )}
      </div>

      <div className="p-6">
        <div className="flex items-center gap-4 mb-4 text-xs text-gray-400">
          <div className="flex items-center gap-1.5">
            <Calendar size={14} className="text-nasa-blue" />
            {formattedDate}
          </div>
          {news.copyright && (
            <div className="flex items-center gap-1.5 truncate">
              <User size={14} className="text-nasa-red" />
              {news.copyright}
            </div>
          )}
        </div>

        <h2 className="text-xl font-bold mb-3 text-white group-hover:text-nasa-red transition-colors duration-300">
          {news.title_pt}
        </h2>

        <p className="text-gray-400 text-sm leading-relaxed line-clamp-4">
          {news.explanation_pt}
        </p>
        
        <div className="mt-4 pt-4 border-t border-white/5 flex justify-end">
          <span className="text-xs font-semibold text-nasa-blue group-hover:text-white transition-colors">
            VER DETALHES
          </span>
        </div>
      </div>
    </Link>
  );
};

export default NewsCard;
