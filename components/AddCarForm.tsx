
import React, { useState, useRef } from 'react';
import { Sparkles, Upload, Video, X, Loader2, AlignLeft, Minus, Zap, Briefcase, Plus, Trash2, AlertTriangle } from 'lucide-react';
import { Car, CarCategory, CarCondition, Region, AIRefineAction } from '../types';
import { generateCarDescription, identifyCarFromImage, refineDescription, validateIsCar } from '../services/geminiService';
import { useLanguage } from '../contexts/LanguageContext';

interface AddCarFormProps {
  onAdd: (car: Car) => void;
  onCancel: () => void;
}

const AddCarForm: React.FC<AddCarFormProps> = ({ onAdd, onCancel }) => {
  const { t } = useLanguage();
  const [loading, setLoading] = useState(false);
  const [refining, setRefining] = useState(false);
  const [analyzingImage, setAnalyzingImage] = useState(false);
  const [uploadError, setUploadError] = useState<string | null>(null);
  const [formError, setFormError] = useState<string | null>(null);
  
  const [formData, setFormData] = useState({
    make: '',
    model: '',
    year: new Date().getFullYear(),
    price: 0,
    mileage: 0,
    condition: CarCondition.Used,
    category: CarCategory.Sedan,
    region: Region.UAE,
    features: '',
    description: '',
    sellerName: 'CurrentUser', // Mock
  });

  const [images, setImages] = useState<string[]>([]);
  const [videoPreview, setVideoPreview] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const videoInputRef = useRef<HTMLInputElement>(null);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    // Clear form error when user types
    if (formError) setFormError(null);
  };

  const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      if (images.length + e.target.files.length > 20) {
        setUploadError("You can only upload a maximum of 20 images.");
        return;
      }
      setUploadError(null);
      setAnalyzingImage(true);

      const newImages: string[] = [];
      
      for (let i = 0; i < e.target.files.length; i++) {
        const file = e.target.files[i];
        try {
          const base64 = await readFileAsBase64(file);
          const base64Data = base64.split(',')[1];
          
          // AI Validation
          const validation = await validateIsCar(base64Data, file.type);
          
          if (!validation.isCar) {
            setUploadError(`Image skipped: ${validation.reason || "Not recognized as a car."}`);
            continue; // Skip non-car images
          }

          newImages.push(base64);

          // Only try to identify car details from the FIRST image added
          if (images.length === 0 && newImages.length === 1) {
             const carDetails = await identifyCarFromImage(base64Data, file.type);
             if (carDetails) {
                setFormData(prev => ({
                    ...prev,
                    make: carDetails.make || prev.make,
                    model: carDetails.model || prev.model,
                    year: carDetails.yearGuess ? parseInt(carDetails.yearGuess.replace(/[^0-9]/g, '')) : prev.year
                }));
             }
          }

        } catch (err) {
          console.error("Error processing file", err);
        }
      }

      setImages(prev => [...prev, ...newImages]);
      setAnalyzingImage(false);
    }
  };

  const readFileAsBase64 = (file: File): Promise<string> => {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onloadend = () => resolve(reader.result as string);
      reader.onerror = reject;
      reader.readAsDataURL(file);
    });
  };

  const removeImage = (index: number) => {
    setImages(prev => prev.filter((_, i) => i !== index));
  };

  const handleVideoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      const url = URL.createObjectURL(file);
      setVideoPreview(url);
    }
  };

  const handleAIGenerate = async () => {
    if (!formData.make || !formData.model) {
      alert("Please enter Make and Model first.");
      return;
    }
    setLoading(true);
    const desc = await generateCarDescription({
      make: formData.make,
      model: formData.model,
      year: formData.year,
      condition: formData.condition,
      features: formData.features,
      region: formData.region
    });
    setFormData(prev => ({ ...prev, description: desc }));
    setLoading(false);
  };

  const handleAIRefine = async (action: AIRefineAction) => {
    if (!formData.description) return;
    setRefining(true);
    const refined = await refineDescription(formData.description, action);
    setFormData(prev => ({ ...prev, description: refined }));
    setRefining(false);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormError(null);

    // VALIDATION: Money (Price) is mandatory
    if (!formData.price || Number(formData.price) <= 0) {
      setFormError("Price is mandatory. Please enter a valid amount greater than 0.");
      // Scroll to top or highlight field
      return;
    }

    if (images.length === 0) {
      setFormError("Please upload at least one image.");
      return;
    }

    const newCar: Car = {
      id: Date.now().toString(),
      ...formData,
      year: Number(formData.year),
      price: Number(formData.price),
      mileage: Number(formData.mileage),
      imageUrls: images,
      videoUrl: videoPreview || undefined,
      postedDate: new Date().toISOString(),
      isFeatured: false,
    };

    onAdd(newCar);
  };

  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      <div className="bg-dark-800 rounded-2xl p-6 sm:p-10 border border-white/10 shadow-xl">
        <div className="flex justify-between items-center mb-8">
          <h2 className="text-2xl font-serif font-bold text-white">{t('list_vehicle')}</h2>
          <button onClick={onCancel} className="text-gray-400 hover:text-white">
            <X className="h-6 w-6" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-8">
          
          {/* Media Upload Section */}
          <div className="space-y-4">
             <div className="flex justify-between items-center">
                 <label className="block text-sm font-medium text-gray-400">{t('upload_photos')} (Max 20) <span className="text-brand-500">* AI Inspected</span></label>
                 <span className="text-xs text-gray-500">{images.length}/20</span>
             </div>

             {/* Image Grid */}
             <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-4">
                {images.map((img, idx) => (
                   <div key={idx} className="relative aspect-square rounded-lg overflow-hidden group border border-white/10">
                      <img src={img} alt={`Car ${idx}`} className="w-full h-full object-cover" />
                      <button 
                        type="button"
                        onClick={() => removeImage(idx)}
                        className="absolute top-1 right-1 bg-red-500/80 text-white p-1 rounded-full opacity-0 group-hover:opacity-100 transition-opacity"
                      >
                        <Trash2 className="h-3 w-3" />
                      </button>
                      {idx === 0 && <div className="absolute bottom-0 left-0 right-0 bg-brand-600 text-white text-[10px] text-center py-0.5 font-bold">COVER</div>}
                   </div>
                ))}
                
                {images.length < 20 && (
                   <div 
                     onClick={() => !analyzingImage && fileInputRef.current?.click()}
                     className={`aspect-square rounded-lg border-2 border-dashed border-white/20 flex flex-col items-center justify-center cursor-pointer hover:border-brand-500/50 hover:bg-white/5 transition-all ${analyzingImage ? 'opacity-50 cursor-not-allowed' : ''}`}
                   >
                      {analyzingImage ? (
                         <Loader2 className="h-6 w-6 text-brand-500 animate-spin" />
                      ) : (
                         <Plus className="h-6 w-6 text-gray-400" />
                      )}
                      <span className="text-xs text-gray-500 mt-2 text-center px-2">
                        {analyzingImage ? "Inspecting..." : t('upload_photos')}
                      </span>
                   </div>
                )}
             </div>
             
             {uploadError && (
               <div className="flex items-center gap-2 text-red-400 text-sm bg-red-900/20 p-3 rounded-lg border border-red-500/20">
                 <AlertTriangle className="h-4 w-4" />
                 {uploadError}
               </div>
             )}

             <input 
                type="file" 
                ref={fileInputRef} 
                className="hidden" 
                accept="image/*" 
                multiple
                onChange={handleImageUpload} 
              />

             {/* Video Upload - Compact */}
             <div className="pt-4 border-t border-white/5">
                <label className="block text-sm font-medium text-gray-400 mb-2">{t('upload_video')} (1 max)</label>
                {videoPreview ? (
                    <div className="relative w-full max-w-xs aspect-video rounded-lg overflow-hidden border border-white/10">
                        <video src={videoPreview} className="w-full h-full object-cover" controls />
                        <button 
                            type="button"
                            onClick={() => { setVideoPreview(null); if(videoInputRef.current) videoInputRef.current.value = ''; }}
                            className="absolute top-2 right-2 bg-black/60 text-white p-1 rounded-full hover:bg-red-500 transition-colors"
                        >
                            <X className="h-3 w-3" />
                        </button>
                    </div>
                ) : (
                    <button 
                        type="button"
                        onClick={() => videoInputRef.current?.click()}
                        className="flex items-center gap-2 text-brand-400 hover:text-brand-300 text-sm font-medium px-4 py-2 bg-brand-900/10 rounded-lg border border-brand-500/30 border-dashed"
                    >
                        <Video className="h-4 w-4" />
                        <span>{t('upload_video')}</span>
                    </button>
                )}
                <input 
                    type="file" 
                    ref={videoInputRef} 
                    className="hidden" 
                    accept="video/*" 
                    onChange={handleVideoUpload} 
                />
             </div>
          </div>

          {/* Basic Details */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
             <div>
                <label className="block text-sm font-medium text-gray-400 mb-1">{t('make')}</label>
                <input 
                  type="text" 
                  name="make"
                  value={formData.make}
                  onChange={handleInputChange}
                  className="w-full bg-dark-900 border border-white/10 rounded-lg px-4 py-3 text-white focus:ring-2 focus:ring-brand-500 focus:outline-none" 
                  placeholder="e.g. Porsche"
                  required
                />
             </div>
             <div>
                <label className="block text-sm font-medium text-gray-400 mb-1">{t('model')}</label>
                <input 
                  type="text" 
                  name="model"
                  value={formData.model}
                  onChange={handleInputChange}
                  className="w-full bg-dark-900 border border-white/10 rounded-lg px-4 py-3 text-white focus:ring-2 focus:ring-brand-500 focus:outline-none" 
                  placeholder="e.g. 911 GT3"
                  required
                />
             </div>
             <div>
                <label className="block text-sm font-medium text-gray-400 mb-1">{t('year')}</label>
                <input 
                  type="number" 
                  name="year"
                  value={formData.year}
                  onChange={handleInputChange}
                  className="w-full bg-dark-900 border border-white/10 rounded-lg px-4 py-3 text-white focus:ring-2 focus:ring-brand-500 focus:outline-none" 
                  required
                />
             </div>
             <div>
                <label className="block text-sm font-medium text-gray-400 mb-1">{t('mileage')} (km)</label>
                <input 
                  type="number" 
                  name="mileage"
                  value={formData.mileage}
                  onChange={handleInputChange}
                  className="w-full bg-dark-900 border border-white/10 rounded-lg px-4 py-3 text-white focus:ring-2 focus:ring-brand-500 focus:outline-none" 
                  required
                />
             </div>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-gray-400 mb-1">
                    {t('price')} ($ USD) <span className="text-brand-500">*</span>
                </label>
                <input 
                  type="number" 
                  name="price"
                  value={formData.price}
                  onChange={handleInputChange}
                  className={`w-full bg-dark-900 border rounded-lg px-4 py-3 text-white focus:ring-2 focus:outline-none ${!formData.price || formData.price <= 0 ? 'border-brand-500/50 focus:border-brand-500' : 'border-white/10 focus:ring-brand-500'}`}
                  placeholder="0.00"
                  required
                  min="1"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-400 mb-1">{t('category')}</label>
                <select 
                  name="category" 
                  value={formData.category}
                  onChange={handleInputChange}
                  className="w-full bg-dark-900 border border-white/10 rounded-lg px-4 py-3 text-white focus:ring-2 focus:ring-brand-500 focus:outline-none"
                >
                  {Object.values(CarCategory).map(cat => (
                    <option key={cat} value={cat}>{cat}</option>
                  ))}
                </select>
              </div>
          </div>

           <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-gray-400 mb-1">{t('region_spec')}</label>
                <select 
                  name="region" 
                  value={formData.region}
                  onChange={handleInputChange}
                  className="w-full bg-dark-900 border border-white/10 rounded-lg px-4 py-3 text-white focus:ring-2 focus:ring-brand-500 focus:outline-none"
                >
                  {Object.values(Region).map(reg => (
                    <option key={reg} value={reg}>{reg}</option>
                  ))}
                </select>
              </div>
              <div>
                 <label className="block text-sm font-medium text-gray-400 mb-1">{t('condition')}</label>
                 <div className="flex gap-4 items-center h-[48px]">
                   {Object.values(CarCondition).map(cond => (
                     <label key={cond} className="flex items-center gap-2 cursor-pointer">
                       <input 
                        type="radio" 
                        name="condition" 
                        value={cond} 
                        checked={formData.condition === cond}
                        onChange={handleInputChange}
                        className="text-brand-500 focus:ring-brand-500 bg-dark-900 border-white/20" 
                       />
                       <span className="text-white text-xs sm:text-sm">{cond}</span>
                     </label>
                   ))}
                 </div>
              </div>
          </div>

          <div>
             <label className="block text-sm font-medium text-gray-400 mb-1">Key Features (for AI Generator)</label>
             <input 
                type="text" 
                name="features"
                value={formData.features}
                onChange={handleInputChange}
                className="w-full bg-dark-900 border border-white/10 rounded-lg px-4 py-3 text-white focus:ring-2 focus:ring-brand-500 focus:outline-none" 
                placeholder="e.g. Carbon ceramics, Weissach package, 1 owner, Lift system"
              />
          </div>

          {/* AI Text Editor */}
          <div>
            <div className="flex justify-between items-center mb-2">
               <label className="block text-sm font-medium text-gray-400">Description AI Editor</label>
            </div>
            
            {/* Toolbar */}
            <div className="bg-dark-900 border-x border-t border-white/10 rounded-t-lg p-2 flex flex-wrap gap-2 items-center">
                <button 
                    type="button"
                    onClick={handleAIGenerate}
                    disabled={loading || refining}
                    className="flex items-center gap-2 px-3 py-1.5 bg-brand-600 hover:bg-brand-500 text-white text-xs font-semibold rounded transition-colors disabled:opacity-50"
                >
                    {loading ? <Loader2 className="h-3 w-3 animate-spin" /> : <Sparkles className="h-3 w-3" />}
                    {t('generate_ai')}
                </button>
                
                <div className="w-px h-6 bg-white/10 mx-1"></div>
                
                <button 
                    type="button"
                    onClick={() => handleAIRefine('expand')}
                    disabled={loading || refining || !formData.description}
                    className="flex items-center gap-1.5 px-3 py-1.5 bg-white/5 hover:bg-white/10 text-gray-300 hover:text-white text-xs rounded transition-colors disabled:opacity-30"
                    title="Make it longer"
                >
                   {refining ? <Loader2 className="h-3 w-3 animate-spin" /> : <AlignLeft className="h-3 w-3" />}
                   {t('expand')}
                </button>

                <button 
                    type="button"
                    onClick={() => handleAIRefine('shorten')}
                    disabled={loading || refining || !formData.description}
                    className="flex items-center gap-1.5 px-3 py-1.5 bg-white/5 hover:bg-white/10 text-gray-300 hover:text-white text-xs rounded transition-colors disabled:opacity-30"
                    title="Summarize"
                >
                   {refining ? <Loader2 className="h-3 w-3 animate-spin" /> : <Minus className="h-3 w-3" />}
                   {t('shorten')}
                </button>

                 <button 
                    type="button"
                    onClick={() => handleAIRefine('hype')}
                    disabled={loading || refining || !formData.description}
                    className="flex items-center gap-1.5 px-3 py-1.5 bg-white/5 hover:bg-white/10 text-gray-300 hover:text-white text-xs rounded transition-colors disabled:opacity-30"
                    title="Add Hype"
                >
                   {refining ? <Loader2 className="h-3 w-3 animate-spin" /> : <Zap className="h-3 w-3" />}
                   {t('hype')}
                </button>

                 <button 
                    type="button"
                    onClick={() => handleAIRefine('professional')}
                    disabled={loading || refining || !formData.description}
                    className="flex items-center gap-1.5 px-3 py-1.5 bg-white/5 hover:bg-white/10 text-gray-300 hover:text-white text-xs rounded transition-colors disabled:opacity-30"
                    title="Make Formal"
                >
                   {refining ? <Loader2 className="h-3 w-3 animate-spin" /> : <Briefcase className="h-3 w-3" />}
                   {t('formal')}
                </button>
            </div>

            <textarea 
              name="description"
              value={formData.description}
              onChange={handleInputChange}
              rows={6}
              className="w-full bg-dark-900 border border-white/10 rounded-b-lg px-4 py-3 text-white focus:ring-2 focus:ring-brand-500 focus:outline-none text-sm leading-relaxed" 
              placeholder="Enter details or let AI write it for you..."
              required
            />
            <p className="text-xs text-gray-500 mt-2 text-right">
                {formData.description.length} characters
            </p>
          </div>

          {formError && (
             <div className="flex items-center gap-2 text-red-400 text-sm bg-red-900/20 p-3 rounded-lg border border-red-500/20 animate-pulse">
               <AlertTriangle className="h-4 w-4" />
               {formError}
             </div>
          )}

          <div className="pt-4 flex gap-4">
             <button 
               type="submit"
               className="flex-1 bg-brand-600 text-white font-bold py-3 rounded-lg hover:bg-brand-500 transition-all shadow-lg shadow-brand-500/20 uppercase tracking-wide"
             >
               {t('post_listing')}
             </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AddCarForm;
