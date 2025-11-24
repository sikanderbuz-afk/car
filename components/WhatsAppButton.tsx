
import React from 'react';
import { MessageCircle } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';

const WhatsAppButton: React.FC = () => {
  const { t } = useLanguage();
  const phoneNumber = "971502041173";
  const message = encodeURIComponent("Hi Sura Dubai, I'm interested in your collection.");

  return (
    <a 
      href={`https://wa.me/${phoneNumber}?text=${message}`}
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-6 right-6 z-50 flex items-center gap-2 bg-[#25D366] hover:bg-[#20ba5a] text-white px-5 py-3 rounded-full shadow-[0_0_20px_rgba(37,211,102,0.4)] transition-all hover:scale-105 group"
    >
      <MessageCircle className="h-6 w-6 fill-white" />
      <span className="font-bold tracking-wide hidden sm:block">{t('contact_via_whatsapp')}</span>
    </a>
  );
};

export default WhatsAppButton;
