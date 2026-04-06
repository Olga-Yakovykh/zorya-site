import { useLocation } from "react-router-dom";
import { useEffect } from "react";
import { Link } from "react-router-dom";
import { useLang } from "@/contexts/LanguageContext";

const NotFound = () => {
  const location = useLocation();
  const { t } = useLang();

  useEffect(() => {
    console.error("404 Error: User attempted to access non-existent route:", location.pathname);
  }, [location.pathname]);

  return (
    <div className="min-h-screen bg-background flex items-center justify-center px-4">
      <div className="text-center max-w-lg">
        <p className="font-mono-tactical text-[10px] text-primary tracking-widest uppercase mb-4">
          // ERROR_404 · PAGE_NOT_FOUND
        </p>
        <h1 className="font-bebas text-[clamp(80px,20vw,160px)] text-foreground leading-none mb-2">
          404
        </h1>
        <p className="font-mono-tactical text-[11px] text-muted-foreground tracking-wider uppercase mb-8">
          {t('СТОРІНКУ НЕ ЗНАЙДЕНО', 'PAGE NOT FOUND')}
        </p>
        <Link to="/" className="btn-unified inline-block">
          {t('НА ГОЛОВНУ →', 'BACK TO HOME →')}
        </Link>
      </div>
    </div>
  );
};

export default NotFound;
