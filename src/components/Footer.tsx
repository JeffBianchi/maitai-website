import React from 'react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { Mail, MessageCircle, MapPin } from 'lucide-react';
import logoHorizontal from '@/assets/logo-horizontal.png';
import { getWhatsappUrl, getActiveContact } from '@/config/contacts';
import { pillars } from '@/data/services';

const Footer = () => {
  const currentYear = new Date().getFullYear();
  const { t } = useTranslation();
  const activeContact = getActiveContact();

  const whatsappUrl = getWhatsappUrl(t('whatsapp.messages.default'));

  return (
    <footer className="relative overflow-hidden border-t border-border/30">
      <div className="absolute inset-0 hero-gradient" />
      <div className="absolute inset-0 tech-grid opacity-10" />
      <div className="container mx-auto px-4 py-12 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8">
          {/* Company Info */}
          <div className="space-y-4 lg:col-span-2">
            <div className="flex items-center">
              <img
                src={logoHorizontal}
                alt="MaitAI Logo"
                className="h-20 w-auto object-contain"
              />
            </div>
            <p className="text-muted-foreground text-sm leading-relaxed max-w-sm">
              {t('footer.description')}
            </p>
            <div className="flex space-x-4">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-muted-foreground hover:text-primary hover:scale-110 transition-all duration-300 glow-on-hover"
                aria-label="WhatsApp"
              >
                <MessageCircle className="h-5 w-5" />
              </a>
              <a
                href={`mailto:${activeContact.email}`}
                className="text-muted-foreground hover:text-primary hover:scale-110 transition-all duration-300 glow-on-hover"
                aria-label="Email"
              >
                <Mail className="h-5 w-5" />
              </a>
            </div>
          </div>

          {/* Solutions by Pillar */}
          {pillars.map((pillar) => (
            <div key={pillar.id}>
              <h3 className="font-semibold text-foreground mb-4 text-glow flex items-center gap-2">
                <pillar.icon className="h-4 w-4 text-primary" />
                {t(`pillars.${pillar.id}.name`)}
              </h3>
              <ul className="space-y-3">
                {pillar.services.map((service) => (
                  <li key={service.path}>
                    <Link
                      to={service.path}
                      className="text-muted-foreground hover:text-primary hover:translate-x-2 transition-all duration-300 text-sm block"
                    >
                      {t(`services.${service.id}.name`)}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-border/30 mt-8 pt-6">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <div className="flex flex-col sm:flex-row items-center gap-2 sm:gap-6">
              <p className="text-muted-foreground text-sm">
                {t('footer.copyright', { year: currentYear })}
              </p>
              <div className="flex items-center gap-4 text-sm">
                <Link to="/contato" className="text-muted-foreground hover:text-primary transition-colors">
                  {t('header.contact')}
                </Link>
                <span className="text-border">·</span>
                <Link to="/sobre-nos" className="text-muted-foreground hover:text-primary transition-colors">
                  {t('header.about')}
                </Link>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <a
                href={`mailto:${activeContact.email}`}
                className="text-muted-foreground hover:text-primary transition-colors text-sm"
              >
                {activeContact.email}
              </a>
              <span className="text-border">·</span>
              <span className="text-muted-foreground text-sm">{t('footer.location')}</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
