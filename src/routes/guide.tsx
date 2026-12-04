import { EbookOffer } from '@/components/agri/EbookOffer';
import { createFileRoute } from '@tanstack/react-router';
import { SectionTitle } from '@/components/agri/Sections';
import { chapters, text, pageHead } from '@/lib/agri-content';
import { useT } from '@/lib/i18n';
import chapterOneImage from '@/assets/guide-chapter-1-desi-breeds.png.asset.json';
import chapterTwoImage from '@/assets/guide-chapter-2-incubator.png.asset.json';

const chapterImages = [chapterOneImage, chapterTwoImage] as const;

export const Route = createFileRoute('/guide')({
  head: () => pageHead('Poultry & App Guide', 'A 15-chapter Marathi guide to desi poultry farming and using the GavRan Farm app.'),
  component: Guide,
});

function Guide() {
  const t = useT();
  return <section className="agri-section">
    <div className="agri-wrap max-w-4xl">
      <SectionTitle kicker={t(text('मार्गदर्शिका', 'मार्गदर्शिका', 'USER GUIDE'))} title={t(text('संपूर्ण पोल्ट्री व अ‍ॅप मार्गदर्शिका', 'संपूर्ण पोल्ट्री और ऐप मार्गदर्शिका', 'The complete poultry & app guide'))} />
      <EbookOffer />
      <div className="mb-6 flex flex-wrap gap-4 text-sm text-primary">
        {['01–05', '06–10', '11–15'].map((label, index) => <a href={`#chapter-${index * 5 + 1}`} key={label} className="underline underline-offset-4">{label}</a>)}
      </div>
      <div className="space-y-5">
        {chapters.map((chapter, index) => <article key={chapter.title.en} id={`chapter-${index + 1}`} className="rounded-lg border border-border bg-card p-4 md:p-6">
          <p className="text-xs font-bold text-gold">{String(index + 1).padStart(2, '0')}</p>
          <h2 className="mt-1 text-2xl text-primary">{t(chapter.title)}</h2>
          {index < 2 && <img
            src={chapterImages[index]?.url ?? chapterOneImage.url}
            alt={t(chapter.title)}
            width="1672"
            height="941"
            loading="lazy"
            className="mt-4 h-auto w-full rounded-lg border border-border"
          />}
          <p className="mt-3 text-muted-foreground">{t(chapter.intro)}</p>
          <ul className="mt-4 list-disc space-y-1 pl-5">{chapter.points.map((point) => <li key={point.en}>{t(point)}</li>)}</ul>
          <p className="mt-4 rounded bg-secondary/60 p-3 text-sm font-semibold text-primary">{t(chapter.task)}</p>
        </article>)}
      </div>
    </div>
  </section>;
}
