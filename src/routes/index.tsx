import { FARM_ADDRESS } from "@/lib/site";
import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, MapPin } from "lucide-react";
import heroImg from "@/assets/hero-farm-sunrise.jpg";
import founderImg from "@/assets/product-desi-hens.jpg";
import { AppPromo } from "@/components/site/AppPromo";
import { Features } from "@/components/site/Features";
import { SectionHeading } from "@/components/site/PageBanner";
import { ProductCard } from "@/components/site/ProductCard";
import { WhatsAppIcon } from "@/components/site/WhatsAppIcon";
import { Button } from "@/components/ui/button";
import { about, hero, products, ui } from "@/lib/content";
import { Reviews } from "@/components/site/Reviews";
import { approvedReviewsQuery } from "@/lib/reviews.queries";
import { useT } from "@/lib/i18n";
import { whatsappLink } from "@/lib/site";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "GavRan Farm — शुद्ध आणि नैसर्गिक गावरान कुक्कुटपालन" },
      {
        name: "description",
        content:
          `${FARM_ADDRESS.mr} येथील GavRan Farm: अस्सल देशी कोंबड्या, शुद्ध देशी अंडी आणि निरोगी पिल्ले लवकरच.`,
      },
      { property: "og:title", content: "GavRan Farm — Pure & Natural Desi Poultry" },
      {
        property: "og:description",
        content: "Authentic desi chickens, pure eggs and healthy chicks — coming soon from Satara.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  loader: ({ context }) => context.queryClient.ensureQueryData(approvedReviewsQuery()),
  component: Index,
});

function Index() {
  const t = useT();
  return (
    <>
      {/* Hero */}
      <section className="home-hero relative isolate overflow-hidden bg-forest text-forest-foreground">
        <img
          src={heroImg}
          alt="Desi chickens roaming free at sunrise with a basket of eggs"
          className="home-hero-photo absolute inset-0 -z-10 h-full w-full object-cover object-center"
        />
        <div className="home-hero-overlay absolute inset-0 -z-10 bg-sunrise-overlay" />
        <div className="home-hero-copy mx-auto flex min-h-[70vh] max-w-7xl items-center px-4 py-16 lg:px-6">
          <div className="max-w-2xl">
            <span className="animate-rise inline-flex items-center gap-2 rounded-full bg-gold px-4 py-1.5 text-sm font-bold text-gold-foreground shadow-soft">
              {t(ui.tagline)}
            </span>
            <h1 className="animate-rise mt-5 text-4xl leading-tight text-cream drop-shadow md:text-6xl">
              <span className="block text-gold">GavRan Farm</span><span className="mt-2 block text-3xl md:text-4xl">{t(hero.title)}</span>
            </h1>
            <p className="animate-rise mt-4 font-display text-2xl text-gold md:text-3xl">
              {t(hero.subtitle)}
            </p>
            <p className="animate-rise mt-5 max-w-xl text-lg leading-relaxed text-cream/90">
              {t(hero.body)}
            </p>
            <div className="animate-rise mt-8 flex flex-wrap gap-3">
              <Button asChild variant="gold" size="xl">
                <Link to="/products">
                  {t(ui.viewProducts)} <ArrowRight />
                </Link>
              </Button>
              <Button asChild variant="whatsapp" size="xl">
                <a href={whatsappLink("नमस्कार GavRan Farm, मला चौकशी करायची आहे.")} target="_blank" rel="noopener noreferrer">
                  <WhatsAppIcon className="size-5" /> {t(ui.whatsappEnquiry)}
                </a>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="bg-grain py-20">
        <div className="mx-auto max-w-7xl px-4 lg:px-6">
          <SectionHeading
            eyebrow={t({ mr: "का GavRan Farm?", en: "Why GavRan Farm?" })}
            title={t({ mr: "आमची वैशिष्ट्ये", en: "Our Features" })}
          />
          <Features />
        </div>
      </section>

      {/* Products */}
      <section className="py-20">
        <div className="mx-auto max-w-7xl px-4 lg:px-6">
          <SectionHeading
            eyebrow={t(ui.comingSoon)}
            title={t({ mr: "आमची उत्पादने", en: "Our Products" })}
            desc={t({
              mr: "अस्सल देशी कोंबड्या, अंडी आणि पिल्ले — लवकरच उपलब्ध.",
              en: "Authentic desi chickens, eggs and chicks — available soon.",
            })}
          />
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {products.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </div>
      </section>

      <AppPromo />

      {/* About teaser */}
      <section className="bg-secondary/60 py-20">
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 md:grid-cols-2 lg:px-6">
          <div className="relative">
            <img
              src={founderImg}
              alt="GavRan Farm desi chickens"
              loading="lazy"
              className="aspect-[4/3] w-full rounded-[2rem] object-cover shadow-lift"
            />
            <div className="absolute -bottom-5 left-6 flex items-center gap-2 rounded-full bg-card px-4 py-2 text-sm font-semibold text-soil shadow-soft">
              <MapPin className="size-4 text-primary" /> {t(ui.address)}
            </div>
          </div>
          <div>
            <h2 className="text-3xl text-soil md:text-4xl">{t(about.title)}</h2>
            <p className="mt-4 text-lg leading-relaxed text-foreground/85">{t(about.intro)}</p>
            <Button asChild variant="farm" size="xl" className="mt-7">
              <Link to="/about">
                {t({ mr: "आमच्याबद्दल अधिक", en: "More About Us" })} <ArrowRight />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      <section className="bg-grain py-16"><div className="mx-auto max-w-7xl px-4 lg:px-6"><Reviews /></div></section>
    </>
  );
}
