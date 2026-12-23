import React, { useState } from 'react';
import Layout from '@/components/Layout';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { useToast } from '@/hooks/use-toast';
import {
  MessageSquare,
  Mail,
  MapPin,
  Clock,
  Send
} from 'lucide-react';
import { contactConfig, getWhatsappUrl, getActiveContact } from '@/config/contacts';
import { useTranslation } from 'react-i18next';
import { sendMessage } from '@/lib/messages';

const Contato = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    company: '',
    message: '',
    _honey: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { toast } = useToast();
  const { t } = useTranslation();

  const isValidEmail = (email: string) => {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!isValidEmail(formData.email)) {
      toast({
        title: t('pages.contato.form.invalidEmailTitle'),
        description: t('pages.contato.form.invalidEmailDesc'),
        variant: "destructive",
      });
      return;
    }

    setIsSubmitting(true);

    try {
      await sendMessage(formData);

      toast({
        title: t('pages.contato.form.successTitle'),
        description: t('pages.contato.form.successDesc'),
        duration: 5000,
      });

      setFormData({ name: '', email: '', company: '', message: '', _honey: '' });
    } catch (error) {
      console.error('Erro no envio:', error);

      toast({
        title: t('pages.contato.form.errorTitle'),
        description: t('pages.contato.form.errorDescGeneric'),
        variant: "destructive",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const whatsappUrl = getWhatsappUrl(t('whatsapp.messages.contact'));
  const activeContact = getActiveContact();

  const contactInfo = [
    {
      icon: Mail,
      title: t('pages.contato.info.0.title'),
      details: activeContact.email,
      description: t('pages.contato.info.0.description'),
      href: `mailto:${activeContact.email}`
    },
    {
      icon: MessageSquare,
      title: t('pages.contato.info.1.title'),
      details: activeContact.display,
      description: t('pages.contato.info.1.description'),
      href: whatsappUrl
    },
    {
      icon: MapPin,
      title: t('pages.contato.info.2.title'),
      details: contactConfig.address,
      description: t('pages.contato.info.2.description')
    },
    {
      icon: Clock,
      title: t('pages.contato.info.3.title'),
      details: t('pages.contato.info.3.details'),
      description: t('pages.contato.info.3.description')
    }
  ];

  return (
    <Layout
      title={t('pages.contato.title')}
      description={t('pages.contato.description')}
      keywords={t('pages.contato.keywords')}
    >
      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-br from-background to-muted/20">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center space-y-8 fade-in-up">
            <h1 className="text-4xl md:text-5xl font-bold text-foreground">
              {t('pages.contato.heroTitle1')} <span className="text-gradient">{t('pages.contato.heroTitle2')}</span>
            </h1>
            <p className="text-xl text-muted-foreground leading-relaxed">
              {t('pages.contato.heroSubtitle')}
            </p>
          </div>
        </div>
      </section>

      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-stretch">
            {/* Contact Form */}
            <div className="flex flex-col h-full space-y-8">
              <div className="fade-in-up">
                <h2 className="text-3xl font-bold text-foreground mb-4">
                  {t('pages.contato.formTitle')}
                </h2>
                <p className="text-muted-foreground leading-relaxed">
                  {t('pages.contato.formSubtitle')}
                </p>
              </div>

              <Card className="border-border/50 fade-in">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Send className="h-5 w-5 text-primary" />
                    {t('pages.contato.form.title')}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <form onSubmit={handleSubmit} className="space-y-6">
                    {/* Honeypot field for spam protection */}
                    <input
                      type="text"
                      name="_honey"
                      value={formData._honey}
                      onChange={handleInputChange}
                      className="opacity-0 absolute top-0 left-0 -z-10 w-0 h-0"
                      tabIndex={-1}
                      autoComplete="off"
                    />

                    <div className="grid md:grid-cols-2 gap-4">
                      <div>
                        <label htmlFor="name" className="block text-sm font-medium text-foreground mb-2">
                          {t('pages.contato.form.nameLabel')}
                        </label>
                        <Input
                          id="name"
                          name="name"
                          type="text"
                          required
                          value={formData.name}
                          onChange={handleInputChange}
                          placeholder={t('pages.contato.form.namePlaceholder')}
                        />
                      </div>
                      <div>
                        <label htmlFor="email" className="block text-sm font-medium text-foreground mb-2">
                          {t('pages.contato.form.emailLabel')}
                        </label>
                        <Input
                          id="email"
                          name="email"
                          type="email"
                          required
                          value={formData.email}
                          onChange={handleInputChange}
                          placeholder={t('pages.contato.form.emailPlaceholder')}
                        />
                      </div>
                    </div>

                    <div>
                      <label htmlFor="company" className="block text-sm font-medium text-foreground mb-2">
                        {t('pages.contato.form.companyLabel')}
                      </label>
                      <Input
                        id="company"
                        name="company"
                        type="text"
                        value={formData.company}
                        onChange={handleInputChange}
                        placeholder={t('pages.contato.form.companyPlaceholder')}
                      />
                    </div>

                    <div>
                      <label htmlFor="message" className="block text-sm font-medium text-foreground mb-2">
                        {t('pages.contato.form.messageLabel')}
                      </label>
                      <Textarea
                        id="message"
                        name="message"
                        required
                        value={formData.message}
                        onChange={handleInputChange}
                        placeholder={t('pages.contato.form.messagePlaceholder')}
                        rows={8}
                      />
                    </div>

                    <Button type="submit" size="lg" className="w-full cta-glow" disabled={isSubmitting}>
                      {isSubmitting ? (
                        t('pages.contato.form.sending')
                      ) : (
                        <>
                          <Send className="h-4 w-4 mr-2" />
                          {t('pages.contato.form.submitButton')}
                        </>
                      )}
                    </Button>
                  </form>
                </CardContent>
              </Card>

              {/* WhatsApp CTA */}
              <Card className="border-primary/20 bg-primary/5 fade-in mt-auto">
                <CardContent className="p-6">
                  <div className="flex items-center gap-4">
                    <div className="bg-primary/10 p-3 rounded-lg">
                      <MessageSquare className="h-8 w-8 text-primary" />
                    </div>
                    <div className="flex-1">
                      <h3 className="font-semibold text-lg text-foreground">
                        {t('pages.contato.whatsappCta.title')}
                      </h3>
                      <p className="text-muted-foreground text-sm">
                        {t('pages.contato.whatsappCta.subtitle')}
                      </p>
                    </div>
                    <Button asChild className="cta-glow">
                      <a href={whatsappUrl} target="_blank" rel="noopener noreferrer">
                        {t('pages.contato.whatsappCta.button')}
                      </a>
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Contact Information */}
            <div className="flex flex-col h-full space-y-8">
              <div className="fade-in-up">
                <h2 className="text-3xl font-bold text-foreground mb-4">
                  {t('pages.contato.infoTitle')}
                </h2>
                <p className="text-muted-foreground leading-relaxed">
                  {t('pages.contato.infoSubtitle')}
                </p>
              </div>

              <div className="space-y-6">
                {contactInfo.map((item, index) => (
                  <Card key={index} className="border-border/50 hover:border-primary/30 transition-all duration-300 fade-in group" style={{ animationDelay: `${index * 0.1}s` }}>
                    <CardContent className="p-6">
                      <a href={item.href} className={item.href ? "block cursor-pointer" : "block cursor-default"}>
                        <div className="flex items-start gap-4">
                          <div className="bg-primary/10 p-3 rounded-lg flex-shrink-0 group-hover:bg-primary/20 transition-colors">
                            <item.icon className="h-6 w-6 text-primary" />
                          </div>
                          <div>
                            <h3 className="font-semibold text-lg text-foreground mb-1 group-hover:text-primary transition-colors">
                              {item.title}
                            </h3>
                            <p className="font-medium text-foreground mb-2">
                              {item.details}
                            </p>
                            <p className="text-muted-foreground text-sm">
                              {item.description}
                            </p>
                          </div>
                        </div>
                      </a>
                    </CardContent>
                  </Card>
                ))}
              </div>

              {/* Quick Analysis CTA */}
              <Card className="border-primary/20 bg-gradient-to-br from-primary/5 to-primary/10 fade-in mt-auto">
                <CardContent className="p-6 text-center">
                  <h3 className="font-semibold text-xl text-foreground mb-2">
                    {t('pages.contato.quickAnalysis.title')}
                  </h3>
                  <p className="text-muted-foreground text-sm leading-relaxed mb-4">
                    {t('pages.contato.quickAnalysis.description')}
                  </p>
                  <Button variant="outline" size="lg" asChild>
                    <a href={whatsappUrl} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2">
                      <MessageSquare className="h-4 w-4" />
                      {t('pages.contato.quickAnalysis.button')}
                    </a>
                  </Button>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default Contato;
