import { Link } from "@tanstack/react-router";
import { BarChart3, CheckCircle2, LogIn } from "lucide-react";
import { Button } from "@/components/ui/button";
import { appPromo, ui } from "@/lib/content";
import { useT } from "@/lib/i18n";
import { FARM_LOGIN_URL } from "@/lib/site";

export function AppPromo() {
  const t = useT();
  return (
    <div className="relative overflow-hidden rounded-[2rem] bg-field p-8 text-primary-foreground shadow-lift md:p-12">
      <div className="pointer-events-none absolute -right-20 -top-20 size-72 rounded-full bg-gold/30 blur-3xl" />
      <div className="relative grid items-center gap-8 md:grid-cols-[1.3fr_1fr]">
        <div>
          <span className="inline-flex items-center gap-2 rounded-full bg-gold px-3 py-1 text-xs font-bold text-gold-foreground">
            <BarChart3 className="size-3.5" /> {t({ mr: "शेतकऱ्यांसाठी", en: "For Farmers" })}
          </span>
          <h2 className="mt-4 text-3xl md:text-4xl">{t(appPromo.title)}</h2>
          <p className="mt-3 max-w-xl text-lg text-primary-foreground/90">{t(appPromo.body)}</p>
          <div className="mt-7 flex flex-wrap gap-3">
            <Button asChild variant="gold" size="xl">
              <Link to="/demo">
                <BarChart3 /> {t(ui.viewDemo)}
              </Link>
            </Button>
            <Button asChild variant="cream" size="xl">
              <a href={FARM_LOGIN_URL} target="_blank" rel="noopener noreferrer">
                <LogIn /> {t(ui.farmLogin)}
              </a>
            </Button>
          </div>
        </div>
        <ul className="space-y-3">
          {appPromo.points.map((p) => (
            <li key={p.en} className="flex items-center gap-3 rounded-2xl bg-primary-foreground/10 px-4 py-3 text-lg backdrop-blur">
              <CheckCircle2 className="size-5 text-gold" /> {t(p)}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
