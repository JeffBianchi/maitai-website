import { useLocation } from "react-router-dom";
import { useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Home, ArrowLeft } from "lucide-react";
import { useTranslation } from 'react-i18next';

const NotFound = () => {
  const location = useLocation();
  const { t } = useTranslation();

  useEffect(() => {
    console.error("404 Error: User attempted to access non-existent route:", location.pathname);
  }, [location.pathname]);

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-background px-4">
      <div className="text-center space-y-8 max-w-md">
        <div className="space-y-4">
          <h1 className="text-8xl md:text-9xl font-bold text-primary/20">404</h1>
          <h2 className="text-2xl md:text-3xl font-bold text-foreground">
            {t('notFound.title')}
          </h2>
          <p className="text-muted-foreground leading-relaxed">
            {t('notFound.message', 'Página não encontrada.')}
          </p>
        </div>

        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Button asChild className="cta-glow">
            <a href="/" className="flex items-center gap-2">
              <Home className="h-4 w-4" />
              {t('notFound.backHome')}
            </a>
          </Button>
          <Button variant="outline" onClick={() => window.history.back()} className="flex items-center gap-2">
            <ArrowLeft className="h-4 w-4" />
            {t('accessibility.previous', 'Voltar')}
          </Button>
        </div>
      </div>
    </div>
  );
};

export default NotFound;
