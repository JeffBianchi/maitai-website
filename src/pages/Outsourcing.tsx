import React from 'react';
import Layout from '@/components/Layout';
import OutsourcingVisual from '@/components/visuals/OutsourcingVisual';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import BeforeAfterSlider from '@/components/BeforeAfterSlider';
import {
  MessageCircle,
  Users,
  Shield,
  TrendingDown,
  Clock,
  Award,
  CheckCircle,
  ArrowRight
} from 'lucide-react';
import { getWhatsappUrl } from '@/config/contacts';
import { useTranslation } from 'react-i18next';

const Outsourcing = () => {
  const { t } = useTranslation();
  const whatsappUrl = getWhatsappUrl(t('whatsapp.messages.outsourcing'));

  const beforeAfterData = {
    title: t('pages.outsourcing.beforeAfter.title'),
    before: {
      metric: t('pages.outsourcing.beforeAfter.beforeMetric'),
      value: t('pages.outsourcing.beforeAfter.beforeValue'),
      description: t('pages.outsourcing.beforeAfter.beforeDesc'),
      color: "destructive"
    },
    after: {
      metric: t('pages.outsourcing.beforeAfter.afterMetric'),
      value: t('pages.outsourcing.beforeAfter.afterValue'),
      description: t('pages.outsourcing.beforeAfter.afterDesc'),
      color: "primary"
    },
    improvement: t('pages.outsourcing.beforeAfter.improvement')
  };

  const challenges = [
    {
      icon: TrendingDown,
      title: t('pages.outsourcing.challenges.0.title'),
      description: t('pages.outsourcing.challenges.0.description')
    },
    {
      icon: Users,
      title: t('pages.outsourcing.challenges.1.title'),
      description: t('pages.outsourcing.challenges.1.description')
    },
    {
      icon: Clock,
      title: t('pages.outsourcing.challenges.2.title'),
      description: t('pages.outsourcing.challenges.2.description')
    }
  ];

  const benefits = t('pages.outsourcing.benefits', { returnObjects: true }) as string[];

  const services = [
    {
      icon: Shield,
      title: t('pages.outsourcing.features.0.title'),
      description: t('pages.outsourcing.features.0.description')
    },
    {
      icon: Users,
      title: t('pages.outsourcing.features.1.title'),
      description: t('pages.outsourcing.features.1.description')
    },
    {
      icon: Award,
      title: t('pages.outsourcing.features.2.title'),
      description: t('pages.outsourcing.features.2.description')
    },
    {
      icon: Clock,
      title: t('pages.outsourcing.features.3.title'),
      description: t('pages.outsourcing.features.3.description')
    }
  ];

  const faqs = t('pages.outsourcing.faq.items', { returnObjects: true }) as Array<{ q: string; a: string }>;

  return (
    <Layout
      title={t('pages.outsourcing.title')}
      description={t('pages.outsourcing.description')}
      keywords={t('pages.outsourcing.keywords')}
    >
      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-br from-background to-muted/20">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center space-y-8 fade-in-up">
            <div className="space-y-4">
              <h1 className="text-4xl md:text-5xl font-bold leading-tight">
                <span className="text-foreground">{t('pages.outsourcing.heroTitle1')}</span>
                <br />
                <span className="text-gradient">{t('pages.outsourcing.heroTitle2')}</span>
              </h1>
              <p className="text-xl text-muted-foreground leading-relaxed">
                {t('pages.outsourcing.heroSubtitle')}
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" className="cta-glow" asChild>
                <a href={whatsappUrl} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2">
                  <MessageCircle className="h-4 w-4" />
                  {t('pages.outsourcing.ctaPrimary')}
                </a>
              </Button>
              <Button variant="outline" size="lg" asChild>
                <a href="#beneficios" className="flex items-center gap-2">
                  {t('pages.outsourcing.ctaSecondary')}
                  <ArrowRight className="h-4 w-4" />
                </a>
              </Button>
            </div>

            <div className="mt-16 pt-8 w-full max-w-2xl mx-auto">
              <OutsourcingVisual />
            </div>

          </div>
        </div>
      </section>

      {/* Challenges Section */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="text-center space-y-4 mb-16 fade-in-up">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground">
              {t('pages.outsourcing.challengesTitle')}
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
              {t('pages.outsourcing.challengesSubtitle')}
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
              {t('pages.outsourcing.solutionTitle')}
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
              {t('pages.outsourcing.solutionSubtitle')}
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {services.map((service, index) => (
              <Card key={index} className="border-border/50 glow-on-hover fade-in" style={{ animationDelay: `${index * 0.1}s` }}>
                <CardContent className="p-6">
                  <div className="flex items-start gap-4">
                    <div className="bg-primary/10 p-3 rounded-lg flex-shrink-0">
                      <service.icon className="h-6 w-6 text-primary" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-lg mb-2 text-foreground">
                        {service.title}
                      </h3>
                      <p className="text-muted-foreground text-sm leading-relaxed">
                        {service.description}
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
                {t('pages.outsourcing.benefitsTitle')}
              </h2>
              <p className="text-xl text-muted-foreground leading-relaxed">
                {t('pages.outsourcing.benefitsSubtitle')}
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

            {/* Cost Comparison */}
            <Card className="border-primary/20 bg-primary/5 mt-12 fade-in-up">
              <CardContent className="p-8">
                <h3 className="font-semibold text-2xl text-foreground mb-6 text-center">
                  {t('pages.outsourcing.costComparison.title')}
                </h3>
                <div className="grid md:grid-cols-2 gap-8">
                  <div className="space-y-4">
                    <h4 className="font-semibold text-lg text-destructive">{t('pages.outsourcing.costComparison.internalTitle')}</h4>
                    <ul className="space-y-2 text-sm text-muted-foreground">
                      {(t('pages.outsourcing.costComparison.internalItems', { returnObjects: true }) as string[]).map((item, index, items) => (
                        <li key={item} className={index === items.length - 1 ? 'font-bold text-destructive' : undefined}>{item}</li>
                      ))}
                    </ul>
                  </div>
                  <div className="space-y-4">
                    <h4 className="font-semibold text-lg text-primary">{t('pages.outsourcing.costComparison.outsourcingTitle')}</h4>
                    <ul className="space-y-2 text-sm text-muted-foreground">
                      {(t('pages.outsourcing.costComparison.outsourcingItems', { returnObjects: true }) as string[]).map((item, index, items) => (
                        <li key={item} className={index === items.length - 1 ? 'font-bold text-primary' : undefined}>{item}</li>
                      ))}
                    </ul>
                  </div>
                </div>
                <div className="text-center mt-6">
                  <p className="text-lg font-semibold text-primary">
                    {t('pages.outsourcing.costComparison.economy')}
                  </p>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Prova Social Visual - Antes e Depois */}
      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="text-center space-y-4 mb-16 fade-in-up">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground">
              {t('pages.outsourcing.beforeAfter.sectionTitle')}
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
              {t('pages.outsourcing.beforeAfter.sectionSubtitle')}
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
                {t('pages.outsourcing.faq.title')}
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
              {t('pages.outsourcing.finalCta.title')}
            </h2>
            <p className="text-xl opacity-90 leading-relaxed">
              {t('pages.outsourcing.finalCta.subtitle')}
            </p>
            <Button
              size="lg"
              variant="secondary"
              asChild
            >
              <a href={whatsappUrl} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2">
                <MessageCircle className="h-5 w-5" />
                {t('pages.outsourcing.ctaPrimary')}
              </a>
            </Button>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default Outsourcing;
