import { Link } from "@tanstack/react-router";
import { LogIn, Menu } from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { nav, ui } from "@/lib/content";
import { useT } from "@/lib/i18n";
import { FARM_LOGIN_URL, whatsappLink } from "@/lib/site";
import { LanguageToggle } from "./LanguageToggle";
import { Logo } from "./Logo";
import { WhatsAppIcon } from "./WhatsAppIcon";

export function SiteHeader() {
  const t = useT();
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-border/70 bg-background/90 backdrop-blur">
      <div className="mx-auto flex h-18 max-w-7xl items-center justify-between gap-4 px-4 py-2.5 lg:px-6">
        <Logo />

        <nav className="hidden items-center gap-1 lg:flex" aria-label="Main">
          {nav.map((item) => (
            <Link
              key={item.to}
              to={item.to}
              className="rounded-full px-3.5 py-2 text-[15px] font-semibold text-foreground/80 transition-colors hover:bg-secondary hover:text-foreground"
              activeProps={{ className: "bg-secondary text-primary" }}
              activeOptions={{ exact: true }}
            >
              {t(item.label)}
            </Link>
          ))}
        </nav>

        <div className="hidden items-center gap-2 lg:flex">
          <LanguageToggle />
          <Button asChild variant="soil" size="sm" className="h-9 px-4">
            <a href={FARM_LOGIN_URL} target="_blank" rel="noopener noreferrer">
              <LogIn /> {t(ui.farmLogin)}
            </a>
          </Button>
          <Button asChild variant="whatsapp" size="sm" className="h-9 px-4">
            <a href={whatsappLink("नमस्कार GavranFarm, मला चौकशी करायची आहे.")} target="_blank" rel="noopener noreferrer">
              <WhatsAppIcon className="size-4" /> {t(ui.whatsappEnquiry)}
            </a>
          </Button>
        </div>

        <div className="flex items-center gap-2 lg:hidden">
          <LanguageToggle className="text-xs" />
          <Sheet open={open} onOpenChange={setOpen}>
            <SheetTrigger asChild>
              <Button variant="outline" size="icon" className="rounded-full" aria-label="Menu">
                <Menu />
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="w-80 bg-background">
              <SheetTitle className="sr-only">Menu</SheetTitle>
              <div className="mt-8 flex flex-col gap-1">
                {nav.map((item) => (
                  <Link
                    key={item.to}
                    to={item.to}
                    onClick={() => setOpen(false)}
                    className="rounded-xl px-4 py-3 text-lg font-semibold text-foreground/85 hover:bg-secondary"
                    activeProps={{ className: "bg-secondary text-primary" }}
                    activeOptions={{ exact: true }}
                  >
                    {t(item.label)}
                  </Link>
                ))}
              </div>
              <div className="mt-6 flex flex-col gap-3 px-1">
                <Button asChild variant="soil" size="xl">
                  <a href={FARM_LOGIN_URL} target="_blank" rel="noopener noreferrer">
                    <LogIn /> {t(ui.farmLogin)}
                  </a>
                </Button>
                <Button asChild variant="whatsapp" size="xl">
                  <a href={whatsappLink("नमस्कार GavranFarm, मला चौकशी करायची आहे.")} target="_blank" rel="noopener noreferrer">
                    <WhatsAppIcon className="size-5" /> {t(ui.whatsappEnquiry)}
                  </a>
                </Button>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
