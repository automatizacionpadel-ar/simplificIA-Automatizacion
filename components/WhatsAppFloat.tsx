import { SiteIcon } from './SiteIcon';
import React from 'react';
import { buildWhatsAppLink, WHATSAPP_MESSAGES } from './whatsapp';

export const WhatsAppFloat: React.FC = () => (
  <a
    href={buildWhatsAppLink(WHATSAPP_MESSAGES.consulta)}
    target="_blank"
    rel="noopener noreferrer"
    aria-label="Escribinos por WhatsApp"
    className="fixed bottom-4 right-4 z-40 flex h-12 w-12 items-center justify-center rounded-sm bg-primary text-primary-foreground shadow-2xl shadow-primary/30 transition-transform hover:scale-105 active:scale-95 md:bottom-8 md:right-8 md:h-14 md:w-14"
  >
    <SiteIcon name="whatsapp" className="text-2xl md:text-3xl" />
  </a>
);
