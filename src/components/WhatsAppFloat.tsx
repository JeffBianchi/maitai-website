import React, { useState, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { MessageCircle, X } from 'lucide-react';
import { getWhatsappUrl } from '@/config/contacts';

const routeMessages: Record<string, string> = {
  '/': 'analysis',
  '/sobre-nos': 'sobre',
  '/contato': 'contact',
  '/solucoes/b2b': 'b2b',
  '/solucoes/sites-que-convertem': 'sitesQueConvertem',
  '/solucoes/maitai-convert': 'convert',
  '/solucoes/outsourcing': 'outsourcing',
  '/solucoes/recrutamento': 'recrutamento',
  '/solucoes/automacao': 'automacao',
  '/solucoes/analise-dados': 'dados',
  '/solucoes/seguranca': 'seguranca',
  '/solucoes/cloud': 'cloud',
  '/solucoes/consultoria': 'consultoria',
};

const routeTooltips: Record<string, string> = {
  '/': 'home',
  '/solucoes/b2b': 'b2b',
  '/solucoes/sites-que-convertem': 'sitesQueConvertem',
  '/solucoes/maitai-convert': 'convert',
  '/solucoes/outsourcing': 'outsourcing',
  '/solucoes/recrutamento': 'recrutamento',
  '/solucoes/seguranca': 'seguranca',
  '/solucoes/cloud': 'cloud',
  '/solucoes/automacao': 'automacao',
  '/solucoes/analise-dados': 'dados',
  '/solucoes/consultoria': 'consultoria',
};

const WhatsAppFloat = () => {
  const location = useLocation();
  const { t } = useTranslation();
  const [showTooltip, setShowTooltip] = useState(false);
  const [dismissed, setDismissed] = useState(false);
  const [visible, setVisible] = useState(false);

  const messageKey = routeMessages[location.pathname] || 'default';
  const tooltipKey = routeTooltips[location.pathname] || 'default';
  const message = t(`whatsapp.messages.${messageKey}`);
  const tooltip = t(`whatsapp.tooltips.${tooltipKey}`);
  const whatsappUrl = getWhatsappUrl(message);

  // Show button after a short delay for smooth entrance
  useEffect(() => {
    const timer = setTimeout(() => setVisible(true), 1500);
    return () => clearTimeout(timer);
  }, []);

  // Show tooltip after 5s on page, reset on route change
  useEffect(() => {
    setDismissed(false);
    setShowTooltip(false);
    const timer = setTimeout(() => {
      setShowTooltip(true);
    }, 5000);
    return () => clearTimeout(timer);
  }, [location.pathname]);

  // Auto-hide tooltip after 8 seconds
  useEffect(() => {
    if (showTooltip && !dismissed) {
      const timer = setTimeout(() => setShowTooltip(false), 8000);
      return () => clearTimeout(timer);
    }
  }, [showTooltip, dismissed]);

  // Don't show on admin pages
  if (location.pathname === '/admin') {
    return null;
  }

  return (
    <div
      className={`fixed bottom-6 right-6 z-50 flex items-end gap-3 transition-all duration-500 ${
        visible ? 'translate-y-0 opacity-100' : 'translate-y-16 opacity-0'
      }`}
    >
      {/* Contextual Tooltip */}
      {showTooltip && !dismissed && (
        <div className="relative animate-in slide-in-from-right-4 fade-in duration-300 max-w-[240px]">
          <div className="bg-background/95 backdrop-blur-md border border-border/50 rounded-xl px-4 py-3 shadow-lg">
            <button
              onClick={() => setDismissed(true)}
              className="absolute -top-2 -right-2 bg-muted rounded-full p-0.5 hover:bg-muted-foreground/20 transition-colors"
              aria-label={t('whatsapp.close')}
            >
              <X className="h-3 w-3 text-muted-foreground" />
            </button>
            <p className="text-sm text-foreground font-medium leading-snug">
              {tooltip}
            </p>
          </div>
          {/* Arrow pointing to button */}
          <div className="absolute top-1/2 -right-2 -translate-y-1/2 w-0 h-0 border-t-[6px] border-t-transparent border-b-[6px] border-b-transparent border-l-[8px] border-l-border/50" />
        </div>
      )}

      {/* WhatsApp Button */}
      <a
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="group relative flex items-center justify-center w-14 h-14 rounded-full bg-[#25D366] text-white shadow-lg hover:shadow-xl hover:scale-110 transition-all duration-300"
        aria-label={t('whatsapp.ariaLabel')}
        onClick={() => setDismissed(true)}
      >
        {/* Pulse ring */}
        <span className="absolute inset-0 rounded-full bg-[#25D366] animate-ping opacity-20" />
        <MessageCircle className="h-6 w-6 relative z-10" />
      </a>
    </div>
  );
};

export default WhatsAppFloat;
