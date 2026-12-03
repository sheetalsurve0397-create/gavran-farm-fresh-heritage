import { Link } from '@tanstack/react-router';
import { ArrowUpRight, BookOpen, Check, Egg, LayoutDashboard, Package, Sprout, Users } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { LivePreview } from './Sections';
import { text } from '@/lib/agri-content';
import { useLang, useT } from '@/lib/i18n';
import { EBOOK_PAYMENT_URL, FARM_OFFER } from '@/lib/site';
import hens from '@/assets/product-desi-hens.jpg';

export function HeroShowcase() {
 const t=useT(); const {lang}=useLang();
 const navigation=[{icon:LayoutDashboard,label:text('आढावा','अवलोकन','Overview')},{icon:Users,label:text('बॅच','बैच','Batches')},{icon:Egg,label:text('अंडी','अंडे','Eggs')},{icon:Package,label:text('खाद्य','फ़ीड','Feed')}];
 return <section className="premium-hero bg-forest text-forest-foreground">
  <div className="agri-wrap pb-12 pt-10 md:pb-16 md:pt-14">
   <div className="mx-auto max-w-3xl text-center">
    <p className="inline-flex items-center gap-2 text-sm font-semibold text-gold"><Sprout className="size-4"/>{t(text('अभ्यास • तंत्रज्ञान • अस्सल गावरान','अध्ययन • तकनीक • असली देशी','RESEARCH • TECHNOLOGY • AUTHENTIC DESI'))}</p>
    <p className="mt-4 text-lg font-semibold">GavRan Farm</p>
    <h1 className="mt-2 text-4xl leading-tight md:text-5xl">{lang==='mr'?<>गावरान कुक्कुटपालनाचा <em className="font-accent text-gold">आधुनिक</em> आणि पारदर्शक प्रवास.</>:lang==='hi'?<>देशी कुक्कुटपालन की <em className="font-accent text-gold">आधुनिक</em> और पारदर्शी यात्रा।</>:<>An honest, <em className="font-accent text-gold">modern</em> journey in desi poultry.</>}</h1>
    <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-forest-foreground/75 md:text-lg">{t(text('प्रत्यक्ष जमिनीवरील कुक्कुटपालन अभ्यास आणि सोपे मराठी फार्म मॅनेजमेंट अ‍ॅप. रोजच्या नोंदींपासून योग्य निर्णयापर्यंत — मातीशी जोडलेले तंत्रज्ञान.','ज़मीनी पोल्ट्री अध्ययन और सरल फार्म मैनेजमेंट ऐप। रोज के रिकॉर्ड से सही निर्णय तक — मिट्टी से जुड़ी तकनीक।','Ground-level poultry research meets a simple Marathi farm management app. From daily records to informed decisions — technology rooted in the soil.'))}</p>
    <div className="mt-6 flex flex-wrap justify-center gap-3"><Button asChild variant="gold" size="xl"><Link to="/demo">{t(text('मोफत डेमो अनुभवा','मुफ़्त डेमो आज़माएं','Experience the free demo'))}<ArrowUpRight/></Link></Button><Button asChild variant="pineOutline" size="xl"><Link to="/guide"><BookOpen/>{t(text('मार्गदर्शिका वाचा','मार्गदर्शिका पढ़ें','Read the guide'))}</Link></Button></div>
    <div className="mt-5 flex flex-wrap justify-center gap-x-6 gap-y-2 text-sm text-forest-foreground/80">{[text('प्रत्यक्ष जमिनीवरील अभ्यास','ज़मीनी अध्ययन','Ground-level research'),text('सोपे मराठी अॅप','सरल मराठी ऐप','Simple Marathi app'),text('मोबाईल व डेस्कटॉप सपोर्ट','मोबाइल और डेस्कटॉप सपोर्ट','Mobile & desktop support')].map(item=><span key={item.en} className="flex items-center gap-1.5"><Check className="size-4 text-gold"/>{t(item)}</span>)}</div>
   </div>
   <div className="hero-showcase relative mx-auto mt-9 max-w-4xl">
    <div className="browser-frame overflow-hidden rounded-xl border border-forest-foreground/20 bg-card text-card-foreground shadow-lift">
     <div className="flex items-center gap-2 border-b border-border bg-muted px-4 py-3"><div className="flex gap-1.5" aria-hidden="true"><span className="size-2 rounded-full bg-muted-foreground/50"/><span className="size-2 rounded-full bg-gold/70"/><span className="size-2 rounded-full bg-primary/60"/></div><span className="mx-auto text-xs text-muted-foreground">GavRan Farm · {t(text('स्मार्ट डॅशबोर्ड','स्मार्ट डैशबोर्ड','Smart Dashboard'))}</span><LayoutDashboard className="size-3.5 text-muted-foreground"/></div>
     <div className="grid md:grid-cols-[150px_1fr]"><aside className="hidden bg-forest p-5 text-forest-foreground md:block"><img src="/gavranfarm-logo.jpg" alt="" width="40" height="40" className="size-10 rounded-full"/><p className="mt-3 font-bold">GavRan Farm</p><div className="mt-7 space-y-5 text-sm">{navigation.map(item=><p key={item.label.en} className="flex items-center gap-2 text-forest-foreground/80"><item.icon className="size-4"/>{t(item.label)}</p>)}</div></aside><div className="hero-dashboard p-3 md:p-5"><LivePreview/></div></div>
    </div>
    <a href={EBOOK_PAYMENT_URL} target="_blank" rel="noopener noreferrer" className="ebook-cover group absolute -bottom-6 -right-6 block w-48 overflow-hidden rounded-lg border border-gold/60 bg-forest text-forest-foreground shadow-lift md:w-52" aria-label={t(text('E-Book खरेदी करा — ₹७५','E-Book खरीदें — ₹75','Buy E-Book — ₹75'))}>
     <div className="border-l-8 border-gold/40 p-4"><p className="text-xs font-semibold text-gold">GavRan Farm</p><p className="mt-3 font-accent text-lg font-bold leading-snug">{t(text('संपूर्ण गावरान पोल्ट्री व अॅप मार्गदर्शिका','संपूर्ण देशी पोल्ट्री और ऐप मार्गदर्शिका','The complete desi poultry & app guide'))}</p><img src={hens} alt={t(text('देशी कोंबड्या','देशी मुर्गियाँ','Desi hens'))} className="mt-3 aspect-[16/9] w-full rounded object-cover"/><div className="mt-3 flex items-center justify-between"><span className="text-sm font-bold text-gold">₹{FARM_OFFER.ebook} PDF</span><ArrowUpRight className="size-4 transition-transform group-hover:translate-x-0.5"/></div><p className="mt-1 text-xs text-forest-foreground/65">{t(text('१५ प्रकरणे','15 अध्याय','15 chapters'))}</p></div>
    </a>
   </div>
  </div>
 </section>;
}