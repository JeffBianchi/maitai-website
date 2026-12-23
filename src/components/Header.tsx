import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { Button } from '@/components/ui/button';
import { ChevronDown, Menu, X, MessageCircle } from 'lucide-react';
import { ModeToggle } from './mode-toggle';
import LanguageSelector from './LanguageSelector';
import logoHorizontal from '@/assets/logo-horizontal.png';
import { getWhatsappUrl } from '@/config/contacts';
import { pillars } from '@/data/services';
import { languages } from '@/i18n';

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isSolutionsOpen, setIsSolutionsOpen] = useState(false);
  const location = useLocation();
  const { t, i18n } = useTranslation();
  const enabledLanguages = languages.filter((l) => l.enabled);
  const whatsappUrl = getWhatsappUrl(t('whatsapp.messages.analysis'));

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/50 glass-card backdrop-blur-xl">
      <div className="container relative flex h-16 items-center justify-between px-4">
        {/* Logo */}
        <Link to="/" className="flex items-center space-x-2">
          <div className="flex items-center">
            <img
              src={logoHorizontal}
              alt="MaitAI Logo"
              className="h-20 md:h-24 w-auto object-contain"
            />
          </div>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center space-x-8">
          <Link
            to="/"
            className={`font-medium transition-colors hover:text-primary ${location.pathname === '/' ? 'text-primary' : 'text-foreground'
              }`}
          >
            {t('header.home')}
          </Link>

          <Link
            to="/sobre-nos"
            className={`font-medium transition-colors hover:text-primary ${location.pathname === '/sobre-nos' ? 'text-primary' : 'text-foreground'
              }`}
          >
            {t('header.about')}
          </Link>

          <Link
            to="/solucoes/b2b"
            className={`font-semibold transition-all hover:text-primary flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-primary/10 text-primary border border-primary/20 ${location.pathname === '/solucoes/b2b' ? 'bg-primary/20 text-primary border-primary/30' : ''
              }`}
          >
            <span>{t('header.b2b') || 'Soluções B2B'}</span>
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
            </span>
          </Link>

          {/* Solutions Mega Menu */}
          <div
            className="flex items-center h-16"
            onMouseEnter={() => setIsSolutionsOpen(true)}
            onMouseLeave={() => setIsSolutionsOpen(false)}
          >
            <button
              className="flex items-center font-medium text-foreground hover:text-primary transition-colors py-2"
              aria-expanded={isSolutionsOpen}
              aria-haspopup="true"
              onClick={() => setIsSolutionsOpen(!isSolutionsOpen)}
              onKeyDown={(e) => e.key === 'Escape' && setIsSolutionsOpen(false)}
            >
              {t('header.solutions')}
              <ChevronDown className={`ml-1 h-4 w-4 transition-transform ${isSolutionsOpen ? 'rotate-180' : ''}`} />
            </button>

            {isSolutionsOpen && (
              <div
                className="absolute top-full left-1/2 -translate-x-1/2 pt-2 w-[850px] max-w-[90vw] z-[100]"
                role="menu"
                aria-label={t('header.solutions')}
              >
                <div className="glass-card rounded-xl p-6 border border-border/50 shadow-xl">
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                    {pillars.map((pillar) => (
                      <div key={pillar.id} className="space-y-2">
                        {/* Pillar Header */}
                        <div className="flex items-center gap-2 px-2 pb-2 border-b border-border/30">
                          <pillar.icon className="h-4 w-4 text-primary" />
                          <span className="text-xs font-bold uppercase tracking-wider text-primary">
                            {t(`pillars.${pillar.id}.name`)}
                          </span>
                        </div>
                        {/* Pillar Services */}
                        {pillar.services.map((service) => (
                          <Link
                            key={service.path}
                            to={service.path}
                            role="menuitem"
                            onClick={() => setIsSolutionsOpen(false)}
                            className="block px-3 py-2 text-sm font-medium text-foreground hover:bg-accent/50 hover:text-primary rounded-md transition-all duration-200"
                          >
                            {t(`services.${service.id}.name`)}
                          </Link>
                        ))}
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}
          </div>

          <Link
            to="/contato"
            className={`font-medium transition-colors hover:text-primary ${location.pathname === '/contato' ? 'text-primary' : 'text-foreground'
              }`}
          >
            {t('header.contact')}
          </Link>
        </nav>

        {/* CTA Button & Theme Toggle */}
        <div className="hidden md:flex items-center gap-2">
          <LanguageSelector />
          <ModeToggle />
          <Button asChild className="cta-glow">
            <a href={whatsappUrl} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2">
              <MessageCircle className="h-4 w-4" />
              {t('header.cta')}
            </a>
          </Button>
        </div>

        {/* Mobile Menu Button */}
        <button
          className="md:hidden h-11 w-11 flex items-center justify-center rounded-md hover:bg-accent transition-colors"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          aria-label={isMenuOpen ? "Fechar menu" : "Abrir menu"}
          aria-expanded={isMenuOpen}
        >
          {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="md:hidden border-t bg-background p-4">
          <nav className="flex flex-col space-y-4">
            <Link
              to="/"
              className="font-medium text-foreground hover:text-primary transition-colors"
              onClick={() => setIsMenuOpen(false)}
            >
              {t('header.home')}
            </Link>

            <Link
              to="/sobre-nos"
              className="font-medium text-foreground hover:text-primary transition-colors"
              onClick={() => setIsMenuOpen(false)}
            >
              {t('header.about')}
            </Link>

            <Link
              to="/solucoes/b2b"
              className="font-semibold text-primary hover:text-primary/80 transition-colors flex items-center gap-2"
              onClick={() => setIsMenuOpen(false)}
            >
              <span>{t('header.b2b') || 'Soluções B2B'}</span>
              <span className="flex h-2 w-2 relative">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
              </span>
            </Link>

            {/* Mobile Solutions - Grouped by Pillar */}
            <div className="space-y-4">
              <div className="font-medium text-foreground">{t('header.solutions')}</div>
              {pillars.map((pillar) => (
                <div key={pillar.id} className="ml-2 space-y-1">
                  <div className="flex items-center gap-2 mb-1">
                    <pillar.icon className="h-3.5 w-3.5 text-primary" />
                    <span className="text-xs font-bold uppercase tracking-wider text-primary">
                      {t(`pillars.${pillar.id}.name`)}
                    </span>
                  </div>
                  <div className="ml-5 space-y-2">
                    {pillar.services.map((service) => (
                      <Link
                        key={service.path}
                        to={service.path}
                        className="block font-medium text-muted-foreground hover:text-primary transition-colors"
                        onClick={() => setIsMenuOpen(false)}
                      >
                        {t(`services.${service.id}.name`)}
                      </Link>
                    ))}
                  </div>
                </div>
              ))}
            </div>

            <Link
              to="/contato"
              className="font-medium text-foreground hover:text-primary transition-colors"
              onClick={() => setIsMenuOpen(false)}
            >
              {t('header.contact')}
            </Link>

            <div className="flex flex-col space-y-4 pt-4 border-t border-border">
              <div className="font-medium text-foreground">{t('languageSelector.label', 'Idioma')}</div>
              <div className="grid grid-cols-2 gap-2">
                {enabledLanguages.map((lang) => (
                  <Button
                    key={lang.code}
                    variant={i18n.language === lang.code ? "default" : "outline"}
                    size="sm"
                    onClick={() => {
                      i18n.changeLanguage(lang.code);
                      setIsMenuOpen(false);
                    }}
                    className="flex items-center justify-start gap-2 h-10 w-full"
                  >
                    <span className="text-lg">{lang.flag}</span>
                    <span className="text-sm truncate">{lang.name}</span>
                  </Button>
                ))}
              </div>

              <div className="flex items-center justify-between pt-4 border-t border-border">
                <ModeToggle />
                <Button asChild className="flex-1 ml-4 cta-glow">
                  <a href={whatsappUrl} target="_blank" rel="noopener noreferrer" className="flex items-center justify-center gap-2">
                    <MessageCircle className="h-4 w-4" />
                    {t('header.cta')}
                  </a>
                </Button>
              </div>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
};

export default Header;
