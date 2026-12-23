import React from 'react';
import { useTranslation } from 'react-i18next';
import Layout from '@/components/Layout';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { getWhatsappUrl } from '@/config/contacts';
import {
  ArrowRight,
  BarChart3,
  CheckCircle2,
  GitMerge,
  MessageCircle,
  MousePointerClick,
  Search,
  Sparkles,
  Target,
} from 'lucide-react';

const proofKeys = ['strategy', 'copy', 'tracking'] as const;
const featureKeys = ['landing', 'copy', 'integrations', 'analytics'] as const;
const stepKeys = ['diagnosis', 'prototype', 'launch'] as const;

const featureIcons = {
  landing: MousePointerClick,
  copy: Sparkles,
  integrations: GitMerge,
  analytics: BarChart3,
} as const;

const SitesQueConvertem = () => {
  const { t } = useTranslation();
  const whatsappUrl = getWhatsappUrl(t('whatsapp.messages.sitesQueConvertem'));

  return (
    <Layout
      title={t('pages.sitesQueConvertem.title')}
      description={t('pages.sitesQueConvertem.description')}
      keywords={t('pages.sitesQueConvertem.keywords')}
    >
      <section className="relative overflow-hidden py-20 md:py-28">
        <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_top_left,hsl(var(--primary)/0.16),transparent_34%),radial-gradient(circle_at_bottom_right,hsl(var(--primary)/0.10),transparent_32%)]" />
        <div className="container mx-auto px-4">
          <div className="grid gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:items-center">
            <div className="space-y-8">
              <div className="inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/10 px-4 py-2 text-sm font-semibold text-primary">
                <Target className="h-4 w-4" />
                {t('pages.sitesQueConvertem.hero.badge')}
              </div>
              <div className="space-y-5">
                <h1 className="max-w-4xl text-4xl font-extrabold leading-tight tracking-tight text-foreground md:text-6xl">
                  {t('pages.sitesQueConvertem.hero.title')}
                </h1>
                <p className="max-w-2xl text-lg leading-relaxed text-muted-foreground md:text-xl">
                  {t('pages.sitesQueConvertem.hero.subtitle')}
                </p>
              </div>
              <div className="flex flex-col gap-4 sm:flex-row">
                <Button size="lg" className="cta-glow" asChild>
                  <a href={whatsappUrl} target="_blank" rel="noopener noreferrer">
                    <MessageCircle className="mr-2 h-5 w-5" />
                    {t('pages.sitesQueConvertem.hero.ctaPrimary')}
                  </a>
                </Button>
                <Button size="lg" variant="outline" asChild>
                  <a href="#entregas">
                    {t('pages.sitesQueConvertem.hero.ctaSecondary')}
                    <ArrowRight className="ml-2 h-5 w-5" />
                  </a>
                </Button>
              </div>
            </div>

            <Card className="border-primary/20 bg-card/80 shadow-2xl shadow-primary/10 backdrop-blur">
              <CardContent className="space-y-6 p-6 md:p-8">
                <div className="rounded-2xl border border-border/60 bg-background p-5">
                  <div className="mb-4 flex items-center gap-3">
                    <Search className="h-5 w-5 text-primary" />
                    <span className="font-semibold text-foreground">
                      {t('pages.sitesQueConvertem.preview.searchIntent')}
                    </span>
                  </div>
                  <div className="space-y-3 text-sm text-muted-foreground">
                    {proofKeys.map((key) => (
                      <div key={key} className="flex items-start gap-3">
                        <CheckCircle2 className="mt-0.5 h-4 w-4 flex-shrink-0 text-primary" />
                        <span>{t(`pages.sitesQueConvertem.preview.items.${key}`)}</span>
                      </div>
                    ))}
                  </div>
                </div>
                <div className="grid grid-cols-3 gap-3 text-center">
                  <div className="rounded-xl bg-primary/10 p-4">
                    <div className="text-2xl font-extrabold text-primary">3x</div>
                    <div className="text-xs text-muted-foreground">{t('pages.sitesQueConvertem.preview.metrics.leads')}</div>
                  </div>
                  <div className="rounded-xl bg-primary/10 p-4">
                    <div className="text-2xl font-extrabold text-primary">24/7</div>
                    <div className="text-xs text-muted-foreground">{t('pages.sitesQueConvertem.preview.metrics.capture')}</div>
                  </div>
                  <div className="rounded-xl bg-primary/10 p-4">
                    <div className="text-2xl font-extrabold text-primary">CRM</div>
                    <div className="text-xs text-muted-foreground">{t('pages.sitesQueConvertem.preview.metrics.integration')}</div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      <section id="entregas" className="py-20 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="mx-auto mb-14 max-w-3xl text-center">
            <h2 className="text-3xl font-bold tracking-tight text-foreground md:text-4xl">
              {t('pages.sitesQueConvertem.features.title')}
            </h2>
            <p className="mt-4 text-lg text-muted-foreground">
              {t('pages.sitesQueConvertem.features.subtitle')}
            </p>
          </div>
          <div className="grid gap-6 md:grid-cols-2">
            {featureKeys.map((key) => {
              const Icon = featureIcons[key];
              return (
                <Card key={key} className="border-border/60 bg-background/80 transition-colors hover:border-primary/40">
                  <CardContent className="flex gap-5 p-6">
                    <div className="h-12 w-12 flex-shrink-0 rounded-xl bg-primary/10 text-primary flex items-center justify-center">
                      <Icon className="h-6 w-6" />
                    </div>
                    <div>
                      <h3 className="text-xl font-bold text-foreground">
                        {t(`pages.sitesQueConvertem.features.items.${key}.title`)}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                        {t(`pages.sitesQueConvertem.features.items.${key}.description`)}
                      </p>
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="mx-auto max-w-5xl rounded-3xl border border-primary/20 bg-primary/5 p-8 md:p-12">
            <h2 className="text-center text-3xl font-bold text-foreground md:text-4xl">
              {t('pages.sitesQueConvertem.process.title')}
            </h2>
            <div className="mt-12 grid gap-6 md:grid-cols-3">
              {stepKeys.map((key, index) => (
                <div key={key} className="rounded-2xl border border-border/60 bg-background p-6 text-center">
                  <div className="mx-auto mb-5 flex h-12 w-12 items-center justify-center rounded-full bg-primary text-lg font-extrabold text-primary-foreground">
                    {index + 1}
                  </div>
                  <h3 className="font-bold text-foreground">
                    {t(`pages.sitesQueConvertem.process.items.${key}.title`)}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                    {t(`pages.sitesQueConvertem.process.items.${key}.description`)}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 bg-foreground text-background">
        <div className="container mx-auto px-4 text-center">
          <div className="mx-auto max-w-3xl space-y-6">
            <h2 className="text-3xl font-bold md:text-4xl">
              {t('pages.sitesQueConvertem.finalCta.title')}
            </h2>
            <p className="text-lg text-background/75">
              {t('pages.sitesQueConvertem.finalCta.subtitle')}
            </p>
            <Button size="lg" variant="secondary" asChild>
              <a href={whatsappUrl} target="_blank" rel="noopener noreferrer">
                <MessageCircle className="mr-2 h-5 w-5" />
                {t('pages.sitesQueConvertem.finalCta.button')}
              </a>
            </Button>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default SitesQueConvertem;
