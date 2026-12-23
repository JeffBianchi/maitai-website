import React from 'react';
import { Link } from 'react-router-dom';
import { LucideIcon } from 'lucide-react';
import { useTranslation } from 'react-i18next';

interface ServiceCardProps {
  icon: LucideIcon;
  title: string;
  description: string;
  href: string;
}

const ServiceCard = ({ icon: Icon, title, description, href }: ServiceCardProps) => {
  const { t } = useTranslation();

  return (
    <div className="glass-card p-6 h-full group glow-on-hover">
      <Link to={href} className="block h-full">
        <div className="flex flex-col h-full relative z-10">
          <div className="bg-primary/10 p-3 rounded-lg w-fit mb-4 group-hover:bg-primary/20 transition-all duration-300 border border-primary/20 group-hover:scale-110">
            <Icon className="h-6 w-6 text-primary group-hover:text-primary transition-colors" />
          </div>

          <h3 className="font-semibold text-lg mb-3 text-foreground group-hover:text-primary transition-all duration-300">
            {title}
          </h3>

          <p className="text-muted-foreground text-sm leading-relaxed flex-1 group-hover:text-foreground/80 transition-colors">
            {description}
          </p>

          <div className="mt-4 text-primary text-sm font-bold flex items-center group-hover:translate-x-2 transition-all duration-300 uppercase tracking-wider">
            {t('solutions.learnMore')} <span className="ml-2 group-hover:text-glow">→</span>
          </div>
        </div>
        <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
      </Link>
    </div>
  );
};

export default ServiceCard;
