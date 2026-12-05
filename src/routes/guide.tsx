import { EbookOffer } from '@/components/agri/EbookOffer';
import { createFileRoute } from '@tanstack/react-router';
import { Lock } from 'lucide-react';
import { SectionTitle } from '@/components/agri/Sections';
import { chapters, text, pageHead } from '@/lib/agri-content';
import { useT } from '@/lib/i18n';
import chapterOneImage from '@/assets/guide-chapter-1-desi-breeds.png.asset.json';

export const Route = createFileRoute('/guide')({
  head: () => pageHead('Poultry & App Guide', 'A 15-chapter Marathi guide to desi poultry farming and using the GavRan Farm app.'),
  component: Guide,
});

function Guide() {
  const t = useT();
  return <section className="agri-section">
    <div className="agri-wrap max-w-4xl">
      <SectionTitle kicker={t(text('मार्गदर्शिका झलक', 'मार्गदर्शिका झलक', 'GUIDE PREVIEW'))} title={t(text('संपूर्ण पोल्ट्री व ॲप मार्गदर्शिका', 'संपूर्ण पोल्ट्री और ऐप मार्गदर्शिका', 'The complete poultry & app guide'))} />
      <EbookOffer />
      <div className="mb-6 flex flex-wrap gap-4 text-sm text-primary">
        {['01–05', '06–10', '11–15'].map((label, index) => <a href={`#chapter-${index * 5 + 1}`} key={label} className="underline underline-offset-4">{label}</a>)}
      </div>
      <div className="space-y-5">
        {chapters.map((chapter, index) => {
          const isFreeSample = index === 0;
          return <article key={chapter.title.en} id={`chapter-${index + 1}`} className="rounded-lg border border-border bg-card p-4 md:p-6">
            <div className="flex items-center justify-between gap-3">
              <p className="text-xs font-bold text-gold">{String(index + 1).padStart(2, '0')} {isFreeSample ? `· ${t(text('मोफत झलक', 'मुफ़्त झलक', 'Free Sample'))}` : ''}</p>
              {!isFreeSample && <span className="inline-flex items-center gap-1 rounded-full bg-gold/15 px-3 py-1 text-xs font-bold text-primary"><Lock className="size-3.5 text-gold" />{t(text('ई-बुक खरेदी केल्यावर उघडेल', 'ई-बुक खरीदने पर खुलेगा', 'Locked · Purchase E-book'))}</span>}
            </div>
            <h2 className="mt-1 text-2xl text-primary">{t(chapter.title)}</h2>
            {isFreeSample ? <>
              <img
                src={chapterOneImage.url}
                alt={t(chapter.title)}
                width="1672"
                height="941"
                loading="lazy"
                className="mt-4 h-auto w-full rounded-lg border border-border"
              />
              <p className="mt-3 text-muted-foreground">{t(chapter.intro)}</p>
              <ul className="mt-4 list-disc space-y-1 pl-5">{chapter.points.map((point) => <li key={point.en}>{t(point)}</li>)}</ul>
              <p className="mt-4 rounded bg-secondary/60 p-3 text-sm font-semibold text-primary">{t(chapter.task)}</p>
            </> : <p className="mt-3 text-sm text-muted-foreground">{t(text('हे प्रकरण वाचण्यासाठी वरील बटणावरून संपूर्ण १५ प्रकरणांचे ई-बुक (₹७५) खरेदी करा किंवा वार्षिक प्लॅन (₹७९९) घ्या.', 'यह अध्याय पढ़ने के लिए ऊपर दिए गए बटन से संपूर्ण 15 अध्यायों की ई-बुक (₹75) खरीदें।', 'Purchase the full 15-chapter E-book (₹75) above to unlock and read this chapter.'))}</p>}
          </article>;
        })}
      </div>
    </div>
  </section>;
}
