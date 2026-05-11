import React from 'react';
import { MessageCircle } from 'lucide-react';
import '../styles/FloatingWhatsApp.css';

const FloatingWhatsApp = () => {
  const whatsappNumber = '5513999999999';
  const whatsappUrl = `https://wa.me/${whatsappNumber}?text=Olá,%20gostaria%20de%20fazer%20uma%20encomenda!`;

  return (
    <a 
      href={whatsappUrl} 
      target="_blank" 
      rel="noopener noreferrer" 
      className="floating-whatsapp"
      aria-label="Contato pelo WhatsApp"
    >
      <MessageCircle size={28} color="#fff" />
    </a>
  );
};

export default FloatingWhatsApp;
