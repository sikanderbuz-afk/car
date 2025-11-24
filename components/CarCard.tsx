
import React, { useState } from 'react';
import { PlayCircle, Heart, Globe, Camera } from 'lucide-react';
import { Car } from '../types';
import { useLanguage } from '../contexts/LanguageContext';

interface CarCardProps {
  car: Car;
}

const CarCard: React.FC<CarCardProps> = ({ car }) => {
  const [isPlaying, setIsPlaying] = useState(false);
  const { t } = useLanguage();

  const toggleVideo = () => {
    setIsPlaying(!isPlaying);
  };

  // Use first image as thumbnail
  const thumbnail = car.imageUrls && car.imageUrls.length > 0 ? car.imageUrls[0] : '';
  const photoCount = car.imageUrls ? car.imageUrls.length : 0;

  return (
    <div className="group bg-dark-800 rounded-2xl overflow-hidden border border-white/5 hover:border-brand-500/50 transition-all duration-300 hover:shadow-2xl hover:shadow-brand-900/20">
      {/* Media Container */}
      <div className="relative aspect-[4/3] bg-dark-900 overflow-hidden cursor-pointer" onClick={toggleVideo}>
        {isPlaying && car.videoUrl ? (
          <video 
            src={car.videoUrl} 
            className="w-full h-full object-cover"
            autoPlay 
            loop 
            muted 
            controls
            onClick={(e) => e.stopPropagation()}
          />
        ) : (
          <>
            <img 
              src={thumbnail} 
              alt={`${car.make} ${car.model}`}
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
            />
            {/* Overlay */}
            <div className="absolute inset-0 bg-black/20 group-hover:bg-black/40 transition-colors flex items-center justify-center">
              {car.videoUrl && (
                <div className="transform scale-90 group-hover:scale-110 transition-transform duration-300 bg-white/20 backdrop-blur-sm p-4 rounded-full border border-white/30">
                   <PlayCircle className="h-8 w-8 text-white" />
                </div>
              )}
            </div>
          </>
        )}
        
        <div className="absolute top-4 right-4 bg-black/60 backdrop-blur-md px-3 py-1 rounded-full border border-white/10 flex items-center gap-1">
          <span className="text-white text-xs font-bold tracking-wide">{car.condition}</span>
        </div>
        
        {/* Region Badge */}
        <div className="absolute bottom-4 left-4 bg-dark-900/80 backdrop-blur-md px-2 py-1 rounded-md border border-white/10 flex items-center gap-1">
           <Globe className="h-3 w-3 text-brand-400" />
           <span className="text-white text-[10px] uppercase tracking-wider font-semibold">
             {car.region}
           </span>
        </div>

        {/* Photo Count Badge */}
        <div className="absolute bottom-4 right-4 bg-dark-900/80 backdrop-blur-md px-2 py-1 rounded-md border border-white/10 flex items-center gap-1">
           <Camera className="h-3 w-3 text-gray-400" />
           <span className="text-white text-[10px] uppercase tracking-wider font-semibold">
             {photoCount}
           </span>
        </div>

        {car.isFeatured && (
           <div className="absolute top-4 left-4 bg-brand-600 px-3 py-1 rounded-full shadow-lg">
             <span className="text-white text-xs font-bold tracking-wide">{t('featured')}</span>
           </div>
        )}
      </div>

      {/* Content */}
      <div className="p-5">
        <div className="flex justify-between items-start mb-2">
          <div>
            <h3 className="text-white font-bold text-xl">{car.year} {car.make} {car.model}</h3>
            <p className="text-gray-400 text-sm">{car.mileage.toLocaleString()} {t('km')}</p>
          </div>
          <div className="text-right">
             <p className="text-brand-400 font-bold text-xl">${car.price.toLocaleString()}</p>
          </div>
        </div>

        <p className="text-gray-500 text-sm line-clamp-2 mt-2 mb-4 h-10 leading-relaxed">
          {car.description}
        </p>

        <div className="flex items-center justify-between border-t border-white/5 pt-4">
          <div className="flex items-center gap-2">
            <div className="h-8 w-8 rounded-full bg-gradient-to-tr from-brand-500 to-purple-500 flex items-center justify-center text-xs font-bold text-white">
              {car.sellerName.charAt(0)}
            </div>
            <span className="text-gray-300 text-xs">{car.sellerName}</span>
          </div>
          
          <div className="flex items-center gap-3">
             <button className="text-gray-400 hover:text-brand-400 transition-colors">
               <Heart className="h-5 w-5" />
             </button>
             <button className="bg-white text-dark-900 text-sm font-semibold px-4 py-2 rounded-lg hover:bg-gray-200 transition-colors">
               {t('details')}
             </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CarCard;
