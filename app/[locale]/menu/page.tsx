import Link from 'next/link';
import type { Locale } from '@/lib/i18n';
import { categories, menu } from '@/lib/content';

export function generateStaticParams() {
  return [{ locale: 'en' }, { locale: 'ar' }];
}

export default async function MenuPage({ params }: { params: Promise<{ locale: Locale }> }) {
  const { locale } = (await params) as { locale: Locale };
  const ar = locale === 'ar';
  return (
    <section className="section">
      <div className="wrap">
        <div className="head">
          <div>
            <p className="kicker">{ar ? 'المنيو' : 'Menu'}</p>
            <h2>{ar ? 'كل حاجة بنعملها، وسعرها' : 'Everything we make, and what it costs'}</h2>
            <p>
              {ar
                ? 'الأسعار بالجنيه وشاملة الضريبة. الخبز بيخلص، وبنقولك لو خلص بدل ما نبيعك حاجة تانية.'
                : 'Prices in EGP, tax included. Pastry runs out, and we tell you when it has rather than sell you something else.'}
            </p>
          </div>
          <Link className="btn" href={`/${locale}/visit`}>{ar ? 'احجز ترابيزة' : 'Reserve a table'}</Link>
        </div>
        {categories.map((category) => (
          <div key={category.key} style={{ marginBottom: '2.4rem' }}>
            <h3 style={{ fontSize: '1.25rem', marginBottom: '0.8rem' }}>{category.label[locale]}</h3>
            <div className="menu-list">
              {menu.filter((item) => item.category === category.key).map((item) => (
                <div key={item.name.en} className="menu-item">
                  <div>
                    <h4>
                      {item.name[locale]} {item.tag ? <span className="tag">{item.tag[locale]}</span> : null}
                    </h4>
                    <p>{item.note[locale]}</p>
                  </div>
                  <div className="price" dir="ltr">
                    <small>EGP</small>
                    {item.price}
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
        <p className="small muted">
          {ar
            ? 'عندنا لبن نباتي (شوفان ولوز) بزيادة ١٥ جنيه. لو عندك حساسية، قوللنا قبل الطلب.'
            : 'Plant milks (oat and almond) are 15 EGP extra. If you have an allergy, tell us before ordering.'}
        </p>
      </div>
    </section>
  );
}
