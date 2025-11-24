
import React, { useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import CarCard from './components/CarCard';
import AddCarForm from './components/AddCarForm';
import WhatsAppButton from './components/WhatsAppButton';
import { Car, CarCondition, CarCategory, Region } from './types';
import { Filter, Car as CarIcon, Globe, Gem } from 'lucide-react';
import { useLanguage } from './contexts/LanguageContext';

const MOCK_CARS: Car[] = [
  {
    id: '1',
    make: 'Nissan',
    model: 'Patrol NISMO',
    year: 2024,
    price: 105000,
    mileage: 0,
    condition: CarCondition.New,
    category: CarCategory.SUV,
    region: Region.UAE,
    description: 'The King of the Desert. Exclusive 2024 NISMO edition with GCC specs. Takumi tuned engine, enhanced aerodynamics, and diamond-stitched interior. Perfect for Dubai roads.',
    imageUrls: ['https://images.unsplash.com/photo-1664661898933-d248f8c7108b?q=80&w=2070&auto=format&fit=crop'], 
    videoUrl: 'https://cdn.coverr.co/videos/coverr-driving-through-the-desert-4665/1080p.mp4',
    sellerName: 'Al Masaood',
    postedDate: '2023-10-01',
    isFeatured: true
  },
  {
    id: '2',
    make: 'Mercedes-Benz',
    model: 'G63 AMG Brabus 800',
    year: 2023,
    price: 450000,
    mileage: 1200,
    condition: CarCondition.Used,
    category: CarCategory.SUV,
    region: Region.UAE,
    description: 'A beast on wheels. Full Brabus widestar kit, 800HP upgrade, and star-light roof. Finished in Matte Black with Tiffany Blue interior. GCC Specs.',
    imageUrls: ['https://images.unsplash.com/photo-1606220838315-056192d5e927?q=80&w=1974&auto=format&fit=crop'],
    sellerName: 'VIP Motors Dubai',
    postedDate: '2023-10-02',
    isFeatured: true
  },
  {
    id: '3',
    make: 'Porsche',
    model: '911 GT3 RS',
    year: 2023,
    price: 325000,
    mileage: 500,
    condition: CarCondition.Used,
    category: CarCategory.Supercar,
    region: Region.USA,
    description: 'The ultimate track weapon. Finished in Guards Red with Weissach Package. Carbon ceramic brakes and magnesium wheels.',
    imageUrls: ['https://images.unsplash.com/photo-1614162692292-7ac56d7f7f1e?q=80&w=2070&auto=format&fit=crop'],
    videoUrl: 'https://cdn.coverr.co/videos/coverr-driving-a-porsche-on-a-country-road-2524/1080p.mp4',
    sellerName: 'Prestige Motors',
    postedDate: '2023-10-03',
    isFeatured: true
  },
  {
    id: '4',
    make: 'Ferrari',
    model: 'SF90 Stradale',
    year: 2022,
    price: 650000,
    mileage: 450,
    condition: CarCondition.Used,
    category: CarCategory.Supercar,
    region: Region.EU,
    description: 'A 1000HP plug-in hybrid masterpiece. Rosso Corsa exterior with Nero interior. Assetto Fiorano package included.',
    imageUrls: ['https://images.unsplash.com/photo-1592198084033-aade902d1aae?q=80&w=2070&auto=format&fit=crop'],
    sellerName: 'Ferrari Beverly Hills',
    postedDate: '2023-10-04',
    isFeatured: false
  },
  {
    id: '5',
    make: 'Lamborghini',
    model: 'Huracan Evo',
    year: 2021,
    price: 285000,
    mileage: 3400,
    condition: CarCondition.Certified,
    category: CarCategory.Supercar,
    region: Region.UAE,
    description: 'V10 symphony tuned for the UAE heat. Verde Mantis pearl effect paint. Upgraded AC compressor and cooling system.',
    imageUrls: ['https://images.unsplash.com/photo-1621135802920-133df287f89c?q=80&w=2070&auto=format&fit=crop'],
    videoUrl: 'https://cdn.coverr.co/videos/coverr-lamborghini-aventador-roadster-2603/1080p.mp4',
    sellerName: 'Lambo Dubai',
    postedDate: '2023-10-05',
    isFeatured: false
  },
  {
    id: '6',
    make: 'Toyota',
    model: 'Land Cruiser 300 GR',
    year: 2024,
    price: 98000,
    mileage: 100,
    condition: CarCondition.New,
    category: CarCategory.SUV,
    region: Region.UAE,
    description: 'The legend continues. GR Sport edition with twin-turbo V6. Full option GCC spec ready for any dune.',
    imageUrls: ['https://images.unsplash.com/photo-1594588823662-826a3eb79a05?q=80&w=2070&auto=format&fit=crop'], 
    sellerName: 'Al Futtaim',
    postedDate: '2023-10-06',
    isFeatured: false
  },
  {
    id: '7',
    make: 'Rivian',
    model: 'R1T',
    year: 2023,
    price: 88000,
    mileage: 2000,
    condition: CarCondition.Used,
    category: CarCategory.Electric,
    region: Region.USA,
    description: 'The future of adventure. Quad-motor electric truck with 0-60 in 3 seconds. Launch Green edition.',
    imageUrls: ['https://images.unsplash.com/photo-1669677322047-38686e0c704f?q=80&w=2070&auto=format&fit=crop'],
    sellerName: 'EcoAuto',
    postedDate: '2023-10-07',
    isFeatured: false
  },
   {
    id: '8',
    make: 'Audi',
    model: 'RS6 Avant',
    year: 2024,
    price: 140000,
    mileage: 100,
    condition: CarCondition.New,
    category: CarCategory.Sports,
    region: Region.EU,
    description: 'The ultimate super wagon. Sebring Black Crystal. 621 HP V8. Fits the family and the groceries at 190 MPH.',
    imageUrls: ['https://images.unsplash.com/photo-1610887163887-59c40294cb77?q=80&w=2071&auto=format&fit=crop'],
    sellerName: 'Audi Central',
    postedDate: '2023-10-08',
    isFeatured: false
  },
   {
    id: '9',
    make: 'Rolls Royce',
    model: 'Cullinan',
    year: 2023,
    price: 450000,
    mileage: 1500,
    condition: CarCondition.Used,
    category: CarCategory.SUV,
    region: Region.UAE,
    description: 'The definition of luxury. Black Badge edition. Orange Hermes leather interior. Starlight headliner. GCC Spec.',
    imageUrls: ['https://images.unsplash.com/photo-1633507599522-2e2c6a455749?q=80&w=2070&auto=format&fit=crop'],
    sellerName: 'Abu Dhabi Motors',
    postedDate: '2023-10-09',
    isFeatured: false
  },
   {
    id: '10',
    make: 'Nissan',
    model: 'Skyline GT-R R34',
    year: 2002,
    price: 250000,
    mileage: 45000,
    condition: CarCondition.Used,
    category: CarCategory.Sports,
    region: Region.JP,
    description: 'Godzilla. Bayside Blue V-Spec II. Completely stock and unmodified. A rare JDM legend ready for export.',
    imageUrls: ['https://images.unsplash.com/photo-1616423640778-28d1b53229bd?q=80&w=2070&auto=format&fit=crop'],
    sellerName: 'Tokyo Auto Export',
    postedDate: '2023-10-10',
    isFeatured: false
  }
];

const App: React.FC = () => {
  const { t } = useLanguage();
  const [currentView, setCurrentView] = useState<'home' | 'add'>('home');
  const [cars, setCars] = useState<Car[]>(MOCK_CARS);
  const [activeCategory, setActiveCategory] = useState<CarCategory | 'All'>('All');
  const [activeRegion, setActiveRegion] = useState<Region | 'All'>('All');

  const handleAddCar = (newCar: Car) => {
    setCars([newCar, ...cars]);
    setCurrentView('home');
  };

  const filteredCars = cars.filter(c => {
      const categoryMatch = activeCategory === 'All' || c.category === activeCategory;
      const regionMatch = activeRegion === 'All' || c.region === activeRegion;
      return categoryMatch && regionMatch;
  });

  return (
    <div className="min-h-screen bg-dark-900 pb-20 selection:bg-brand-500 selection:text-black">
      <Navbar 
        onNavigate={setCurrentView} 
        activeView={currentView}
      />

      {currentView === 'home' && (
        <>
          <Hero />
          
          <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-12">
            
            {/* Filter Bar */}
            <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center mb-10 gap-6 border-b border-white/5 pb-8">
              <div>
                <h2 className="text-3xl font-serif font-bold text-white tracking-wide">{t('latest_arrivals')}</h2>
                <p className="text-brand-400/80 text-sm mt-2 tracking-wider uppercase">{t('curated_collection')}</p>
              </div>
              
              <div className="flex flex-col sm:flex-row gap-4 w-full lg:w-auto">
                
                {/* Region Drop Menu - Expanded Worldwide */}
                <div className="relative group">
                    <div className="flex items-center gap-2 bg-dark-800 border border-white/10 px-5 py-2.5 rounded-sm cursor-pointer hover:border-brand-500/50 transition-all shadow-md shadow-black/50 w-full sm:w-64">
                        <Globe className="h-4 w-4 text-brand-500 flex-shrink-0" />
                        <select 
                            value={activeRegion}
                            onChange={(e) => setActiveRegion(e.target.value as Region | 'All')}
                            className="bg-transparent text-gray-200 text-sm font-medium focus:outline-none cursor-pointer appearance-none w-full"
                        >
                            <option value="All" className="bg-dark-900 text-gray-300">{t('all_regions')}</option>
                            {Object.values(Region).map(reg => (
                                <option key={reg} value={reg} className="bg-dark-900 text-brand-100">{reg}</option>
                            ))}
                        </select>
                    </div>
                </div>

                {/* Category Filters */}
                <div className="flex items-center gap-2 overflow-x-auto w-full sm:w-auto pb-2 sm:pb-0 no-scrollbar">
                  <Filter className="h-5 w-5 text-brand-600 mr-2 flex-shrink-0" />
                  <button 
                    onClick={() => setActiveCategory('All')}
                    className={`px-5 py-2.5 rounded-sm text-xs font-bold uppercase tracking-wider whitespace-nowrap transition-all border ${activeCategory === 'All' ? 'bg-brand-600 border-brand-500 text-black' : 'bg-dark-800 border-white/10 text-gray-400 hover:text-brand-400 hover:border-brand-500/30'}`}
                  >
                    All
                  </button>
                  {Object.values(CarCategory).map(cat => (
                    <button
                      key={cat}
                      onClick={() => setActiveCategory(cat)}
                      className={`px-5 py-2.5 rounded-sm text-xs font-bold uppercase tracking-wider whitespace-nowrap transition-all border ${activeCategory === cat ? 'bg-brand-600 border-brand-500 text-black' : 'bg-dark-800 border-white/10 text-gray-400 hover:text-brand-400 hover:border-brand-500/30'}`}
                    >
                      {cat}
                    </button>
                  ))}
                </div>

              </div>
            </div>

            {/* Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {filteredCars.map(car => (
                <CarCard key={car.id} car={car} />
              ))}
            </div>

            {filteredCars.length === 0 && (
              <div className="text-center py-32 text-gray-500 bg-dark-800/30 rounded-sm border border-dashed border-white/10">
                <Gem className="h-12 w-12 mx-auto mb-4 text-brand-900" />
                <p className="text-xl font-serif text-brand-400">No exclusive vehicles found.</p>
                <p className="text-sm mt-2 text-gray-500">Adjust your criteria to view our worldwide inventory.</p>
              </div>
            )}
          </main>
        </>
      )}

      {currentView === 'add' && (
        <div className="pt-8">
          <AddCarForm onAdd={handleAddCar} onCancel={() => setCurrentView('home')} />
        </div>
      )}
      
      <footer className="mt-24 border-t border-brand-900/20 bg-gradient-to-b from-dark-900 to-black py-16">
        <div className="max-w-7xl mx-auto px-4 text-center">
            <div className="flex justify-center items-center gap-3 mb-6">
              <Gem className="h-6 w-6 text-brand-600" />
              <span className="text-2xl font-serif font-bold text-white tracking-widest">SURA <span className="text-brand-600">DUBAI</span></span>
            </div>
            <p className="text-gray-500 text-sm leading-relaxed tracking-wide">
              © {new Date().getFullYear()} Sura Dubai. {t('footer_rights')}
              <br/>Official partner of Dubai Luxury Motor Show.
            </p>
        </div>
      </footer>

      <WhatsAppButton />
    </div>
  );
};

export default App;
