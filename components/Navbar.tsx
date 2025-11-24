
import React, { useState } from 'react';
import { PlusCircle, Search, Gem, Globe } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';
import { LANGUAGES, LanguageCode } from '../utils/translations';

interface NavbarProps {
  onNavigate: (view: 'home' | 'add') => void;
  activeView: 'home' | 'add';
}

const Navbar: React.FC<NavbarProps> = ({ onNavigate, activeView }) => {
  const { t, language, setLanguage } = useLanguage();
  const [isLangMenuOpen, setIsLangMenuOpen] = useState(false);

  return (
    <nav className="sticky top-0 z-50 bg-black/80 backdrop-blur-md border-b border-brand-500/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <div 
            className="flex items-center gap-3 cursor-pointer group" 
            onClick={() => onNavigate('home')}
          >
            <div className="relative">
               <div className="absolute -inset-1 bg-gradient-to-r from-brand-400 to-brand-600 rounded-lg blur opacity-25 group-hover:opacity-75 transition duration-1000 group-hover:duration-200"></div>
               <div className="relative bg-black border border-brand-500/50 p-2.5 rounded-lg">
                  <Gem className="h-6 w-6 text-brand-400" />
               </div>
            </div>
            <div className="flex flex-col">
                <span className="text-2xl font-serif font-bold tracking-wider text-white">
                  SURA <span className="text-brand-500">DUBAI</span>
                </span>
                <span className="text-[10px] uppercase tracking-[0.2em] text-brand-400/80">
                  {t('luxury_collection')}
                </span>
            </div>
          </div>

          {/* Desktop Nav */}
          <div className="hidden lg:flex items-center space-x-8">
            <button 
              onClick={() => onNavigate('home')}
              className={`${activeView === 'home' ? 'text-brand-400' : 'text-gray-400'} hover:text-brand-300 transition-colors text-sm font-medium tracking-wide uppercase`}
            >
              {t('collection')}
            </button>
            <button className="text-gray-400 hover:text-brand-300 transition-colors text-sm font-medium tracking-wide uppercase">
              {t('vip_auctions')}
            </button>
            <button className="text-gray-400 hover:text-brand-300 transition-colors text-sm font-medium tracking-wide uppercase">
              {t('concierge')}
            </button>
          </div>

          {/* Actions */}
          <div className="flex items-center gap-2 sm:gap-4">
            {/* Language Selector */}
            <div className="relative">
                <button 
                  onClick={() => setIsLangMenuOpen(!isLangMenuOpen)}
                  className="flex items-center gap-1 p-2 text-gray-300 hover:text-white transition-colors"
                >
                   <Globe className="h-5 w-5" />
                   <span className="text-xs font-bold uppercase w-6">{language}</span>
                </button>
                
                {isLangMenuOpen && (
                  <div className="absolute right-0 mt-2 w-48 bg-dark-800 border border-white/10 rounded-md shadow-xl py-1 max-h-96 overflow-y-auto">
                     {LANGUAGES.map((lang) => (
                       <button
                         key={lang.code}
                         onClick={() => {
                           setLanguage(lang.code);
                           setIsLangMenuOpen(false);
                         }}
                         className={`block w-full text-left px-4 py-2 text-sm ${language === lang.code ? 'bg-brand-900/20 text-brand-400' : 'text-gray-300 hover:bg-white/5'}`}
                       >
                         <div className="flex items-center justify-between">
                            <span>{lang.name}</span>
                            <span className="text-xs text-gray-500 uppercase">{lang.code}</span>
                         </div>
                       </button>
                     ))}
                  </div>
                )}
                {isLangMenuOpen && (
                  <div className="fixed inset-0 z-[-1]" onClick={() => setIsLangMenuOpen(false)}></div>
                )}
            </div>

            <button className="p-2 text-brand-500 hover:text-white transition-colors hidden sm:block">
              <Search className="h-5 w-5" />
            </button>
            
            <button 
              onClick={() => onNavigate('add')}
              className="flex items-center gap-2 bg-gradient-to-r from-brand-600 to-brand-500 text-black px-3 sm:px-5 py-2.5 rounded-sm text-sm font-bold hover:from-brand-500 hover:to-brand-400 transition-all shadow-[0_0_20px_rgba(198,168,78,0.3)] tracking-wide uppercase whitespace-nowrap"
            >
              <PlusCircle className="h-4 w-4" />
              <span className="hidden sm:inline">{t('sell_vehicle')}</span>
              <span className="sm:hidden">Sell</span>
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
