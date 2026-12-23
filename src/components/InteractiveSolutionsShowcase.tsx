import React, { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import {
  ArrowRight,
  CheckCircle,
  MessageSquare
} from 'lucide-react';
import { services } from '@/data/services';
import type { ServiceItem } from '@/data/services';

const InteractiveSolutionsShowcase = () => {
  const { t } = useTranslation();
  const [selectedServiceIndex, setSelectedServiceIndex] = useState(0);
  const [isHovering, setIsHovering] = useState(false);

  const currentService = services[selectedServiceIndex];
  const unselectedServices = useMemo(() => services.filter((_, index) => index !== selectedServiceIndex), [selectedServiceIndex]);

  const handleServiceClick = (originalIndex: number) => {
    setSelectedServiceIndex(originalIndex);
  };

  return (
    <>
      <section id="solucoes" className="py-20 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-background via-muted/20 to-background" />
        <div className="absolute inset-0 tech-grid opacity-5" />
        <div className="container mx-auto px-4 relative z-10">
          <div className="text-center space-y-4 mb-16 fade-in-up">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground">
              {t('solutions.title')}
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
              {t('solutions.subtitle')}
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-12 items-start">
            {/* Left Column: Service List */}
            <div className="flex flex-col h-[550px]">
              {/* Selected Service Card (Fixed at the top) */}
              <Card className="transition-all duration-300 border-primary bg-primary/5 shadow-lg z-10 flex-shrink-0">
                <CardContent className="p-6">
                  <div className="flex items-center space-x-4">
                    <div className="p-3 rounded-lg bg-primary/20">
                      <currentService.icon className="h-6 w-6 text-primary" />
                    </div>
                    <div className="flex-1">
                      <h3 className="font-semibold text-lg mb-1 text-primary">
                        {t(`services.${currentService.id}.name`)}
                      </h3>
                      <p className="text-sm text-muted-foreground leading-relaxed">
                        {t(`services.${currentService.id}.description`)}
                      </p>
                    </div>
                    <ArrowRight className="h-5 w-5 text-primary" />
                  </div>
                </CardContent>
              </Card>

              {/* Scrolling Container */}
              <div
                className="relative flex-1 mt-4 overflow-hidden"
                onMouseEnter={() => setIsHovering(true)}
                onMouseLeave={() => setIsHovering(false)}
              >
                <div
                  className="absolute top-0 left-0 w-full space-y-4"
                  style={{
                    animation: `scroll-y 30s linear infinite`,
                    animationPlayState: isHovering ? 'paused' : 'running',
                  }}
                >
                  {[...unselectedServices, ...unselectedServices].map((service, index) => {
                    const originalIndex = services.findIndex(s => s.id === service.id);
                    return (
                      <Card
                        key={`${service.path}-${index}`}
                        className="cursor-pointer transition-all duration-300 hover:scale-105 border-border/50 hover:border-primary/50 bg-background"
                        onClick={() => handleServiceClick(originalIndex)}
                      >
                        <CardContent className="p-6">
                          <div className="flex items-center space-x-4">
                            <div className="p-3 rounded-lg bg-muted">
                              <service.icon className="h-6 w-6 text-muted-foreground" />
                            </div>
                            <div className="flex-1">
                              <h3 className="font-semibold text-lg mb-1 text-foreground">
                                {t(`services.${service.id}.name`)}
                              </h3>
                              <p className="text-sm text-muted-foreground leading-relaxed">
                                {t(`services.${service.id}.description`)}
                              </p>
                            </div>
                            <ArrowRight className="h-5 w-5 text-muted-foreground" />
                          </div>
                        </CardContent>
                      </Card>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Área de Visualização */}
            <div className="sticky top-24">
              <Card className="border-primary/20 bg-primary/5 fade-in h-[550px]">
                <CardContent className="p-8 flex flex-col justify-center h-full">
                  <div className="text-center space-y-6">
                    <div className="space-y-4">
                      <div className="bg-primary/20 p-6 rounded-full w-24 h-24 mx-auto flex items-center justify-center">
                        <currentService.icon className="h-12 w-12 text-primary" />
                      </div>
                      <h3 className="text-2xl font-bold text-foreground">
                        {t(`services.${currentService.id}.name`)}
                      </h3>
                      <p className="text-muted-foreground leading-relaxed">
                        {t(`services.${currentService.id}.description`)}
                      </p>
                    </div>
                    <div className="bg-gradient-to-r from-primary/10 to-primary/5 p-6 rounded-lg border border-primary/20">
                      <div className="text-4xl font-bold text-primary mb-2">
                        {currentService.metric}
                      </div>
                      <div className="text-sm text-muted-foreground">
                        {t(`services.${currentService.id}.benefit`)}
                      </div>
                    </div>
                    <div className="space-y-3">
                      <h4 className="font-semibold text-foreground">{t('solutions.keyFeatures')}</h4>
                      <div className="grid grid-cols-2 gap-2">
                        {(() => {
                          const features = t(`services.${currentService.id}.features`, { returnObjects: true });
                          if (!Array.isArray(features)) return null;
                          return features.map((feature, index) => (
                            <div key={index} className="flex items-center space-x-2">
                              <CheckCircle className="h-4 w-4 text-primary flex-shrink-0" />
                              <span className="text-sm text-muted-foreground">{feature}</span>
                            </div>
                          ));
                        })()}
                      </div>
                    </div>
                    <Button size="lg" className="cta-glow w-full" asChild>
                      <Link to={currentService.path} className="flex items-center justify-center gap-2">
                        <MessageSquare className="h-4 w-4" />
                        {t('solutions.learnMore')}
                      </Link>
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default InteractiveSolutionsShowcase;
