import { Rocket } from 'lucide-react';
import React from 'react';

const Header: React.FC = () => {
  return (
    <header className="sticky top-0 z-50 w-full glass border-b border-white/10 px-6 py-4">
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="bg-nasa-red p-2 rounded-full shadow-lg shadow-nasa-red/20">
            <Rocket className="text-white w-6 h-6" />
          </div>
          <h1 className="text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-white to-gray-400">
            Portal NASA
          </h1>
        </div>
        <div className="text-sm text-gray-400 hidden sm:block">
          Explorando o cosmos, notícia por notícia
        </div>
      </div>
    </header>
  );
};

export default Header;
