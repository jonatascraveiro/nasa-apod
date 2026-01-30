import axios from 'axios';
import { AlertCircle, Loader2 } from 'lucide-react';
import { useEffect, useState } from 'react';
import { Route, BrowserRouter as Router, Routes } from 'react-router-dom';
import Header from './components/Header';
import NewsCard from './components/NewsCard';
import NewsDetail from './components/NewsDetail';
import type { NewsItem } from './types/news';

const API_URL = import.meta.env.VITE_API_URL || 'https://nasa-api.jcraveiro.shop';

const NewsList = () => {
  const [news, setNews] = useState<NewsItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchNews = async () => {
      try {
        const response = await axios.get(`${API_URL}/news`);
        const sortedNews = response.data.sort((a: NewsItem, b: NewsItem) => 
          new Date(b.date).getTime() - new Date(a.date).getTime()
        );
        setNews(sortedNews);
      } catch (err) {
        setError('Falha ao carregar as notícias espaciais. Tente novamente mais tarde.');
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchNews();
  }, []);

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center py-24">
        <Loader2 className="w-12 h-12 text-nasa-blue animate-spin mb-4" />
        <p className="text-gray-400 animate-pulse">Sintonizando com os satélites...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex flex-col items-center justify-center py-24 glass rounded-3xl border-nasa-red/20 max-w-md mx-auto">
        <AlertCircle className="w-12 h-12 text-nasa-red mb-4" />
        <p className="text-white font-medium text-center px-6">{error}</p>
        <button 
          type="button"
          onClick={() => window.location.reload()}
          className="mt-6 px-6 py-2 bg-nasa-blue rounded-full text-white hover:bg-nasa-blue/80 transition-colors"
        >
          Tentar novamente
        </button>
      </div>
    );
  }

  return (
    <>
      <section className="mb-12 text-center">
        <h2 className="text-4xl md:text-5xl font-black mb-4 text-white">
          O Universo em <span className="text-nasa-red">Destaque</span>
        </h2>
        <p className="text-gray-400 max-w-2xl mx-auto">
          Descubra as maravilhas do universo através das lentes da NASA. 
          Atualizado diariamente com as imagens e descobertas mais fascinantes.
        </p>
      </section>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {news.map((item) => (
          <NewsCard key={item.id} news={item} />
        ))}
      </div>
    </>
  );
};

function App() {
  return (
    <Router>
      <div className="min-h-screen">
        <Header />
        
        <main className="max-w-7xl mx-auto px-6 py-12">
          <Routes>
            <Route path="/" element={<NewsList />} />
            <Route path="/news/:date" element={<NewsDetail />} />
          </Routes>
        </main>

        <footer className="py-12 border-t border-white/5 text-center text-gray-500 text-sm">
          <p>&copy; {new Date().getFullYear()} Portal NASA • Desenvolvido com Antigravity</p>
        </footer>
      </div>
    </Router>
  );
}

export default App;
