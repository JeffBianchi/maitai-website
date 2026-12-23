import {
    LineChart,
    Bot,
    Cloud,
    Lightbulb,
    Briefcase,
    Users,
    Shield,
    Zap,
    Brain,
   
    MousePointerClick
} from 'lucide-react';
import type { LucideIcon } from 'lucide-react';

export interface ServiceItem {
    id: string;
    icon: LucideIcon;
    path: string;
    metric: string;
    pillar: 'iaAutomacao' | 'infraestrutura' | 'pessoasOperacoes';
}

export interface ServicePillar {
    id: string;
    icon: LucideIcon;
    services: ServiceItem[];
}

export const services: ServiceItem[] = [
    // Pilar 1: IA & Automação
    {
        id: 'maitaiConvert',
        icon: Zap,
        path: '/solucoes/maitai-convert',
        metric: '200%',
        pillar: 'iaAutomacao',
    },
    {
        id: 'sitesQueConvertem',
        icon: MousePointerClick,
        path: '/solucoes/sites-que-convertem',
        metric: '3x',
        pillar: 'iaAutomacao',
    },
    {
        id: 'automacao',
        icon: Bot,
        path: '/solucoes/automacao',
        metric: '70%',
        pillar: 'iaAutomacao',
    },
    {
        id: 'analiseDados',
        icon: LineChart,
        path: '/solucoes/analise-dados',
        metric: '30%',
        pillar: 'iaAutomacao',
    },

    // Pilar 2: Infraestrutura & Segurança
    {
        id: 'seguranca',
        icon: Shield,
        path: '/solucoes/seguranca',
        metric: '99%',
        pillar: 'infraestrutura',
    },
    {
        id: 'cloud',
        icon: Cloud,
        path: '/solucoes/cloud',
        metric: '60%',
        pillar: 'infraestrutura',
    },
    {
        id: 'consultoria',
        icon: Lightbulb,
        path: '/solucoes/consultoria',
        metric: '100%',
        pillar: 'infraestrutura',
    },

    // Pilar 3: Pessoas & Operações
    {
        id: 'outsourcing',
        icon: Briefcase,
        path: '/solucoes/outsourcing',
        metric: '40%',
        pillar: 'pessoasOperacoes',
    },
    {
        id: 'recrutamento',
        icon: Users,
        path: '/solucoes/recrutamento',
        metric: '50%',
        pillar: 'pessoasOperacoes',
    },
];

export const pillars: ServicePillar[] = [
    {
        id: 'iaAutomacao',
        icon: Brain,
        services: services.filter(s => s.pillar === 'iaAutomacao'),
    },
    {
        id: 'infraestrutura',
        icon: Shield,
        services: services.filter(s => s.pillar === 'infraestrutura'),
    },
    {
        id: 'pessoasOperacoes',
        icon: Users,
        services: services.filter(s => s.pillar === 'pessoasOperacoes'),
    },
];

export const serviceNavItems = services.map(({ id, path }) => ({ id, path }));
