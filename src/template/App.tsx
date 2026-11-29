import { Clock, MapPin, Phone, Leaf, CalendarCheck, ArrowRight, Mail } from "lucide-react";
import { Header, Footer, Section, Heading, SampleBanner, Credits } from "../kit/layout";
import { Photo, Gallery, Testimonials, SampleForm } from "../kit/blocks";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../kit/ui/tabs";
import { Badge } from "../kit/ui/badge";
import { Button } from "../kit/ui/button";
import { useLang, type L } from "../kit/i18n";
import { Logo, Mark } from "./Logo";
import { nav, categories, testimonials, hours } from "./content";

const img = (key: string, en: string, ar: string) => ({ src: `./img/${key}.jpg`, alt: { en, ar } });
const pics = {
  hero: img("interior", "Bright café interior with wooden tables", "داخل مقهى مشرق بطاولات خشبية"),
  story: img("interior2", "Café counter and seating", "كاونتر المقهى وأماكن الجلوس"),
  latte: img("latte", "Latte with a leaf pattern in a dark cup", "لاتيه برسمة ورقة في كوب داكن"),
  pair: img("coffee-pair", "Latte and black coffee seen from above", "لاتيه وقهوة سوداء من الأعلى"),
  pistachio: img("pistachio", "Pistachio croissant on a plate", "كرواسون فستق في طبق"),
  croissant: img("croissant", "Golden butter croissants", "كرواسون ذهبي بالزبدة"),
  display: img("display", "Pastry and food display case", "فاترينة المعجنات والأطعمة"),
};

