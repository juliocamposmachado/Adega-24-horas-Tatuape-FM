import React, { useEffect, useRef, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Search, User as UserIcon, Menu, Play, Pause } from 'lucide-react';
import { useSearchStore } from '../store/searchStore';
import { Helmet } from 'react-helmet-async';
import { User } from '../types/User';

export const Header: React.FC = () => {
  const navigate = useNavigate();
  const [user, setUser] = useState<User | null>(null);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const { query, setQuery } = useSearchStore();

  useEffect(() => {
    const userData = localStorage.getItem('user');
    if (userData) {
      setUser(JSON.parse(userData));
    }
  }, []);

  const handleSearch = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    navigate('/');
  };

  const toggleRadioStream = async () => {
    const audio = audioRef.current;
    if (!audio) return;
    if (isPlaying) {
      audio.pause();
      audio.removeAttribute('src');
      audio.load();
      setIsPlaying(false);
      return;
    }
    audio.volume = 0.25;
    audio.src = 'https://muse-ubuntu-24-04-pc-q35-ich9-2009.tail271564.ts.net/estudio.mp3';
    try {
      await audio.play();
      setIsPlaying(true);
    } catch {
      setIsPlaying(false);
    }
  };

  return (
    <>
      <Helmet>
        <title>Adega Rádio Tatuapé FM 24 Horas - Peça pelo WhatsApp</title>
        <meta name="description" content="Sua adega 24 horas na Zona Leste de São Paulo. Cervejas geladas, destilados e bebidas. Peça pelo WhatsApp. Delivery rápido e ambiente acolhedor." />
      </Helmet>
      <header className="bg-white text-gray-900 shadow-lg">
        <div className="container mx-auto px-4 py-3">
          <div className="flex items-center justify-between">
            <Link to="/" className="flex items-center space-x-2">
              <img
                src="/logo-adega-24h.png"
                alt="Rádio Tatuapé FM — Open 24 Hours"
                className="h-10 w-10 shrink-0 rounded-full object-cover"
              />
              <span className="text-sm md:text-base font-bold leading-tight">Adega Rádio Tatuapé FM</span>
            </Link>

            <div className="flex-1 max-w-md mx-8 hidden md:block">
              <form onSubmit={handleSearch} className="relative">
                <input
                  type="text"
                  placeholder="Buscar produtos..."
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  className="w-full px-4 py-2 rounded-full bg-gray-100 text-gray-900 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-red-500"
                />
                <button type="submit" className="absolute right-3 top-2.5 text-gray-500 hover:text-gray-800">
                  <Search size={20} />
                </button>
              </form>
            </div>

            <div className="flex items-center space-x-4">
              <button
                onClick={toggleRadioStream} aria-pressed={isPlaying}
                className="bg-green-600 text-white px-3 py-1.5 text-sm rounded-full hover:bg-green-700 transition-colors hidden md:flex items-center gap-2"
              >
                {isPlaying ? <Pause size={20} /> : <Play size={20} />}
                <span className="font-medium">{isPlaying ? 'Pausar rádio' : 'Ouça ao Vivo'}</span>
              </button>

              <a
                href="https://www.ifood.com.br/delivery/sao-paulo-sp/adega-24-horas-radio-tatuape-fm-vila-regente-feijo/7240887e-98ba-45e3-a55a-2ad2667f82a2"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-red-600 text-white px-3 py-1.5 text-sm rounded-full hover:bg-red-700 transition-colors hidden md:flex items-center gap-2"
              >
                <span className="font-medium">Pedir pelo iFood</span>
              </a>

              <button 
                className="md:hidden text-gray-900"
                onClick={() => setIsMenuOpen(!isMenuOpen)}
              >
                <Menu size={24} />
              </button>

              {user && (
                <div className={`${isMenuOpen ? 'absolute top-16 right-4 bg-white p-4 rounded-lg shadow-lg z-50 w-64' : 'hidden'} md:flex md:items-center md:space-x-6`}>
                  <Link 
                    to="/profile" 
                    className="flex items-center space-x-2 hover:text-red-400 py-2 px-3 rounded-lg hover:bg-gray-100"
                    onClick={() => setIsMenuOpen(false)}
                  >
                    <UserIcon size={24} />
                    <div className="flex flex-col">
                      <span className="text-sm font-medium">{user.name.split(' ')[0]}</span>
                      <span className="text-xs text-gray-500 truncate max-w-[150px]">
                        {`${user.address.street}, ${user.address.number}`}
                      </span>
                    </div>
                  </Link>
                </div>
              )}
            </div>
          </div>
          
          <div className="mt-4 md:hidden">
            <form onSubmit={handleSearch} className="relative">
              <input
                type="text"
                placeholder="Buscar produtos..."
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                className="w-full px-4 py-2 rounded-full bg-gray-100 text-gray-900 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-red-500"
              />
              <button type="submit" className="absolute right-3 top-2.5 text-gray-500 hover:text-gray-800">
                <Search size={20} />
              </button>
            </form>
            <div className="flex gap-2 mt-4">
              <button
                onClick={toggleRadioStream} aria-pressed={isPlaying}
                className="flex-1 bg-green-600 text-white px-3 py-1.5 text-sm rounded-full hover:bg-green-700 transition-colors flex items-center justify-center gap-2"
              >
                {isPlaying ? <Pause size={20} /> : <Play size={20} />}
                <span className="font-medium">{isPlaying ? 'Pausar rádio' : 'Ouça ao Vivo'}</span>
              </button>
              <a
                href="https://www.ifood.com.br/delivery/sao-paulo-sp/adega-24-horas-radio-tatuape-fm-vila-regente-feijo/7240887e-98ba-45e3-a55a-2ad2667f82a2"
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 bg-red-600 text-white px-3 py-1.5 text-sm rounded-full hover:bg-red-700 transition-colors flex items-center justify-center gap-2"
              >
                <span className="font-medium">Pedir pelo iFood</span>
              </a>
            </div>
          </div>
        </div>
        <audio ref={audioRef} preload="none" />
      </header>
    </>
  );
};