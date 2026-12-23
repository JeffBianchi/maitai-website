import React from 'react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import ServiceCard from '@/components/ServiceCard';
import InteractiveSolutionsShowcase from '@/components/InteractiveSolutionsShowcase';
import AnimatedBackground from '@/components/AnimatedBackground';
import Layout from '@/components/Layout';
import HeroDashboardMockup from '@/components/HeroDashboardMockup';
import {
  MessageSquare,
  ArrowRight,
  CheckCircle,
  TrendingUp,
  Users
} from 'lucide-react';
import { getWhatsappUrl } from '@/config/contacts';

const HomePage = () => {
  const { t } = useTranslation();

  const whatsappUrl = getWhatsappUrl(t('whatsapp.messages.analysis'));

  const benefits = (t('hero.benefits', { returnObjects: true }) as string[]).slice(0, 3);

  return (
    <Layout
      title={t('pages.home.seo.title')}
      description={t('pages.home.seo.description')}
      keywords={t('pages.home.seo.keywords')}
    >
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-background">
        <AnimatedBackground />
        <div className="absolute inset-0 tech-grid opacity-20" />
        <div className="absolute inset-0 bg-gradient-to-t from-background/80 via-transparent to-background/40" />
        <div className="container mx-auto px-4 md:px-6 lg:px-8 py-8 lg:py-20 relative z-10">
          <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center">
            <div className="space-y-8 fade-in-up pt-0">
              <div className="space-y-4">
                <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-5xl xl:text-5xl 2xl:text-6xl font-bold leading-tight">
                  <span className="text-foreground">{t('hero.title1')} </span>
                  <span className="text-primary text-glow">{t('hero.title2')} </span>
                  <span className="text-foreground">{t('hero.title3')}</span>
                </h1>
                <p className="text-xl text-muted-foreground leading-relaxed max-w-lg">
                  {t('hero.subtitle')}
                </p>
              </div>

              <div className="space-y-4">
                {benefits.map((benefit, index) => (
                  <div key={index} className="flex items-center space-x-3">
                    <CheckCircle className="h-5 w-5 text-primary flex-shrink-0" />
                    <span className="text-muted-foreground">{benefit}</span>
                  </div>
                ))}
              </div>

              <div className="flex flex-col sm:flex-row gap-4">
                <Button size="lg" className="cta-glow text-base" asChild>
                  <a href="#solucoes" className="flex items-center gap-2">
                    {t('hero.ctaPrimary')}
                    <ArrowRight className="h-4 w-4" />
                  </a>
                </Button>
                <Button variant="outline" size="lg" asChild>
                  <a href={whatsappUrl} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2">
                    <MessageSquare className="h-5 w-5" />
                    {t('header.cta')}
                  </a>
                </Button>
              </div>
            </div>

            <div className="relative fade-in pt-0" aria-label={t('pages.home.heroImageAlt')}>
              <HeroDashboardMockup />
            </div>
          </div>
        </div>
      </section>

      {/* About Teaser Section */}
      <section className="py-20 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-background via-muted/30 to-background" />
        <div className="absolute inset-0 tech-grid opacity-5" />
        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-4xl mx-auto text-center space-y-8">
            <div className="space-y-4 fade-in-up">
              <h2 className="text-3xl md:text-4xl font-bold text-foreground">
                {t('whyUs.title')}
              </h2>
              <p className="text-xl text-muted-foreground leading-relaxed">
                {t('whyUs.subtitle')}
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-8 mt-12">
              <div className="glass-card p-6 text-center group glow-on-hover">
                <div className="bg-primary/10 p-4 rounded-full w-16 h-16 mx-auto mb-4 flex items-center justify-center group-hover:bg-primary/20 transition-all duration-300 neon-border">
                  <TrendingUp className="h-8 w-8 text-primary group-hover:scale-110 transition-transform duration-300" />
                </div>
                <h3 className="font-semibold text-lg mb-2 text-glow">{t('whyUs.stats.projects')}</h3>
                <p className="text-muted-foreground text-sm">{t('whyUs.stats.projectsLabel')}</p>
              </div>

              <div className="glass-card p-6 text-center group glow-on-hover">
                <div className="bg-primary/10 p-4 rounded-full w-16 h-16 mx-auto mb-4 flex items-center justify-center group-hover:bg-primary/20 transition-all duration-300 neon-border">
                  <Users className="h-8 w-8 text-primary group-hover:scale-110 transition-transform duration-300" />
                </div>
                <h3 className="font-semibold text-lg mb-2 text-glow">{t('whyUs.stats.companies')}</h3>
                <p className="text-muted-foreground text-sm">{t('whyUs.stats.companiesLabel')}</p>
              </div>

              <div className="glass-card p-6 text-center group glow-on-hover">
                <div className="bg-primary/10 p-4 rounded-full w-16 h-16 mx-auto mb-4 flex items-center justify-center group-hover:bg-primary/20 transition-all duration-300 neon-border">
                  <CheckCircle className="h-8 w-8 text-primary group-hover:scale-110 transition-transform duration-300" />
                </div>
                <h3 className="font-semibold text-lg mb-2 text-glow">{t('whyUs.stats.satisfaction')}</h3>
                <p className="text-muted-foreground text-sm">{t('whyUs.stats.satisfactionLabel')}</p>
              </div>
            </div>

            <Button variant="outline" size="lg" className="mt-8" asChild>
              <Link to="/sobre-nos">
                {t('whyUs.cta')}
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Interactive Solutions Showcase */}
      <InteractiveSolutionsShowcase />

      {/* Final CTA Section */}
      <section className="py-20 relative overflow-hidden">
        <div className="absolute inset-0 hero-gradient" />
        <div className="absolute inset-0 tech-grid opacity-20" />
        <div className="absolute inset-0 bg-gradient-to-r from-primary/10 via-transparent to-primary/10" />
        <div className="container mx-auto px-4 text-center relative z-10">
          <div className="max-w-3xl mx-auto space-y-8 fade-in-up">
            <h2 className="text-3xl md:text-4xl font-bold">
              {t('finalCta.title')}
            </h2>
            <p className="text-xl opacity-90 leading-relaxed">
              {t('finalCta.subtitle')}
            </p>
            <Button
              size="lg"
              className="bg-white text-gray-900 hover:bg-white/90 shadow-lg"
              asChild
            >
              <a href={whatsappUrl} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2">
                <MessageSquare className="h-5 w-5" />
                {t('finalCta.cta')}
              </a>
            </Button>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default HomePage;