export default function App() {
  const { t, n, u } = useLang();
  return (
    <div id="top">
      <SampleBanner />
      <Header logo={<Logo />} nav={nav} cta={{ label: { en: "Reserve a table", ar: "احجز طاولة" }, href: "#reserve" }} />

      {/* Hero */}
      <Section className="pt-10 sm:pt-16">
        <div className="grid items-center gap-10 lg:grid-cols-2">
          <div>
            <Badge variant="accent" className="mb-4">{t({ en: "Open daily from 7 a.m.", ar: "مفتوح يوميًا من 7 صباحًا" })}</Badge>
            <h1 className="font-display text-4xl font-bold leading-[1.1] sm:text-6xl">
              {t({ en: "Good mornings start here. So do good evenings.", ar: "الصباح الجميل يبدأ هنا. وكذلك المساء." })}
            </h1>
            <p className="mt-5 max-w-lg text-lg text-muted-foreground">
              {t({ en: "Coffee roasted weekly, pastry baked at dawn, and a kitchen that stays open for dinner. A neighbourhood café with room for you.", ar: "قهوة محمصة أسبوعيًا ومخبوزات تُخبز عند الفجر ومطبخ يبقى مفتوحًا للعشاء. مقهى حي له مكان لك." })}
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <Button asChild size="lg"><a href="#menu">{t({ en: "See the menu", ar: "شاهد القائمة" })} <ArrowRight className="h-4 w-4 rtl:rotate-180" /></a></Button>
              <Button asChild size="lg" variant="outline"><a href="#reserve">{t({ en: "Book a table", ar: "احجز طاولة" })}</a></Button>
            </div>
          </div>
          <div className="relative mx-auto w-full max-w-md lg:max-w-none">
            <div className="aspect-[4/5] sm:aspect-[5/6]"><Photo img={pics.hero} shape="arch" priority /></div>
            <div className="absolute -bottom-4 start-0 flex items-center gap-3 rounded-lg bg-accent px-4 py-3 text-accent-foreground sm:-start-4">
              <Mark className="h-8 w-8" />
              <div className="text-sm font-bold leading-tight">{t({ en: "Roasted weekly", ar: "تحميص أسبوعي" })}<br /><span className="font-medium">{t({ en: "Baked daily", ar: "خَبز يومي" })}</span></div>
            </div>
          </div>
        </div>
      </Section>

      {/* Info strip */}
      <Section tone="inverse" className="py-8 sm:py-8">
        <div className="grid gap-5 sm:grid-cols-3">
          {[
            { i: <Clock className="h-5 w-5" />, a: { en: "Open today", ar: "مفتوح اليوم" }, b: { en: "7:00 am to 11:00 pm", ar: "7:00 ص إلى 11:00 م" } },
            { i: <MapPin className="h-5 w-5" />, a: { en: "Find us", ar: "عنواننا" }, b: { en: "12 Sample Street, Alexandria", ar: "12 شارع العينة، الإسكندرية" } },
            { i: <Phone className="h-5 w-5" />, a: { en: "Call", ar: "اتصل" }, b: { en: "+20 100 000 0000", ar: "+20 100 000 0000" } },
          ].map((x, i) => (
            <div key={i} className="flex items-center gap-3">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-primary text-primary-foreground">{x.i}</span>
              <div><div className="text-xs font-bold uppercase tracking-wider opacity-70">{t(x.a)}</div><div className="font-semibold" dir="auto">{t(x.b)}</div></div>
            </div>
          ))}
        </div>
      </Section>

      {/* Story */}
      <Section id="story">
        <div className="grid items-center gap-10 lg:grid-cols-2">
          <div className="order-2 grid grid-cols-2 gap-3 lg:order-1">
            <div className="aspect-[3/4]"><Photo img={pics.story} shape="arch" /></div>
            <div className="mt-10 aspect-[3/4]"><Photo img={pics.latte} shape="arch" /></div>
          </div>
          <div className="order-1 lg:order-2">
            <Heading eyebrow={{ en: "Our story", ar: "قصتنا" }} title={{ en: "A small place built around the first coffee of the day", ar: "مكان صغير بُني حول أول فنجان قهوة في اليوم" }} />
            <p className="-mt-6 mb-4 text-lg text-muted-foreground sm:-mt-8">
              {t({ en: "Sunup opened as a four-table counter. We kept the idea: simple food, honest prices, and staff who learn your order. The kitchen grew, the table count did not.", ar: "بدأ شروق كاونتر صغير بأربع طاولات. وحافظنا على الفكرة: طعام بسيط وأسعار صادقة وفريق يتعلم طلبك. كبر المطبخ ولم يزد عدد الطاولات." })}
            </p>
            <ul className="space-y-2 text-sm font-semibold">
              {[{ en: "Beans from small farms, roasted every week", ar: "حبوب من مزارع صغيرة تُحمَّص كل أسبوع" }, { en: "Vegetarian options on every menu section", ar: "خيارات نباتية في كل أقسام القائمة" }, { en: "Fresh bread and pastry out of the oven by 6 a.m.", ar: "خبز ومعجنات طازجة من الفرن قبل السادسة صباحًا" }].map((x, i) => (
                <li key={i} className="flex gap-2"><Leaf className="mt-0.5 h-4 w-4 shrink-0 text-primary" />{t(x)}</li>
              ))}
            </ul>
          </div>
        </div>
      </Section>

      {/* Menu */}
      <Section id="menu" tone="muted">
        <Heading center eyebrow={{ en: "Menu", ar: "القائمة" }} title={{ en: "Pick a time of day", ar: "اختر وقت اليوم" }} intro={{ en: "Prices in Egyptian pounds. Sample menu.", ar: "الأسعار بالجنيه المصري. قائمة تجريبية." }} />
        <Tabs defaultValue="coffee">
          <TabsList className="mb-8 justify-center">
            {categories.map((c) => <TabsTrigger key={c.id} value={c.id}>{t(c.label)}</TabsTrigger>)}
          </TabsList>
          {categories.map((c) => (
            <TabsContent key={c.id} value={c.id} className="mx-auto max-w-3xl">
              <ul className="divide-y divide-border rounded-lg border border-border bg-card">
                {c.items.map((d, i) => (
                  <li key={i} className="flex items-start justify-between gap-4 p-4 sm:p-5">
                    <div>
                      <div className="flex items-center gap-2 font-display text-lg font-semibold">
                        {t(d.name)}
                        {d.veg && <Badge variant="secondary" className="font-sans">{t({ en: "Veg", ar: "نباتي" })}</Badge>}
                      </div>
                      <p className="mt-1 text-sm text-muted-foreground">{t(d.text)}</p>
                    </div>
                    <div className="shrink-0 font-bold text-primary">{n(d.price)} {t({ en: "EGP", ar: "ج.م" })}</div>
                  </li>
                ))}
              </ul>
            </TabsContent>
          ))}
        </Tabs>
      </Section>

      {/* Gallery */}
      <Section id="gallery">
        <Heading eyebrow={{ en: "Gallery", ar: "الصور" }} title={{ en: "From the counter", ar: "من خلف الكاونتر" }} />
        <Gallery items={[pics.pistachio, pics.pair, pics.croissant, pics.display]} />
      </Section>

      {/* Testimonials */}
      <Section tone="primary">
        <Heading eyebrow={{ en: "Guests", ar: "ضيوفنا" }} title={{ en: "What people say", ar: "ماذا يقول الناس" }} />
        <div className="text-foreground"><Testimonials items={testimonials} /></div>
      </Section>

      {/* Reserve */}
      <Section id="reserve">
        <div className="grid gap-10 lg:grid-cols-2">
          <div>
            <Heading eyebrow={{ en: "Reservations", ar: "الحجز" }} title={{ en: "Book a table", ar: "احجز طاولة" }} intro={{ en: "Groups of 8 or more, please call. Tables are held for 15 minutes.", ar: "للمجموعات من 8 أشخاص فأكثر يرجى الاتصال. تُحجز الطاولة لمدة 15 دقيقة." }} />
            <div className="flex items-center gap-3 text-sm font-semibold"><CalendarCheck className="h-5 w-5 text-primary" />{t({ en: "Confirmation by phone or message", ar: "التأكيد بالهاتف أو بالرسائل" })}</div>
          </div>
          <SampleForm
            submit={{ en: "Request a table", ar: "اطلب حجزًا" }}
            fields={[
              { name: "name", label: { en: "Name", ar: "الاسم" }, required: true },
              { name: "phone", label: { en: "Phone", ar: "الهاتف" }, type: "tel", half: true },
              { name: "date", label: { en: "Date", ar: "التاريخ" }, type: "date", half: true },
              { name: "time", label: { en: "Time", ar: "الوقت" }, type: "time", half: true },
              { name: "guests", label: { en: "Guests", ar: "عدد الأشخاص" }, type: "number", half: true },
              { name: "note", label: { en: "Notes", ar: "ملاحظات" }, type: "textarea" },
            ]}
          />
        </div>
      </Section>

      {/* Visit */}
      <Section id="visit" tone="muted">
        <div className="grid gap-8 md:grid-cols-2">
          <div>
            <Heading eyebrow={{ en: "Visit", ar: "زورنا" }} title={{ en: "Hours and location", ar: "المواعيد والعنوان" }} />
            <ul className="divide-y divide-border rounded-lg border border-border bg-card">
              {hours.map((h, i) => (
                <li key={i} className="flex justify-between gap-4 p-4 text-sm"><span className="font-semibold">{t(h.day)}</span><span>{t(h.time)}</span></li>
              ))}
            </ul>
            <ul className="mt-5 space-y-2 text-sm">
              <li className="flex gap-2"><MapPin className="h-4 w-4 text-primary" />{t({ en: "12 Sample Street, Alexandria (fictional address)", ar: "12 شارع العينة، الإسكندرية (عنوان وهمي)" })}</li>
              <li className="flex gap-2"><Mail className="h-4 w-4 text-primary" /><span dir="ltr">hello@example.com</span></li>
            </ul>
          </div>
          <div className="flex min-h-[260px] items-center justify-center rounded-lg border-2 border-dashed border-foreground/40 bg-secondary p-6 text-center">
            <div><Mark className="mx-auto mb-3 h-12 w-12" /><p className="font-display text-lg font-semibold">{t({ en: "Map goes here", ar: "الخريطة هنا" })}</p><p className="mt-1 text-sm text-muted-foreground">{t({ en: "Embed the client's real map on delivery.", ar: "تُضاف خريطة العميل الحقيقية عند التسليم." })}</p></div>
          </div>
        </div>
      </Section>

      <Credits />
      <Footer
        logo={<Logo />}
        tagline={{ en: "Coffee, bakery and dinner in one warm room.", ar: "قهوة ومخبوزات وعشاء في مكان واحد دافئ." }}
        columns={[
          { title: { en: "Hours", ar: "المواعيد" }, items: hours.map((h) => ({ en: `${h.day.en}: ${h.time.en}`, ar: `${h.day.ar}: ${h.time.ar}` })) },
          { title: { en: "Contact", ar: "تواصل" }, items: [{ en: "hello@example.com", ar: "hello@example.com" }, { en: "+20 100 000 0000", ar: "+20 100 000 0000" }] },
          { title: { en: "Follow", ar: "تابعنا" }, items: [{ en: "@sunup.sample", ar: "@sunup.sample" }] },
        ]}
      />
    </div>
  );
}
