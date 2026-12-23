import React from 'react';
import { Helmet } from 'react-helmet-async';
import { useLocation } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import Header from './Header';
import Footer from './Footer';
import ScrollProgress from './ScrollProgress';
import WhatsAppFloat from './WhatsAppFloat';

interface LayoutProps {
  children: React.ReactNode;
  title?: string;
  description?: string;
  keywords?: string;
}

const Layout = ({
  children,
  title,
  description,
  keywords
}: LayoutProps) => {
  const { t } = useTranslation();
  const location = useLocation();

  const finalTitle = title || t('layout.defaultTitle');
  const finalDescription = description || t('layout.defaultDescription');
  const finalKeywords = keywords || t('layout.defaultKeywords');

  const fullTitle = finalTitle.includes('MaitAi') ? finalTitle : `${finalTitle} | MaitAi`;
  const canonicalUrl = `https://maitai.com.br${location.pathname}`;

  return (
    <div className="min-h-screen flex flex-col">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 focus:z-[9999] focus:bg-primary focus:text-primary-foreground focus:px-4 focus:py-2 focus:rounded-lg"
      >
        {t('accessibility.skipToContent')}
      </a>
      <Helmet>
        <title>{fullTitle}</title>
        <meta name="description" content={finalDescription} />
        <meta name="keywords" content={finalKeywords} />

        {/* Open Graph */}
        <meta property="og:title" content={fullTitle} />
        <meta property="og:description" content={finalDescription} />
        <meta property="og:type" content="website" />
        <meta property="og:url" content={canonicalUrl} />
        <meta property="og:image" content="https://maitai.com.br/maitai-og-image.jpg" />
        <meta property="og:locale" content="pt_BR" />
        <meta property="og:site_name" content="MaitAi" />

        {/* Twitter Card */}
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={fullTitle} />
        <meta name="twitter:description" content={finalDescription} />
        <meta name="twitter:image" content="https://maitai.com.br/maitai-og-image.jpg" />

        {/* Additional SEO */}
        <meta name="robots" content="index, follow" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="canonical" href={canonicalUrl} />
        <link rel="alternate" hrefLang="pt-BR" href={canonicalUrl} />
      </Helmet>

      <ScrollProgress />
      <Header />
      <main id="main-content" className="flex-1">
        {children}
      </main>
      <Footer />
      <WhatsAppFloat />
    </div>
  );
};

export default Layout;
