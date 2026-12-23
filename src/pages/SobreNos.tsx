import React from 'react';
import Layout from '@/components/Layout';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import {
  Users,
  Target,
  Award,
  Lightbulb,
  MessageSquare,
  TrendingUp,
  Shield,
  CheckCircle
} from 'lucide-react';
import { getWhatsappUrl } from '@/config/contacts';
import { useTranslation } from 'react-i18next';

const SobreNos = () => {
  const { t } = useTranslation();
  const whatsappUrl = getWhatsappUrl(t('whatsapp.messages.sobre'));

  const values = [
    {
      icon: Lightbulb,
      title: t('pages.sobre.values.0.title'),
      description: t('pages.sobre.values.0.description')
    },
    {
      icon: Shield,
      title: t('pages.sobre.values.1.title'),
      description: t('pages.sobre.values.1.description')
    },
    {
      icon: Users,
      title: t('pages.sobre.values.2.title'),
      description: t('pages.sobre.values.2.description')
    },
    {
      icon: Target,
      title: t('pages.sobre.values.3.title'),
      description: t('pages.sobre.values.3.description')
    }
  ];

  const expertise = t('pages.sobre.expertiseList', { returnObjects: true }) as string[];

  const commitList = t('pages.sobre.commitList', { returnObjects: true }) as string[];

  return (
    <Layout
      title={t('pages.sobre.title')}
      description={t('pages.sobre.description')}
      keywords={t('pages.sobre.keywords')}
    >
      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-br from-background to-muted/20">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center space-y-8 fade-in-up">
            <h1 className="text-4xl md:text-5xl font-bold text-foreground">
              {t('pages.sobre.heroTitle1')} <span className="text-gradient">{t('pages.sobre.heroTitle2')}</span>
            </h1>
            <p className="text-xl text-muted-foreground leading-relaxed">
              {t('pages.sobre.heroSubtitle')}
            </p>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-8 fade-in-up">
              <div className="space-y-4">
                <h2 className="text-3xl md:text-4xl font-bold text-foreground">
                  {t('pages.sobre.missionTitle')}
                </h2>
                <p className="text-lg text-muted-foreground leading-relaxed">
                  {t('pages.sobre.missionText')}
                </p>
              </div>

              <div className="space-y-4">
                <h3 className="text-2xl font-semibold text-foreground">
                  {t('pages.sobre.commitmentTitle')}
                </h3>
                <ul className="space-y-3">
                  {commitList.map((item, index) => (
                    <li key={index} className="flex items-start space-x-3">
                      <CheckCircle className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                      <span className="text-muted-foreground">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-6">
              <Card className="border-border/50 glow-on-hover">
                <CardContent className="p-6 text-center">
                  <TrendingUp className="h-12 w-12 text-primary mx-auto mb-4" />
                  <h4 className="font-semibold text-2xl mb-2">200+</h4>
                  <p className="text-muted-foreground text-sm">{t('pages.sobre.stats.projects')}</p>
                </CardContent>
              </Card>

              <Card className="border-border/50 glow-on-hover">
                <CardContent className="p-6 text-center">
                  <Users className="h-12 w-12 text-primary mx-auto mb-4" />
                  <h4 className="font-semibold text-2xl mb-2">50+</h4>
                  <p className="text-muted-foreground text-sm">{t('pages.sobre.stats.companies')}</p>
                </CardContent>
              </Card>

              <Card className="border-border/50 glow-on-hover">
                <CardContent className="p-6 text-center">
                  <Award className="h-12 w-12 text-primary mx-auto mb-4" />
                  <h4 className="font-semibold text-2xl mb-2">98%</h4>
                  <p className="text-muted-foreground text-sm">{t('pages.sobre.stats.satisfaction')}</p>
                </CardContent>
              </Card>

              <Card className="border-border/50 glow-on-hover">
                <CardContent className="p-6 text-center">
                  <Target className="h-12 w-12 text-primary mx-auto mb-4" />
                  <h4 className="font-semibold text-2xl mb-2">10+</h4>
                  <p className="text-muted-foreground text-sm">{t('pages.sobre.stats.experience')}</p>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="text-center space-y-4 mb-16 fade-in-up">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground">
              {t('pages.sobre.valuesTitle')}
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
              {t('pages.sobre.valuesSubtitle')}
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => (
              <Card key={index} className="border-border/50 glow-on-hover fade-in" style={{ animationDelay: `${index * 0.1}s` }}>
                <CardContent className="p-6 text-center">
                  <div className="bg-primary/10 p-4 rounded-full w-16 h-16 mx-auto mb-4 flex items-center justify-center">
                    <value.icon className="h-8 w-8 text-primary" />
                  </div>
                  <h3 className="font-semibold text-lg mb-2 text-foreground">
                    {value.title}
                  </h3>
                  <p className="text-muted-foreground text-sm leading-relaxed">
                    {value.description}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Expertise */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="text-center space-y-4 mb-16 fade-in-up">
              <h2 className="text-3xl md:text-4xl font-bold text-foreground">
                {t('pages.sobre.expertiseTitle')}
              </h2>
              <p className="text-xl text-muted-foreground leading-relaxed">
                {t('pages.sobre.expertiseSubtitle')}
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              {expertise.map((item, index) => (
                <div key={index} className="flex items-center space-x-3 fade-in" style={{ animationDelay: `${index * 0.1}s` }}>
                  <div className="bg-primary/10 p-2 rounded-lg flex-shrink-0">
                    <CheckCircle className="h-5 w-5 text-primary" />
                  </div>
                  <span className="text-muted-foreground">{item}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 primary-gradient text-primary-foreground">
        <div className="container mx-auto px-4 text-center">
          <div className="max-w-3xl mx-auto space-y-8 fade-in-up">
            <h2 className="text-3xl md:text-4xl font-bold">
              {t('pages.sobre.finalCta.title')}
            </h2>
            <p className="text-xl opacity-90 leading-relaxed">
              {t('pages.sobre.finalCta.subtitle')}
            </p>
            <Button
              size="lg"
              variant="secondary"
              className="bg-white text-gray-900 hover:bg-white/90 cta-glow"
              asChild
            >
              <a href={whatsappUrl} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2">
                <MessageSquare className="h-5 w-5" />
                {t('pages.sobre.finalCta.button')}
              </a>
            </Button>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default SobreNos;
