import { EbookOffer } from '@/components/agri/EbookOffer';
import { createFileRoute, Link } from '@tanstack/react-router';
import { ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { HeroShowcase } from '@/components/agri/HeroShowcase';
import { DashboardPreview, ServiceCards } from '@/components/agri/DashboardShowcase';
import { SectionTitle, Journey, Founder, FaqList, Plans, DemoCta } from '@/components/agri/Sections';
import { ProductCard } from '@/components/site/ProductCard';
import { Reviews } from '@/components/site/Reviews';
import { approvedReviewsQuery } from '@/lib/reviews.queries';
import { products } from '@/lib/content';
import { text } from '@/lib/agri-content';
import { useT } from '@/lib/i18n';

export const Route = createFileRoute('/')({
  head: () => ({ meta: [
    { title: 'GavRan Farm | गावरान कुक्कुटपालन मार्गदर्शन, लसीकरण वेळापत्रक व स्मार्ट फार्म ॲप (महाराष्ट्र)' },
    { name: 'description', content: 'महाराष्ट्रातील गावरान कुक्कुटपालनासाठी मार्गदर्शन, लसीकरण नियोजन आणि स्मार्ट फार्म ॲप. १५ धड्यांचे ई-बुक ₹75, PRO प्लॅन्स ₹99/महिना व ₹799/वर्ष.' },
    { property: 'og:title', content: 'GavRan Farm | गावरान कुक्कुटपालन मार्गदर्शन, लसीकरण वेळापत्रक व स्मार्ट फार्म ॲप (महाराष्ट्र)' },
    { property: 'og:description', content: 'गावरान कुक्कुटपालन मार्गदर्शन आणि स्मार्ट फार्म व्यवस्थापन. वार्षिक ₹799 प्लॅनसोबत ₹75 चे ई-बुक मोफत.' },
    { property: 'og:type', content: 'website' },
    { property: 'og:url', content: 'https://gavranfarm.lovable.app/' },
    { name: 'twitter:card', content: 'summary_large_image' },
  ], links: [{ rel: 'canonical', href: 'https://gavranfarm.lovable.app/' }] }),
  loader: ({ context }) => context.queryClient.ensureQueryData(approvedReviewsQuery()),
  component: Home,
});

function Home() {
  const t = useT();
  return <>
    <HeroShowcase />
    <DashboardPreview />
    <ServiceCards />
    <section className="border-b border-border bg-background py-12"><div className="agri-wrap"><DemoCta /></div></section>
    <section className="agri-section"><div className="agri-wrap"><SectionTitle kicker={t(text('ज्ञानातून चांगली सुरुवात', 'ज्ञान से अच्छी शुरुआत', 'A BETTER START THROUGH KNOWLEDGE'))} title={t(text('संपूर्ण पोल्ट्री व अ‍ॅप मार्गदर्शिका', 'संपूर्ण पोल्ट्री और ऐप मार्गदर्शिका', 'The complete poultry & app guide'))} description={t(text('सुरुवातीपासून हिशोबापर्यंत १५ सोपी प्रकरणे. विज्ञान, काळजी आणि नोंदींची सांगड.', 'शुरुआत से हिसाब तक 15 सरल अध्याय। विज्ञान, देखभाल और रिकॉर्ड साथ में।', '15 practical chapters, from getting started to accounts. Science, care and good records together.'))} /><div className="grid gap-4 md:grid-cols-3">{[text('सुरुवात आणि पिल्लांची काळजी', 'शुरुआत और चूज़ों की देखभाल', 'Getting started & chick care'), text('खाद्य, लसीकरण आणि बॅच', 'फ़ीड, टीकाकरण और बैच', 'Feed, vaccination & batches'), text('हिशोब आणि अ‍ॅपचा वापर', 'हिसाब और ऐप का इस्तेमाल', 'Accounts & using the app')].map((item, i) => <Link to="/guide" key={item.en} className="flex items-center justify-between gap-3 rounded-lg border border-border bg-card p-5 text-primary"><span><span className="block text-xs text-gold">{i === 0 ? '01–05' : i === 1 ? '06–10' : '11–15'}</span><span className="mt-2 block font-semibold">{t(item)}</span></span><ArrowRight className="size-5 shrink-0" /></Link>)}</div><EbookOffer /><Button asChild variant="link" className="mt-5 px-0"><Link to="/guide">{t(text('सर्व १५ प्रकरणे वाचा', 'सभी 15 अध्याय पढ़ें', 'Read all 15 chapters'))}<ArrowRight /></Link></Button></div></section>
    <section className="agri-section border-y border-border bg-secondary/30"><div className="agri-wrap"><Journey /></div></section>
    <section id="plans" className="agri-section scroll-mt-24 bg-forest"><div className="agri-wrap"><Plans /></div></section>
    <section className="agri-section border-y border-border bg-secondary/30"><div className="agri-wrap"><SectionTitle kicker={t(text('अभ्यासातून प्रत्यक्ष फार्मकडे', 'अध्ययन से वास्तविक फार्म तक', 'FROM RESEARCH TO THE FARM'))} title={t(text('आगामी प्रकल्प — प्रत्यक्ष फार्म उत्पादने', 'आगामी परियोजना — फार्म उत्पाद', 'Upcoming projects — real farm products'))} description={t(text('देशी कोंबड्या, शुद्ध अंडी आणि निरोगी पिल्ले. सर्व उत्पादने लवकरच येत आहेत.', 'देशी मुर्गियाँ, शुद्ध अंडे और स्वस्थ चूज़े। सभी उत्पाद जल्द आएंगे।', 'Desi chickens, pure eggs and healthy chicks. All products are coming soon.'))} /><div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">{products.map((product) => <ProductCard key={product.id} product={product} />)}</div></div></section>
    <section className="agri-section"><div className="agri-wrap"><Founder /></div></section>
    <section className="agri-section border-t border-border bg-secondary/30"><div className="agri-wrap max-w-4xl"><SectionTitle title={t(text('तुमचे प्रश्न. स्पष्ट उत्तरे.', 'आपके सवाल। स्पष्ट जवाब।', 'Your questions. Clear answers.'))} /><FaqList /></div></section>
    <section className="agri-section"><div className="agri-wrap"><Reviews /></div></section>
  </>;
}
