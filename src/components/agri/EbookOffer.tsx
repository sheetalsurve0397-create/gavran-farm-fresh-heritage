import { BookOpen, ArrowUpRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { text } from '@/lib/agri-content';
import { useT } from '@/lib/i18n';
import { EBOOK_PAYMENT_URL, FARM_OFFER } from '@/lib/site';

export function EbookOffer() {
 const t = useT();
 return <div className="my-8 flex flex-wrap items-center justify-between gap-5 border-y border-border bg-secondary/40 px-5 py-6">
 <div><p className="agri-kicker">{t(text('विशेष लाँच ऑफर','विशेष लॉन्च ऑफ़र','SPECIAL LAUNCH OFFER'))}</p><p className="mt-2 text-lg font-semibold text-primary">{t(text('१५ प्रकरणे · 01–05 / 06–10 / 11–15','15 अध्याय · 01–05 / 06–10 / 11–15','15 chapters · 01–05 / 06–10 / 11–15'))}</p><p className="mt-1 text-muted-foreground"><s>₹{FARM_OFFER.ebookOriginal}</s> <span className="ml-2 font-bold text-primary">₹{FARM_OFFER.ebook}</span></p></div>
 <Button asChild variant="gold" size="xl"><a href={EBOOK_PAYMENT_URL} target="_blank" rel="noopener noreferrer"><BookOpen/>{t(text('E-Book खरेदी करा — फक्त ₹७५','E-Book खरीदें — केवल ₹75','Buy E-Book — only ₹75'))}<ArrowUpRight/></a></Button>
 </div>;
}