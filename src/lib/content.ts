import type { T } from "./i18n";
import hens from "@/assets/product-desi-hens.jpg";
import eggs from "@/assets/product-desi-eggs.jpg";
import chicks1 from "@/assets/product-chicks-1day.jpg";
import chicks15 from "@/assets/product-chicks-15day.jpg";
import chicks30 from "@/assets/product-chicks-1month.jpg";

export const nav: { to: "/" | "/about" | "/products" | "/demo" | "/contact"; label: T }[] = [
  { to: "/", label: { mr: "मुख्यपृष्ठ", en: "Home" } },
  { to: "/about", label: { mr: "आमच्याबद्दल", en: "About Us" } },
  { to: "/products", label: { mr: "उत्पादने", en: "Products" } },
  { to: "/demo", label: { mr: "डेमो डॅशबोर्ड", en: "App Demo" } },
  { to: "/contact", label: { mr: "संपर्क", en: "Contact" } },
];

export const ui = {
  tagline: { mr: "देशी • ताजे • निरोगी", en: "Desi • Fresh • Healthy" },
  farmLogin: { mr: "फार्म लॉगिन", en: "Farm Login" },
  whatsappEnquiry: { mr: "WhatsApp वर चौकशी", en: "Enquire on WhatsApp" },
  comingSoon: { mr: "लवकरच येत आहे", en: "Coming Soon" },
  moreInfo: { mr: "अधिक माहिती / WhatsApp चौकशी", en: "More Info / WhatsApp Enquiry" },
  viewProducts: { mr: "उत्पादने पहा", en: "View Products" },
  viewDemo: { mr: "डेमो डॅशबोर्ड पहा", en: "View Demo Dashboard" },
  address: { mr: "वाडीकोतवडे, ता. पाटण, जि. सातारा.", en: "Wadikotawade, Tal. Patan, Dist. Satara." },
  footerSlogan: {
    mr: "निरोगी कोंबड्या... समृद्ध शेतकरी...",
    en: "Healthy Chicken... Happy Life...",
  },
};

export const hero = {
  title: { mr: "शुद्ध आणि नैसर्गिक गावरान कुक्कुटपालन", en: "Pure & Natural Gavran Poultry Farming" },
  subtitle: { mr: "मातीचा सुगंध... देशीपणाचा अस्सल आनंद!", en: "The scent of the soil... the true joy of desi!" },
  body: {
    mr: "वाडीकोतवडे, ता. पाटण, जि. सातारा येथील आमच्या नैसर्गिक फार्मवर लवकरच उपलब्ध होत आहेत अस्सल देशी कोंबड्या, शुद्ध अंडी आणि निरोगी पिल्ले.",
    en: "Authentic desi chickens, pure eggs and healthy chicks are coming soon from our natural farm at Wadikotawade, Tal. Patan, Dist. Satara.",
  },
};

export type Product = { id: string; image: string; name: T; desc: T };

export const products: Product[] = [
  {
    id: "desi-hens",
    image: hens,
    name: { mr: "देशी कोंबड्या", en: "Desi Chickens" },
    desc: {
      mr: "पूर्ण वाढ झालेल्या अस्सल देशी कोंबड्या व कोंबडे",
      en: "Fully grown authentic desi hens and roosters",
    },
  },
  {
    id: "desi-eggs",
    image: eggs,
    name: { mr: "शुद्ध देशी अंडी", en: "Pure Desi Eggs" },
    desc: {
      mr: "ताजी व पौष्टिक देशी अंडी - ६ व १२ चा बॉक्स",
      en: "Fresh, nutritious desi eggs - boxes of 6 & 12",
    },
  },
  {
    id: "chicks-1-day",
    image: chicks1,
    name: { mr: "१ दिवसाची पिल्ले", en: "1-Day-Old Chicks" },
    desc: {
      mr: "निरोगी व चांगली पिल्ले - नवीन सुरुवातीसाठी",
      en: "Healthy, quality chicks - for a fresh start",
    },
  },
  {
    id: "chicks-15-day",
    image: chicks15,
    name: { mr: "१५ दिवसांची पिल्ले", en: "15-Day-Old Chicks" },
    desc: {
      mr: "उत्तम वाढीसाठी लसीकरण झालेली पिल्ले",
      en: "Vaccinated chicks for better growth",
    },
  },
  {
    id: "chicks-1-month",
    image: chicks30,
    name: { mr: "१ महिन्याची पिल्ले", en: "1-Month-Old Chicks" },
    desc: {
      mr: "शेतासाठी व मुक्त संचारासाठी तयार पिल्ले",
      en: "Chicks ready for the farm and free-range life",
    },
  },
];

export const features: { icon: "leaf" | "shield" | "sun" | "heart"; title: T; desc: T }[] = [
  {
    icon: "leaf",
    title: { mr: "१००% देशी आणि नैसर्गिक", en: "100% Desi & Natural" },
    desc: { mr: "अस्सल गावरान जाती, नैसर्गिक खाद्य.", en: "Authentic native breeds, natural feed." },
  },
  {
    icon: "shield",
    title: { mr: "रोगप्रतिकारक आणि निरोगी", en: "Strong Immunity & Healthy" },
    desc: { mr: "योग्य लसीकरण आणि काळजीपूर्वक संगोपन.", en: "Proper vaccination and careful rearing." },
  },
  {
    icon: "sun",
    title: { mr: "मुक्त संचारात वाढलेले", en: "Free Range Raised" },
    desc: { mr: "मोकळ्या शेतात, सूर्यप्रकाशात वाढ.", en: "Raised in open fields, under the sun." },
  },
  {
    icon: "heart",
    title: { mr: "ग्राहक समाधान आमची प्राथमिकता", en: "Customer Satisfaction First" },
    desc: { mr: "प्रामाणिक सेवा आणि थेट संपर्क.", en: "Honest service and direct contact." },
  },
];

export const about = {
  title: { mr: "आमची कहाणी व व्हिजन", en: "Our Story & Vision" },
  story: {
    mr: "वाडीकोतवडे, ता. पाटण, जि. सातारा येथे आम्ही देशी पद्धतीने, मुक्त संचार पद्धतीने कोंबड्यांचे संगोपन करत आहोत. निरोगी कोंबड्या आणि समृद्ध शेतकरी हेच आमचे व्हिजन आहे.",
    en: "At Wadikotawade, Tal. Patan, Dist. Satara, we raise chickens the desi way, in a free-range system. Healthy chickens and prosperous farmers — that is our vision.",
  },
};

export const appPromo = {
  title: { mr: "GavranFarm स्मार्ट अ‍ॅप", en: "GavranFarm Smart App" },
  body: {
    mr: "शेतकऱ्यांसाठी अंडी उत्पादन, खाद्य साठा आणि बॅच व्यवस्थापनाचे स्मार्ट अ‍ॅप.",
    en: "A smart app for farmers to manage egg production, feed stock and batches.",
  },
  points: [
    { mr: "रोजचे अंडी उत्पादन", en: "Daily egg production" },
    { mr: "खाद्य साठा व खर्च", en: "Feed stock & costs" },
    { mr: "बॅच व लसीकरण नोंदी", en: "Batch & vaccination records" },
  ] as T[],
};
