import { useTranslation } from 'react-i18next';
import { Globe } from 'lucide-react';
import { languages } from '@/i18n';
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { Button } from '@/components/ui/button';

const LanguageSelector = () => {
    const { i18n, t } = useTranslation();

    const enabledLanguages = languages.filter((l) => l.enabled);
    const currentLang = languages.find((l) => l.code === i18n.language) ?? languages[0];

    // Don't render if only one language is available
    if (enabledLanguages.length <= 1) return null;

    const handleLanguageChange = (code: string) => {
        i18n.changeLanguage(code);
    };

    return (
        <DropdownMenu>
            <DropdownMenuTrigger asChild>
                <Button
                    variant="ghost"
                    size="icon"
                    className="h-9 w-9"
                    aria-label={t('accessibility.changeLanguage')}
                >
                    <Globe className="h-4 w-4" />
                </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="min-w-[160px]">
                {enabledLanguages.map((lang) => (
                    <DropdownMenuItem
                        key={lang.code}
                        onClick={() => handleLanguageChange(lang.code)}
                        className={`flex items-center gap-2 cursor-pointer ${currentLang.code === lang.code ? 'bg-accent font-medium' : ''
                            }`}
                    >
                        <span className="text-base">{lang.flag}</span>
                        <span>{lang.name}</span>
                    </DropdownMenuItem>
                ))}
            </DropdownMenuContent>
        </DropdownMenu>
    );
};

export default LanguageSelector;
