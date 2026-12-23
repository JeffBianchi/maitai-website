import React, { useState, useRef, useEffect, useCallback } from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { TrendingUp, TrendingDown, ChevronsLeftRight } from 'lucide-react';
import { useTranslation } from 'react-i18next';

interface BeforeAfterData {
  title: string;
  before: {
    metric: string;
    value: string;
    description: string;
    color: string;
  };
  after: {
    metric: string;
    value: string;
    description: string;
    color: string;
  };
  improvement: string;
}

interface BeforeAfterSliderProps {
  data: BeforeAfterData;
  className?: string;
}

const BeforeCard: React.FC<{ data: BeforeAfterData['before'] }> = ({ data }) => (
  <Card className="border-destructive/20 bg-destructive/5 h-full">
    <CardContent className="p-6 text-center flex flex-col justify-center h-full">
      <div className="space-y-4">
        <div className="bg-destructive/10 p-4 rounded-full w-16 h-16 mx-auto flex items-center justify-center">
          <TrendingDown className="h-8 w-8 text-destructive" />
        </div>
        <div>
          <div className="text-3xl font-bold text-destructive mb-1">
            {data.value}
          </div>
          <div className="text-sm text-muted-foreground mb-2">
            {data.metric}
          </div>
          <div className="text-xs text-muted-foreground">
            {data.description}
          </div>
        </div>
      </div>
    </CardContent>
  </Card>
);

const AfterCard: React.FC<{ data: BeforeAfterData['after'] }> = ({ data }) => (
  <Card className="border-primary/20 bg-primary/5 h-full bg-background">
    <CardContent className="p-6 text-center flex flex-col justify-center h-full">
      <div className="space-y-4">
        <div className="bg-primary/10 p-4 rounded-full w-16 h-16 mx-auto flex items-center justify-center">
          <TrendingUp className="h-8 w-8 text-primary" />
        </div>
        <div>
          <div className="text-3xl font-bold text-primary mb-1">
            {data.value}
          </div>
          <div className="text-sm text-muted-foreground mb-2">
            {data.metric}
          </div>
          <div className="text-xs text-muted-foreground">
            {data.description}
          </div>
        </div>
      </div>
    </CardContent>
  </Card>
);

const BeforeAfterSlider: React.FC<BeforeAfterSliderProps> = ({ data, className = '' }) => {
  const { t } = useTranslation();
  const [sliderPosition, setSliderPosition] = useState(50);
  const [isDragging, setIsDragging] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const handleMove = useCallback((clientX: number) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = Math.max(0, Math.min(clientX - rect.left, rect.width));
    const percent = (x / rect.width) * 100;
    setSliderPosition(percent);
  }, []);

  const handleMouseDown = (e: React.MouseEvent) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleTouchStart = (e: React.TouchEvent) => {
    setIsDragging(true);
  };

  const handleMouseUp = useCallback(() => {
    setIsDragging(false);
  }, []);

  const handleMouseMove = useCallback((e: MouseEvent) => {
    if (isDragging) {
      handleMove(e.clientX);
    }
  }, [isDragging, handleMove]);

  const handleTouchMove = useCallback((e: TouchEvent) => {
    if (isDragging) {
      handleMove(e.touches[0].clientX);
    }
  }, [isDragging, handleMove]);

  useEffect(() => {
    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('mouseup', handleMouseUp);
    window.addEventListener('touchmove', handleTouchMove);
    window.addEventListener('touchend', handleMouseUp);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseup', handleMouseUp);
      window.removeEventListener('touchmove', handleTouchMove);
      window.removeEventListener('touchend', handleMouseUp);
    };
  }, [handleMouseMove, handleMouseUp, handleTouchMove]);

  return (
    <div className={`space-y-6 ${className}`}>
      <div className="text-center">
        <h3 className="text-2xl font-bold text-foreground mb-2">
          {data.title}
        </h3>
        <p className="text-muted-foreground">
          {t('components.beforeAfterSlider.instruction')}
        </p>
      </div>

      <div ref={containerRef} className="relative w-full aspect-[2/1] md:aspect-[3/1] select-none cursor-ew-resize">
        {/* Before */}
        <div className="absolute inset-0">
          <BeforeCard data={data.before} />
        </div>
        {/* After */}
        <div className="absolute inset-0" style={{ clipPath: `inset(0 ${100 - sliderPosition}% 0 0)` }}>
          <AfterCard data={data.after} />
        </div>
        {/* Slider */}
        <div
          className="absolute top-0 bottom-0 w-1 bg-primary/50"
          style={{ left: `${sliderPosition}%`, transform: 'translateX(-50%)' }}
        >
          <div
            className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-10 h-10 bg-primary rounded-full flex items-center justify-center shadow-lg border-2 border-background cursor-grab"
            onMouseDown={handleMouseDown}
            onTouchStart={handleTouchStart}
          >
            <ChevronsLeftRight className="h-5 w-5 text-primary-foreground" />
          </div>
        </div>
      </div>

      {/* Improvement Summary */}
      <Card className="border-primary/20 bg-primary/5">
        <CardContent className="p-6 text-center">
          <div className="space-y-2">
            <div className="text-2xl font-bold text-primary">
              {data.improvement}
            </div>
            <div className="text-sm text-muted-foreground">
              {t('components.beforeAfterSlider.measurableImprovement')}
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default BeforeAfterSlider;
