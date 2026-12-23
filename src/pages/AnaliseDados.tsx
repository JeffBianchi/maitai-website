import React from 'react';
import Layout from '@/components/Layout';
import DataVisual from '@/components/visuals/DataVisual';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import BeforeAfterSlider from '@/components/BeforeAfterSlider';
import {
  MessageCircle,
  Database,
  TrendingUp,
  Lightbulb,
  CheckCircle,
  ArrowRight,
  BarChart3,
  BrainCircuit,
  FileText,
  Settings
} from 'lucide-react';
import { getWhatsappUrl } from '@/config/contacts';
import { useTranslation } from 'react-i18next';

const AnaliseDados = () => {
  const { t } = useTranslation();
  const whatsappUrl = getWhatsappUrl(t('whatsapp.messages.dados'));

  const beforeAfterData = {
    title: t('pages.analiseDados.beforeAfter.title'),
    before: {
      metric: t('pages.analiseDados.beforeAfter.beforeMetric'),
      value: t('pages.analiseDados.beforeAfter.beforeValue'),
      description: t('pages.analiseDados.beforeAfter.beforeDesc'),
      color: "destructive"
    },
    after: {
      metric: t('pages.analiseDados.beforeAfter.afterMetric'),
      value: t('pages.analiseDados.beforeAfter.afterValue'),
      description: t('pages.analiseDados.beforeAfter.afterDesc'),
      color: "primary"
    },
    improvement: t('pages.analiseDados.beforeAfter.improvement')
  };

  const challenges = [
    {
      icon: Database,
      title: t('pages.analiseDados.challenges.0.title'),
      description: t('pages.analiseDados.challenges.0.description')
    },
    {
      icon: Lightbulb,
      title: t('pages.analiseDados.challenges.1.title'),
      description: t('pages.analiseDados.challenges.1.description')
    },
    {
      icon: TrendingUp,
      title: t('pages.analiseDados.challenges.2.title'),
      description: t('pages.analiseDados.challenges.2.description')
    }
  ];

  const benefits = t('pages.analiseDados.benefits', { returnObjects: true }) as string[];

  const features = [
    {
      icon: BarChart3,
      title: t('pages.analiseDados.features.0.title'),
      description: t('pages.analiseDados.features.0.description')
    },
    {
      icon: BrainCircuit,
      title: t('pages.analiseDados.features.1.title'),
      description: t('pages.analiseDados.features.1.description')
    },
    {
      icon: FileText,
      title: t('pages.analiseDados.features.2.title'),
      description: t('pages.analiseDados.features.2.description')
    },
    {
      icon: Settings,
      title: t('pages.analiseDados.features.3.title'),
      description: t('pages.analiseDados.features.3.description')
    }
  ];

  const faqs = t('pages.analiseDados.faq.items', { returnObjects: true }) as Array<{ q: string; a: string }>;

  return (
    <Layout
      title={t('pages.analiseDados.title')}
      description={t('pages.analiseDados.description')}
      keywords={t('pages.analiseDados.keywords')}
    >
      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-br from-background to-muted/20">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center space-y-8 fade-in-up">
            <div className="space-y-4">
              <h1 className="text-4xl md:text-5xl font-bold leading-tight">
                <span className="text-foreground">{t('pages.analiseDados.heroTitle1')}</span>
                <br />
                <span className="text-primary">{t('pages.analiseDados.heroTitle2')}</span>
              </h1>
              <p className="text-xl text-muted-foreground leading-relaxed">
                {t('pages.analiseDados.heroSubtitle')}
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" className="cta-glow" asChild>
                <a href={whatsappUrl} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2">
                  <MessageCircle className="h-4 w-4" />
                  {t('pages.analiseDados.ctaPrimary')}
                </a>
              </Button>
              <Button variant="outline" size="lg" asChild>
                <a href="#beneficios" className="flex items-center gap-2">
                  {t('pages.analiseDados.ctaSecondary')}
                  <ArrowRight className="h-4 w-4" />
                </a>
              </Button>
            </div>

            <div className="mt-16 pt-8 w-full">
              <DataVisual />
            </div>

          </div>
        </div>
      </section>

      {/* Challenges Section */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="text-center space-y-4 mb-16 fade-in-up">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground">
              {t('pages.analiseDados.challengesTitle')}
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
              {t('pages.analiseDados.challengesSubtitle')}
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {challenges.map((challenge, index) => (
              <Card key={index} className="border-destructive/20 bg-destructive/5 fade-in glow-on-hover-destructive" style={{ animationDelay: `${index * 0.1}s` }}>
                <CardContent className="p-6 text-center">
                  <div className="bg-destructive/10 p-4 rounded-full w-16 h-16 mx-auto mb-4 flex items-center justify-center">
                    <challenge.icon className="h-8 w-8 text-destructive" />
                  </div>
                  <h3 className="font-semibold text-lg mb-3 text-foreground">
                    {challenge.title}
                  </h3>
                  <p className="text-muted-foreground text-sm leading-relaxed">
                    {challenge.description}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Solution Section */}
      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="text-center space-y-4 mb-16 fade-in-up">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground">
              {t('pages.analiseDados.solutionTitle')}
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
              {t('pages.analiseDados.solutionSubtitle')}
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {features.map((feature, index) => (
              <Card key={index} className="border-border/50 glow-on-hover fade-in" style={{ animationDelay: `${index * 0.1}s` }}>
                <CardContent className="p-6">
                  <div className="flex items-start gap-4">
                    <div className="bg-primary/10 p-3 rounded-lg flex-shrink-0">
                      <feature.icon className="h-6 w-6 text-primary" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-lg mb-2 text-foreground">
                        {feature.title}
                      </h3>
                      <p className="text-muted-foreground text-sm leading-relaxed">
                        {feature.description}
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section id="beneficios" className="py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="text-center space-y-4 mb-16 fade-in-up">
              <h2 className="text-3xl md:text-4xl font-bold text-foreground">
                {t('pages.analiseDados.benefitsTitle')}
              </h2>
              <p className="text-xl text-muted-foreground leading-relaxed">
                {t('pages.analiseDados.benefitsSubtitle')}
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              {benefits.map((benefit, index) => (
                <div key={index} className="flex items-center space-x-3 fade-in" style={{ animationDelay: `${index * 0.1}s` }}>
                  <div className="bg-primary/10 p-2 rounded-lg flex-shrink-0">
                    <CheckCircle className="h-5 w-5 text-primary" />
                  </div>
                  <span className="text-muted-foreground font-medium">{benefit}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Resultados Reais - Antes e Depois */}
      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="text-center space-y-4 mb-16 fade-in-up">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground">
              {t('pages.analiseDados.beforeAfter.sectionTitle')}
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
              {t('pages.analiseDados.beforeAfter.sectionSubtitle')}
            </p>
          </div>

          <div className="max-w-4xl mx-auto fade-in">
            <BeforeAfterSlider data={beforeAfterData} />
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="text-center space-y-4 mb-16 fade-in-up">
              <h2 className="text-3xl md:text-4xl font-bold text-foreground">
                {t('pages.analiseDados.faq.title')}
              </h2>
            </div>
            <div className="space-y-6">
              {faqs.map((faq, index) => (
                <Card key={index} className="border-border/50 fade-in" style={{ animationDelay: `${index * 0.1}s` }}>
                  <CardContent className="p-6">
                    <h3 className="font-semibold text-lg text-foreground mb-3">{faq.q}</h3>
                    <p className="text-muted-foreground leading-relaxed">{faq.a}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-primary to-primary/80 text-primary-foreground">
        <div className="container mx-auto px-4 text-center">
          <div className="max-w-3xl mx-auto space-y-8 fade-in-up">
            <h2 className="text-3xl md:text-4xl font-bold">
              {t('pages.analiseDados.finalCta.title')}
            </h2>
            <p className="text-xl opacity-90 leading-relaxed">
              {t('pages.analiseDados.finalCta.subtitle')}
            </p>
            <Button
              size="lg"
              variant="secondary"
              asChild
            >
              <a href={whatsappUrl} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2">
                <MessageCircle className="h-5 w-5" />
                {t('pages.analiseDados.heroTitle1').includes('Data') ? t('header.cta') : 'Falar com Especialista'}
              </a>
            </Button>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default AnaliseDados;
