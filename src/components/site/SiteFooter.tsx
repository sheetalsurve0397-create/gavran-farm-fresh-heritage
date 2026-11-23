import { Link } from "@tanstack/react-router";
import { MapPin } from "lucide-react";
import { Button } from "@/components/ui/button";
import { nav, ui } from "@/lib/content";
import { useT } from "@/lib/i18n";
import { FARM_LOGIN_URL, WHATSAPP_DISPLAY, whatsappLink } from "@/lib/site";
import logoAsset from "@/assets/gavranfarm-logo.jpg.asset.json";
import { WhatsAppIcon } from "./WhatsAppIcon";

export function SiteFooter() {
  const t = useT();
  return (
    <footer className="bg-soil-gradient text-soil-foreground">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-14 md:grid-cols-3 lg:px-6">
        <div className="space-y-4">
          <img
            src={logoAsset.url}
            alt="GavranFarm logo"
            width={128}
            height={128}
            loading="lazy"
            className="h-32 w-32 rounded-full bg-card shadow-lift ring-4 ring-gold/60"
          />
          <p className="font-display text-xl leading-snug text-gold">
            निरोगी कोंबड्या... समृद्ध शेतकरी...
            <span className="block text-cream/90">Healthy Chicken... Happy Life...</span>
          </p>
        </div>

        <div>
          <h3 className="mb-4 text-lg text-gold">{t({ mr: "पाने", en: "Pages" })}</h3>
          <ul className="grid grid-cols-2 gap-2">
            {nav.map((item) => (
              <li key={item.to}>
                <Link to={item.to} className="text-cream/85 hover:text-gold">
                  {t(item.label)}
                </Link>
              </li>
            ))}
            <li>
              <a href={FARM_LOGIN_URL} target="_blank" rel="noopener noreferrer" className="text-cream/85 hover:text-gold">
                {t(ui.farmLogin)}
              </a>
            </li>
          </ul>
        </div>

        <div className="space-y-4">
          <h3 className="text-lg text-gold">{t({ mr: "संपर्क", en: "Contact" })}</h3>
          <p className="flex items-start gap-2 text-cream/90">
            <MapPin className="mt-0.5 size-5 shrink-0 text-gold" />
            {t(ui.address)}
          </p>
          <Button asChild variant="whatsapp" size="xl">
            <a href={whatsappLink()} target="_blank" rel="noopener noreferrer">
              <WhatsAppIcon className="size-5" /> WhatsApp: {WHATSAPP_DISPLAY}
            </a>
          </Button>
        </div>
      </div>
      <div className="border-t border-cream/15 py-5 text-center text-sm text-cream/70">
        © {new Date().getFullYear()} GavranFarm · Desi • Fresh • Healthy
      </div>
    </footer>
  );
}
