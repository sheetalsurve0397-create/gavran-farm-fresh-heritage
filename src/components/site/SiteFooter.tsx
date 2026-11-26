import { Link } from "@tanstack/react-router";
import { useVisitorCount } from "@/hooks/use-visitor-count";
import { MapPin, Eye } from "lucide-react";
import { Button } from "@/components/ui/button";
import { nav, ui } from "@/lib/content";
import { useT } from "@/lib/i18n";
import { WHATSAPP_DISPLAY, whatsappLink } from "@/lib/site";
import logoAsset from "@/assets/gavranfarm-logo.jpg.asset.json";
import { WhatsAppIcon } from "./WhatsAppIcon";

export function SiteFooter() {
  const t = useT();
  const visitors = useVisitorCount();
  return (
    <footer className="bg-forest text-forest-foreground">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-14 md:grid-cols-2 xl:grid-cols-3 lg:px-6">
        <div className="space-y-4">
          <img
            src={logoAsset.url}
            alt="GavRan Farm logo"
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
              <Link to="/dashboard" className="text-cream/85 hover:text-gold">
                {t(ui.farmLogin)}
              </Link>
            </li>
          </ul>
        </div>

        <div className="space-y-4">
          <h3 className="text-lg text-gold">{t({ mr: "संपर्क", en: "Contact" })}</h3>
          <p className="flex items-start gap-2 text-cream/90">
            <MapPin className="mt-0.5 size-5 shrink-0 text-gold" />
            {t(ui.address)}
          </p>
          <Button asChild variant="whatsapp" size="xl" className="h-auto min-h-13 max-w-full whitespace-normal px-4 py-3">
            <a href={whatsappLink()} target="_blank" rel="noopener noreferrer">
              <WhatsAppIcon className="size-5" /> WhatsApp: {WHATSAPP_DISPLAY}
            </a>
          </Button>
        </div>
      </div>
      <div className="border-t border-cream/15 px-4 py-6 text-center text-sm text-cream/80">
        <div className="mb-4 flex flex-wrap justify-center gap-x-6 gap-y-2">
          <Link to="/about" className="hover:text-gold">{t({ mr: "आमच्याबद्दल", en: "About Us" })}</Link>
          <Link to="/privacy" className="hover:text-gold">{t({ mr: "गोपनीयता धोरण", en: "Privacy Policy" })}</Link>
          <Link to="/terms" className="hover:text-gold">{t({ mr: "अटी व शर्ती", en: "Terms" })}</Link>
          <Link to="/contact" className="hover:text-gold">{t({ mr: "संपर्क", en: "Contact" })}</Link>
        </div>
        <p className="mb-4 flex items-center justify-center gap-2"><Eye className="size-4 text-gold" />{t({ mr: "एकूण भेटी", en: "Total Visitors" })}: <span className="min-w-8 font-bold text-gold" data-testid="visitor-count">{visitors ?? "—"}</span></p>
        © {new Date().getFullYear()} GavRan Farm · Desi • Fresh • Healthy
      </div>
    </footer>
  );
}
