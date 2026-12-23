import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { sendMessage } from '@/lib/messages';
import Layout from '../components/Layout';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Textarea } from '../components/ui/textarea';
import { Card, CardContent } from '../components/ui/card';
import { useToast } from '../components/ui/use-toast';
import { 
  ArrowRight, 
  CheckCircle2, 
  MessageSquare, 
  Bot, 
  ShieldCheck, 
  FileText, 
  Award, 
  MousePointerClick, 
  GitMerge, 
  Building, 
  ShoppingBag, 
  Activity, 
  Terminal, 
  Loader2,
  Play,
  type LucideIcon,
} from 'lucide-react';

const B2BLanding = () => {
  const { t, i18n } = useTranslation();
  const { toast } = useToast();
  const [isVideoPlaying, setIsVideoPlaying] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    company: '',
    message: '',
    _honey: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const icons: { [key: string]: LucideIcon } = {
    MousePointerClick,
    Bot,
    GitMerge,
    FileText,
    Award,
    Activity,
    Building,
    ShoppingBag,
    Terminal
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (formData._honey) return; // Spam check

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(formData.email)) {
      toast({
        title: t('pages.contato.form.errorTitle') || 'E-mail inválido',
        description: t('pages.contato.form.errorDescGeneric') || 'Por favor, insira um e-mail válido.',
        variant: 'destructive',
      });
      return;
    }

    setIsSubmitting(true);

    try {
      await sendMessage(formData);
      toast({
        title: t('pages.contato.form.successTitle') || 'Mensagem enviada!',
        description: t('pages.contato.form.successDesc') || 'Agradecemos o contato. Em breve entraremos em contato via WhatsApp!',
      });
      setFormData({ name: '', email: '', company: '', message: '', _honey: '' });
    } catch (error) {
      toast({
        title: t('pages.contato.form.errorTitle') || 'Erro no envio',
        description: t('pages.contato.form.errorDescGeneric') || 'Ocorreu um erro ao enviar sua mensagem. Tente novamente mais tarde.',
        variant: 'destructive',
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const painsKeys = ['whatsapp', 'leads', 'schedules', 'billing', 'growth'];
  const solutionKeys = ['sites', 'whatsapp', 'crm', 'billing', 'po'];
  const nicheKeys = ['health', 'realestate', 'ecommerce', 'startups'];
  const differentialKeys = ['architecture', 'product', 'global', 'ia'];
  const stepKeys = ['diagnosis', 'architecture', 'delivery'];

  return (
    <Layout 
      title={t('pages.b2b.title') || 'Soluções B2B — MaitAi'} 
      description={t('pages.b2b.description') || 'Acelere seu negócio com automação e IA.'}
      keywords="automacao, ia, b2b, consultoria ti, crm, faturamento automatico, portugal, europa"
    >
      <div className="pt-8 pb-12 overflow-hidden">
        {/* Hero Section with Video */}
        <section className="relative py-8 md:py-16 px-4 md:px-8 xl:px-12 max-w-[1440px] mx-auto">
          <div className="absolute top-0 left-1/4 w-[500px] h-[500px] bg-primary/10 rounded-full blur-3xl -z-10 animate-pulse" />
          
          <div className="grid lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            {/* Left Column: Copy & Actions */}
            <div className="lg:col-span-6 text-left space-y-8">
              <h1 className="text-3xl md:text-4xl lg:text-4xl xl:text-5xl font-extrabold tracking-tight text-foreground leading-tight whitespace-pre-line">
                {t('pages.b2b.hero.title')}
              </h1>
              <p className="text-lg md:text-xl text-muted-foreground leading-relaxed max-w-2xl">
                {t('pages.b2b.hero.subtitle')}
              </p>
              
              <div className="pt-4 flex flex-col sm:flex-row gap-4 items-center">
                <Button size="lg" className="w-full sm:w-auto cta-glow" asChild>
                  <a href="#diagnostico">
                    {t('pages.b2b.hero.ctaPrimary')}
                    <ArrowRight className="ml-2 h-5 w-5" />
                  </a>
                </Button>
                <a href="#dores" className="text-muted-foreground hover:text-foreground font-medium transition-colors py-2">
                  {t('pages.b2b.hero.ctaSecondary')}
                </a>
              </div>
              
              <div className="pt-6 border-t border-border/50">
                <p className="text-xs font-semibold tracking-wider text-muted-foreground/80 uppercase">
                  {t('pages.b2b.hero.reinforcement')}
                </p>
              </div>
            </div>

            {/* Right Column: Interactive Video Player */}
            <div className="lg:col-span-6 w-full">
              {isVideoPlaying ? (
                <div className="relative rounded-2xl border border-border/80 bg-black shadow-2xl overflow-hidden aspect-video flex items-center justify-center">
                  <iframe 
                    className="w-full h-full"
                    src={`https://www.youtube.com/embed/${i18n.language.startsWith('pt') ? 'pxt1bbTSAvE' : 'G1XjxoxedpQ'}?autoplay=1&controls=${typeof window !== 'undefined' && window.innerWidth < 768 ? '1' : '0'}&modestbranding=1&rel=0&showinfo=0&disablekb=1&iv_load_policy=3&fs=1`} 
                    title="MaitAi Presentation"
                    frameBorder="0" 
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" 
                    allowFullScreen
                  />
                  {/* Escudo transparente para bloquear o mouse de passar por cima do vídeo (ativo apenas no desktop) */}
                  <div className="hidden md:block absolute inset-0 z-10 cursor-default"></div>
                </div>
              ) : (
                <div 
                  className="relative rounded-2xl border border-border/80 bg-muted/40 shadow-2xl overflow-hidden group cursor-pointer aspect-video flex items-center justify-center"
                  onClick={() => setIsVideoPlaying(true)}
                >
                <div className="absolute inset-0 bg-gradient-to-tr from-primary/20 to-transparent mix-blend-overlay" />
                
                {/* Visual pulse glow underneath the play button */}
                <span className="absolute h-20 w-20 rounded-full bg-primary/30 animate-ping -z-10" />

                <div className="absolute inset-0 flex flex-col items-center justify-center bg-black/40 group-hover:bg-black/50 transition-all duration-300">
                  {/* Premium animated CTA button container */}
                  <div className="flex flex-col items-center space-y-4">
                    <div className="p-5 rounded-full bg-primary text-primary-foreground shadow-lg shadow-primary/30 group-hover:scale-110 group-hover:bg-primary/95 transition-all duration-300 relative">
                      <span className="absolute -inset-1 rounded-full bg-primary/20 animate-pulse" />
                      <Play className="h-8 w-8 fill-current relative z-10" />
                    </div>
                    
                    <div className="text-center px-4 space-y-1">
                      <h3 className="text-base font-bold text-white tracking-wide uppercase drop-shadow-md">
                        {t('pages.b2b.video.title')}
                      </h3>
                      <p className="text-xs text-white/90 font-medium drop-shadow-sm max-w-xs">
                        {t('pages.b2b.video.subtitle')}
                      </p>
                    </div>

                    {/* Interactive Action Label */}
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/10 hover:bg-white/20 text-xs font-semibold text-white border border-white/20 backdrop-blur-md transition-all duration-200 mt-2">
                      Assistir Apresentação (2 min)
                    </span>
                  </div>
                </div>
                </div>
              )}
            </div>
          </div>
        </section>

        {/* Dores Section */}
        <section id="dores" className="py-20 px-4 md:px-8 max-w-[1440px] mx-auto bg-muted/30 rounded-3xl border border-border/50">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl font-bold tracking-tight text-foreground">
              {t('pages.b2b.pain.title')}
            </h2>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {painsKeys.map((key, i) => (
              <Card key={i} className="border-destructive/20 bg-destructive/5 hover:border-destructive/40 transition-colors duration-300">
                <CardContent className="pt-6">
                  <h3 className="text-lg font-bold text-foreground flex items-center gap-2">
                    <span className="text-destructive font-mono">0{i+1}.</span>
                    {t(`pages.b2b.pain.items.${key}.title`)}
                  </h3>
                  <p className="mt-3 text-muted-foreground text-sm leading-relaxed">
                    {t(`pages.b2b.pain.items.${key}.desc`)}
                  </p>
                </CardContent>
              </Card>
            ))}
            <div className="flex flex-col justify-center items-center md:col-span-2 lg:col-span-1 p-6 text-center lg:text-left bg-primary/5 rounded-xl border border-primary/20">
              <p className="text-lg font-semibold text-foreground italic">
                "{t('pages.b2b.pain.transition')}"
              </p>
            </div>
          </div>
        </section>

        {/* Soluções Section */}
        <section className="py-20 px-4 md:px-8 max-w-[1440px] mx-auto">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl font-bold tracking-tight text-foreground">
              {t('pages.b2b.solutions.title')}
            </h2>
          </div>
          <div className="grid md:grid-cols-2 gap-8">
            {solutionKeys.map((key, i) => {
              const itemIcon = t(`pages.b2b.solutions.items.${key}.icon`);
              const IconComp = icons[itemIcon] || CheckCircle2;
              const isFractionalPO = key === 'po';
              return (
                <Card 
                  key={i} 
                  className={`transition-all duration-300 hover:shadow-lg ${
                    isFractionalPO 
                      ? 'md:col-span-2 border-primary bg-primary/5 shadow-md shadow-primary/5' 
                      : 'border-border/60'
                  }`}
                >
                  <CardContent className="pt-6 flex flex-col md:flex-row gap-6 items-start">
                    <div className={`p-3 rounded-lg ${isFractionalPO ? 'bg-primary/20 text-primary' : 'bg-muted text-foreground'}`}>
                      <IconComp className="h-6 w-6" />
                    </div>
                    <div className="flex-1 space-y-2">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <h3 className="text-xl font-bold text-foreground">
                          {t(`pages.b2b.solutions.items.${key}.name`)}
                        </h3>
                        <span className="text-xs font-semibold px-2.5 py-0.5 rounded-full bg-primary/10 text-primary">
                          {t(`pages.b2b.solutions.items.${key}.tag`)}
                        </span>
                      </div>
                      <p className="text-xs font-medium text-muted-foreground uppercase tracking-wider">
                        {t(`pages.b2b.solutions.items.${key}.benefit`)}
                      </p>
                      <p className="text-sm text-muted-foreground leading-relaxed">
                        {t(`pages.b2b.solutions.items.${key}.desc`)}
                      </p>
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </section>

        {/* Nichos Section */}
        <section className="py-20 px-4 md:px-8 max-w-[1440px] mx-auto bg-muted/20 rounded-3xl border border-border/40">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl font-bold tracking-tight text-foreground">
              {t('pages.b2b.niches.title')}
            </h2>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {nicheKeys.map((key, i) => {
              const itemIcon = t(`pages.b2b.niches.items.${key}.icon`);
              const IconComp = icons[itemIcon] || Building;
              return (
                <Card key={i} className="bg-background border-border/50 hover:border-primary/40 transition-colors">
                  <CardContent className="pt-6 text-center sm:text-left">
                    <div className="mx-auto sm:mx-0 p-3 w-fit rounded-lg bg-primary/10 text-primary mb-4">
                      <IconComp className="h-5 w-5" />
                    </div>
                    <h3 className="text-lg font-bold text-foreground">
                      {t(`pages.b2b.niches.items.${key}.name`)}
                    </h3>
                    <p className="mt-3 text-xs text-muted-foreground leading-relaxed">
                      <span className="font-semibold text-foreground block mb-1">Problema:</span>
                      {t(`pages.b2b.niches.items.${key}.pain`)}
                    </p>
                    <p className="mt-3 text-xs text-muted-foreground leading-relaxed">
                      <span className="font-semibold text-primary block mb-1">Solução MaitAi:</span>
                      {t(`pages.b2b.niches.items.${key}.solution`)}
                    </p>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </section>

        {/* Diferencial Section */}
        <section className="py-20 px-4 md:px-8 max-w-[1440px] mx-auto">
          <div className="bg-primary/5 rounded-3xl p-8 md:p-12 border border-primary/20">
            <div className="text-center max-w-3xl mx-auto mb-16">
              <h2 className="text-3xl font-bold tracking-tight text-foreground">
                {t('pages.b2b.differential.title')}
              </h2>
            </div>
            <div className="grid md:grid-cols-2 gap-8">
              {differentialKeys.map((key, i) => (
                <div key={i} className="flex gap-4">
                  <div className="flex-shrink-0 mt-1">
                    <ShieldCheck className="h-6 w-6 text-primary" />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-foreground">
                      {t(`pages.b2b.differential.items.${key}.title`)}
                    </h3>
                    <p className="mt-2 text-sm text-muted-foreground leading-relaxed">
                      {t(`pages.b2b.differential.items.${key}.desc`)}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Como Funciona Section */}
        <section className="py-20 px-4 md:px-8 max-w-[1440px] mx-auto">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl font-bold tracking-tight text-foreground">
              {t('pages.b2b.howItWorks.title')}
            </h2>
          </div>
          <div className="grid md:grid-cols-3 gap-8 relative">
            <div className="hidden md:block absolute top-1/2 left-0 right-0 h-[2px] bg-border -z-10 -translate-y-12" />
            {stepKeys.map((key, i) => (
              <div key={i} className="flex flex-col items-center text-center bg-background p-6 rounded-2xl border border-border/40 md:border-none shadow-sm md:shadow-none">
                <div className="h-16 w-16 rounded-full bg-primary text-primary-foreground font-extrabold text-xl flex items-center justify-center shadow-lg shadow-primary/20 mb-6">
                  0{i+1}
                </div>
                <h3 className="text-lg font-bold text-foreground">
                  {t(`pages.b2b.howItWorks.items.${key}.title`)}
                </h3>
                <p className="mt-3 text-sm text-muted-foreground leading-relaxed max-w-xs">
                  {t(`pages.b2b.howItWorks.items.${key}.desc`)}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* CTA / Form Section */}
        <section id="diagnostico" className="py-20 px-4 md:px-8 max-w-3xl mx-auto">
          <div className="bg-card border border-border rounded-3xl p-8 md:p-12 shadow-xl shadow-foreground/5">
            <div className="text-center mb-8">
              <h2 className="text-3xl font-bold tracking-tight text-foreground">
                {t('pages.b2b.cta.title')}
              </h2>
              <p className="mt-3 text-muted-foreground">
                {t('pages.b2b.cta.subtitle')}
              </p>
            </div>
            
            <form onSubmit={handleSubmit} className="space-y-6">
              <input 
                type="text" 
                name="_honey" 
                value={formData._honey} 
                onChange={handleInputChange} 
                className="hidden" 
              />
              
              <div className="space-y-2">
                <label htmlFor="b2b-name" className="text-sm font-semibold text-foreground">{t('pages.b2b.cta.form.nameLabel')}</label>
                <Input
                  id="b2b-name"
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleInputChange}
                  required
                  placeholder={t('pages.b2b.cta.form.namePlaceholder')}
                />
              </div>

              <div className="grid md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label htmlFor="b2b-email" className="text-sm font-semibold text-foreground">{t('pages.b2b.cta.form.emailLabel')}</label>
                  <Input
                    id="b2b-email"
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    required
                    placeholder={t('pages.b2b.cta.form.emailPlaceholder')}
                  />
                </div>
                <div className="space-y-2">
                  <label htmlFor="b2b-company" className="text-sm font-semibold text-foreground">{t('pages.b2b.cta.form.companyLabel')}</label>
                  <Input
                    id="b2b-company"
                    type="text"
                    name="company"
                    value={formData.company}
                    onChange={handleInputChange}
                    required
                    placeholder={t('pages.b2b.cta.form.companyPlaceholder')}
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label htmlFor="b2b-message" className="text-sm font-semibold text-foreground">{t('pages.b2b.cta.form.messageLabel')}</label>
                <Textarea
                  id="b2b-message"
                  name="message"
                  value={formData.message}
                  onChange={handleInputChange}
                  required
                  rows={4}
                  placeholder={t('pages.b2b.cta.form.messagePlaceholder')}
                />
              </div>

              <Button type="submit" size="lg" className="w-full" disabled={isSubmitting}>
                {isSubmitting ? (
                  <>
                    <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                    Enviando...
                  </>
                ) : (
                  t('pages.b2b.cta.btn')
                )}
              </Button>
            </form>

            <div className="mt-8 pt-6 border-t border-border/60 text-center space-y-3">
              <p className="text-xs text-muted-foreground leading-relaxed">
                {t('pages.b2b.cta.notice')}
              </p>
              <p className="text-xs font-semibold text-primary italic">
                "{t('pages.b2b.cta.footnote')}"
              </p>
            </div>
          </div>
        </section>
      </div>
    </Layout>
  );
};

export default B2BLanding;