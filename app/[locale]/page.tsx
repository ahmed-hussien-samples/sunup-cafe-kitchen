import Link from 'next/link';
import type { Locale } from '@/lib/i18n';
import { bakes, hours, reviews, stats, story } from '@/lib/content';
import { MenuTabs } from '@/components/MenuTabs';

const copy = {
  kicker: { en: 'Heliopolis · since 2021', ar: 'مصر الجديدة · من ٢٠٢١' },
  h1a: { en: 'Coffee at seven.', ar: 'قهوة الساعة ٧.' },
  h1b: { en: 'Croissants at half past.', ar: 'وكرواسون الساعة ٧:٣٠.' },
  lead: {
    en: 'A cafe with a real kitchen behind the counter. One roaster, two bakes a day, and shakshuka until two in the afternoon.',
    ar: 'كافيه وراه مطبخ حقيقي. محمصة واحدة، خبز مرتين في اليوم، وشكشوكة لحد ٢ الضهر.',
  },
  cta: { en: 'Reserve a table', ar: 'احجز ترابيزة' },
  cta2: { en: 'See the menu', ar: 'شوف المنيو' },
  bakesLabel: { en: 'Today', ar: 'النهاردة' },
  bakesTitle: { en: 'What comes out of the oven', ar: 'اللي بيخرج من الفرن' },
  bakesLead: { en: 'Everything on the counter was made in the room behind it. Nothing is bought in and reheated.', ar: 'كل حاجة على الكاونتر اتعملت في الأوضة اللي وراه. مفيش حاجة بتتشترى وتتسخن.' },
  menuLabel: { en: 'Menu', ar: 'المنيو' },
  menuTitle: { en: 'Short menu, fixed prices', ar: 'منيو قصير، أسعار ثابتة' },
  menuLead: { en: 'Fourteen things. Prices include tax, and the service is not added to the bill.', ar: '١٤ حاجة. الأسعار شاملة الضريبة، والخدمة مش بتتضاف على الفاتورة.' },
  fullMenu: { en: 'Full menu', ar: 'المنيو كامل' },
  storyLabel: { en: 'The kitchen', ar: 'المطبخ' },
  storyTitle: { en: 'Half the room is not for sitting', ar: 'نص المكان مش للقعاد' },
  hoursLabel: { en: 'Hours', ar: 'المواعيد' },
  reviewsLabel: { en: 'Regulars', ar: 'الناس' },
  reviewsTitle: { en: 'Three things people say', ar: 'تلات حاجات بيقولوها' },
  ctaTitle: { en: 'Tables are not held past fifteen minutes.', ar: 'الترابيزة بتتحفظ ١٥ دقيقة بعد الموعد.' },
  ctaLead: { en: 'Book ahead for four or more, walk in for one or two. The counter seats are always first come.', ar: 'احجز لو ٤ أو أكتر، وادخل من غير ميعاد لو واحد أو اتنين. كراسي الكاونتر دايماً للي يسبق.' },
};

export default async function HomePage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = (await params) as { locale: Locale };
  const l = (key: keyof typeof copy) => copy[key][locale];

  return (
    <>
      <section className="hero">
        <img src="/img/interior.jpg" alt="" />
        <div className="hero-inner">
          <div className="wrap">
            <p className="kicker" style={{ color: '#ffb59f' }}>{l('kicker')}</p>
            <h1>
              {l('h1a')}
              <br />
              {l('h1b')}
            </h1>
            <p>{l('lead')}</p>
            <div className="hero-actions">
              <Link className="btn" href={`/${locale}/visit`}>{l('cta')}</Link>
              <Link className="btn btn--line" href={`/${locale}/menu`}>{l('cta2')}</Link>
            </div>
          </div>
        </div>
      </section>

      <section className="section" style={{ paddingBottom: 0 }}>
        <div className="wrap">
          <div className="strip">
            {hours.map((row) => (
              <div key={row.day.en} className="cell">
                <h4>{row.day[locale]}</h4>
                <p dir="ltr">{row.time[locale]}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <div className="head">
            <div>
              <p className="kicker">{l('bakesLabel')}</p>
              <h2>{l('bakesTitle')}</h2>
              <p>{l('bakesLead')}</p>
            </div>
          </div>
          <div className="bakes">
            {bakes.map((bake) => (
              <article key={bake.title.en} className="bake">
                <img src={bake.image} alt="" />
                <h3>{bake.title[locale]}</h3>
                <p>{bake.body[locale]}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section section--paper">
        <div className="wrap">
          <div className="head">
            <div>
              <p className="kicker">{l('menuLabel')}</p>
              <h2>{l('menuTitle')}</h2>
              <p>{l('menuLead')}</p>
            </div>
            <Link className="btn btn--line" href={`/${locale}/menu`}>{l('fullMenu')}</Link>
          </div>
          <MenuTabs locale={locale} />
        </div>
      </section>

      <section className="section">
        <div className="wrap split">
          <img src="/img/display.jpg" alt="" />
          <div className="body">
            <p className="kicker">{l('storyLabel')}</p>
            <h2>{l('storyTitle')}</h2>
            {story.map((item) => (
              <div key={item.title.en} className="fact">
                <h3>{item.title[locale]}</h3>
                <p>{item.body[locale]}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section section--espresso">
        <div className="wrap">
          <div className="head">
            <div>
              <p className="kicker" style={{ color: '#ffb59f' }}>{l('reviewsLabel')}</p>
              <h2>{l('reviewsTitle')}</h2>
            </div>
          </div>
          <div className="reviews">
            {reviews.map((review) => (
              <blockquote key={review.name}>
                <p>{review.quote[locale]}</p>
                <footer>{review.name}</footer>
              </blockquote>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <div className="cta">
            <div>
              <h2>{l('ctaTitle')}</h2>
              <p style={{ marginTop: '0.5rem', maxWidth: '44ch' }}>{l('ctaLead')}</p>
            </div>
            <Link className="btn" href={`/${locale}/visit`}>{l('cta')}</Link>
          </div>
        </div>
      </section>
    </>
  );
}
