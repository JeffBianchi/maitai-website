import { lazy, Suspense } from "react";
import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { HelmetProvider } from 'react-helmet-async';
import '@/i18n';
import ScrollToTop from "./components/ScrollToTop";
import { ThemeProvider } from "./components/theme-provider";

const HomePage = lazy(() => import("./pages/HomePage"));
const SobreNos = lazy(() => import("./pages/SobreNos"));
const Contato = lazy(() => import("./pages/Contato"));
const AdminContacts = lazy(() => import("./pages/AdminContacts"));
const MaitAiConvert = lazy(() => import("./pages/MaitAiConvert"));
const Outsourcing = lazy(() => import("./pages/Outsourcing"));
const Recrutamento = lazy(() => import("./pages/Recrutamento"));
const Automacao = lazy(() => import("./pages/Automacao"));
const AnaliseDados = lazy(() => import("./pages/AnaliseDados"));
const Seguranca = lazy(() => import("./pages/Seguranca"));
const Cloud = lazy(() => import("./pages/Cloud"));
const Consultoria = lazy(() => import("./pages/Consultoria"));
const B2BLanding = lazy(() => import("./pages/B2BLanding"));
const SitesQueConvertem = lazy(() => import("./pages/SitesQueConvertem"));
const NotFound = lazy(() => import("./pages/NotFound"));

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <HelmetProvider>
      <ThemeProvider defaultTheme="system" storageKey="vite-ui-theme">
        <TooltipProvider>
          <Toaster />
          <Sonner />
          <BrowserRouter>
            <ScrollToTop />
            <Suspense fallback={null}>
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/sobre-nos" element={<SobreNos />} />
              <Route path="/contato" element={<Contato />} />
              <Route path="/admin" element={<AdminContacts />} />

              {/* Solutions Routes */}
              <Route path="/solucoes/b2b" element={<B2BLanding />} />
              <Route path="/solucoes/sites-que-convertem" element={<SitesQueConvertem />} />
              <Route path="/solucoes/maitai-convert" element={<MaitAiConvert />} />
              <Route path="/solucoes/outsourcing" element={<Outsourcing />} />
              <Route path="/solucoes/recrutamento" element={<Recrutamento />} />
              <Route path="/solucoes/automacao" element={<Automacao />} />
              <Route path="/solucoes/analise-dados" element={<AnaliseDados />} />
              <Route path="/solucoes/seguranca" element={<Seguranca />} />
              <Route path="/solucoes/cloud" element={<Cloud />} />
              <Route path="/solucoes/consultoria" element={<Consultoria />} />
              
              {/* Especialidades Routes */}

              {/* Catch-all route */}
              <Route path="*" element={<NotFound />} />
            </Routes>
            </Suspense>
          </BrowserRouter>
        </TooltipProvider>
      </ThemeProvider>
    </HelmetProvider>
  </QueryClientProvider>
);

export default App;
