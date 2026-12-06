import type { Locale } from '@/lib/i18n';
import { hours } from '@/lib/content';
import { BookForm } from '@/components/BookForm';

export function generateStaticParams() {
  return [{ locale: 'en' }, { locale: 'ar' }];
}

export default async function VisitPage({ params }: { params: Promise<{ locale: Locale }> }) {
  const { locale } = (await params) as { locale: Locale };
  const ar = locale === 'ar';
  return (
    <section className="section">
      <div className="wrap visit">
        <div>
          <p className="kicker">{ar ? 'زورنا' : 'Visit'}</p>
          <h2 style={{ fontSize: 'clamp(1.9rem, 4vw, 2.8rem)', marginBlock: '0.4rem 0.9rem' }}>
            {ar ? '١٤ شارع تجريبي، مصر الجديدة' : '14 Sample Street, Heliopolis'}
          </h2>
          <p className="muted" style={{ maxWidth: '46ch', marginBottom: '1.4rem' }}>
            {ar
              ? 'على الناصية، والدخول من الشارع الجانبي. في باركينج لـ ٦ عربيات ورا المبنى، وترابيزات بره مسموح فيها الكلاب.'
              : 'On the corner, entrance from the side street. Six parking spaces behind the building, and the outside tables are dog-friendly.'}
          </p>
          <ul className="hours">
            {hours.map((row) => (
              <li key={row.day.en}>
                <span>{row.day[locale]}</span>
                <span dir="ltr">{row.time[locale]}</span>
              </li>
            ))}
          </ul>
          <p style={{ marginTop: '1.1rem' }}>
            <a href="tel:+2020000000" dir="ltr">+20 2 0000 0000</a>
            <br />
            <a href="mailto:hello@example.com">hello@example.com</a>
          </p>
          <div className="map-card" style={{ marginTop: '1.4rem' }}>
            <img src="/img/coffee-pair.jpg" alt="" />
            <p>{ar ? 'صورة من مكتبة مفتوحة الترخيص، مش المكان الفعلي. (خريطة تجريبية)' : 'Openly licensed stock photo, not the actual room. (Sample map stand-in.)'}</p>
          </div>
        </div>
        <BookForm locale={locale} />
      </div>
    </section>
  );
}
