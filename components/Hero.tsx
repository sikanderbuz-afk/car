
import React from 'react';
import { Play, Star } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';

const Hero: React.FC = () => {
  const { t } = useLanguage();

  return (
    <div className="relative overflow-hidden bg-black py-20 sm:py-32 border-b border-brand-900/30">
      <div className="absolute inset-0 z-0 opacity-60">
        {/* Dubai Skyline / Luxury Car Background */}
        <img 
          src="https://images.unsplash.com/photo-1512453979798-5ea904ac66de?q=80&w=2009&auto=format&fit=crop"
          alt="Dubai Luxury Background"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/70 to-black/40"></div>
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-20 mix-blend-overlay"></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div className="flex justify-center mb-8">
            <div className="flex items-center gap-2 px-4 py-1.5 rounded-full border border-brand-500/50 bg-black/50 backdrop-blur-md">
                <Star className="h-3 w-3 text-brand-400 fill-brand-400" />
                <span className="text-brand-100 text-xs font-bold tracking-[0.2em] uppercase">
                  {t('sura_dubai')}
                </span>
                <Star className="h-3 w-3 text-brand-400 fill-brand-400" />
            </div>
        </div>
        
        <h1 className="text-5xl sm:text-7xl font-serif font-bold tracking-tight text-white mb-6 drop-shadow-2xl">
          <span className="block text-xl sm:text-2xl font-sans font-light text-brand-400 mb-4 tracking-[0.3em] uppercase">{t('hero_subtitle')}</span>
          {t('hero_title_1')} <span className="text-transparent bg-clip-text bg-gradient-to-b from-brand-100 via-brand-400 to-brand-600">{t('hero_title_2')}</span>
        </h1>
        
        <p className="mt-6 max-w-2xl mx-auto text-lg sm:text-xl text-gray-300 font-light leading-relaxed">
          {t('hero_desc')}
        </p>
        
        <div className="mt-12 flex flex-col sm:flex-row justify-center gap-5">
          <button className="group relative px-8 py-4 bg-brand-600 overflow-hidden rounded-sm transition-all shadow-[0_0_30px_rgba(198,168,78,0.2)] hover:shadow-[0_0_40px_rgba(198,168,78,0.4)]">
             <div className="absolute inset-0 w-full h-full bg-gradient-to-r from-brand-400 via-brand-100 to-brand-400 opacity-20 group-hover:opacity-40 transition-opacity"></div>
             <div className="relative flex items-center gap-3 text-black font-bold tracking-wider uppercase">
                <Play className="h-5 w-5 fill-black" />
                <span>{t('watch_showreel')}</span>
             </div>
          </button>
          
          <button className="px-8 py-4 bg-transparent border border-brand-500/30 text-brand-100 rounded-sm font-semibold hover:bg-brand-900/20 hover:border-brand-400 transition-all backdrop-blur-sm uppercase tracking-wider">
            {t('explore_inventory')}
          </button>
        </div>
      </div>
    </div>
  );
};

export default Hero;
