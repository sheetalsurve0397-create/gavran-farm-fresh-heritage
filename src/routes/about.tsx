import { createFileRoute } from "@tanstack/react-router";
import { Camera, Eye, Sprout } from "lucide-react";
import farmImg from "@/assets/product-chicks-1month.jpg";
import { AppPromo } from "@/components/site/AppPromo";
import { Features } from "@/components/site/Features";
import { PageBanner, SectionHeading } from "@/components/site/PageBanner";
import { about, ui } from "@/lib/content";
import { useT } from "@/lib/i18n";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "आमच्याबद्दल | About GavRan Farm" },
      {
        name: "description",
        content:
          "वाडीकोतवडे, पाटण, सातारा येथे देशी व मुक्त संचार पद्धतीने कोंबड्यांचे संगोपन — GavRan Farm ची कहाणी व व्हिजन.",
      },
      { property: "og:title", content: "About GavRan Farm — Our Story & Vision" },
      {
        property: "og:description",
        content: "Free-range desi poultry at Wadikotawade, Patan, Satara. Healthy chickens, prosperous farmers.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: AboutPage,
});

function AboutPage() {
  const t = useT();
  return (
    <>
      <PageBanner title={t({ mr: "आमच्याबद्दल", en: "About Us" })} subtitle={t(ui.address)} />

      <section className="py-20">
        <div className="mx-auto grid max-w-7xl items-start gap-12 px-4 md:grid-cols-[1fr_1.1fr] lg:px-6">
          {/* Founder photo placeholder */}
          <figure className="space-y-3">
            <div className="flex aspect-[4/5] w-full flex-col items-center justify-center gap-3 rounded-[2rem] border-2 border-dashed border-soil/40 bg-secondary/70 text-center text-muted-foreground">
              <div className="flex size-20 items-center justify-center rounded-full bg-card shadow-soft">
                <Camera className="size-9 text-soil" />
              </div>
              <p className="font-display text-xl text-soil">
                {t({ mr: "संस्थापकांचा फोटो", en: "Founder's Photo" })}
              </p>
              <p className="max-w-[16rem] text-sm">
                {t({ mr: "येथे तुमचा फोटो लावला जाईल", en: "Your photo will be placed here" })}
              </p>
            </div>
            <figcaption className="text-center text-sm text-muted-foreground">
              {t({ mr: "संस्थापक, GavRan Farm", en: "Founder, GavRan Farm" })}
            </figcaption>
          </figure>

          <div>
            <p className="text-sm font-bold uppercase tracking-widest text-primary">GavRan Farm</p>
            <h2 className="mt-2 text-3xl text-soil md:text-4xl">{t(about.title)}</h2>
            <p className="mt-5 text-lg leading-relaxed text-foreground/85">{t(about.story)}</p>

            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              <div className="rounded-3xl bg-card p-6 shadow-soft">
                <Sprout className="size-8 text-primary" />
                <h3 className="mt-3 text-xl text-soil">{t({ mr: "आमची पद्धत", en: "Our Way" })}</h3>
                <p className="mt-2 text-muted-foreground">
                  {t({
                    mr: "देशी जाती, नैसर्गिक खाद्य आणि मोकळ्या शेतात मुक्त संचार.",
                    en: "Native breeds, natural feed and free roaming in open fields.",
                  })}
                </p>
              </div>
              <div className="rounded-3xl bg-field p-6 text-primary-foreground shadow-soft">
                <Eye className="size-8 text-gold" />
                <h3 className="mt-3 text-xl">{t({ mr: "आमचे व्हिजन", en: "Our Vision" })}</h3>
                <p className="mt-2 text-primary-foreground/90">
                  {t({
                    mr: "निरोगी कोंबड्या आणि समृद्ध शेतकरी.",
                    en: "Healthy chickens and prosperous farmers.",
                  })}
                </p>
              </div>
            </div>

            <img
              src={farmImg}
              alt="Young desi chickens free ranging"
              loading="lazy"
              className="mt-8 aspect-[16/9] w-full rounded-3xl object-cover shadow-soft"
            />
          </div>
        </div>
      </section>

      <section className="bg-grain py-20">
        <div className="mx-auto max-w-7xl px-4 lg:px-6">
          <SectionHeading title={t({ mr: "आमची वैशिष्ट्ये", en: "Our Features" })} />
          <Features />
        </div>
      </section>

      <section className="py-20">
        <div className="mx-auto max-w-7xl px-4 lg:px-6">
          <AppPromo />
        </div>
      </section>
    </>
  );
}
