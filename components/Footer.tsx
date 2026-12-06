import Link from 'next/link';
import type { Locale } from '@/lib/i18n';

const copy = {
  blurb: {
    en: 'A cafe and kitchen in Heliopolis. One roaster, two bakes a day, and a kitchen that takes up half the room.',
    ar: 'كافيه ومطبخ في مصر الجديدة. محمصة واحدة، خبز مرتين في اليوم، ومطبخ واخد نص المكان.',
  },
  cafe: { en: 'Cafe', ar: 'الكافيه' },
  menu: { en: 'Menu', ar: 'المنيو' },
  kitchen: { en: 'Kitchen', ar: 'المطبخ' },
  visit: { en: 'Visit', ar: 'زورنا' },
  more: { en: 'More', ar: 'كمان' },
  credits: { en: 'Credits', ar: 'التراخيص' },
  reserve: { en: 'Reserve', ar: 'حجز' },
  address: { en: '14 Sample Street, Heliopolis, Cairo (fictional)', ar: '١٤ شارع تجريبي، مصر الجديدة، القاهرة (خيالي)' },
  hours: { en: 'Sat-Wed 07:00-22:00 · Thu 07:00-23:00 · Fri 08:00-23:00', ar: 'السبت-الأربع ٠٧:٠٠-٢٢:٠٠ · الخميس ٠٧:٠٠-٢٣:٠٠ · الجمعة ٠٨:٠٠-٢٣:٠٠' },
  note: {
    en: 'Sample template: the cafe, its menu, prices and reviews are fictional. Photographs are openly licensed.',
    ar: 'قالب تجريبي: الكافيه والمنيو والأسعار والمراجعات خيالية. الصور بترخيص مفتوح.',
  },
};

export function Footer({ locale }: { locale: Locale }) {
  const l = (key: keyof typeof copy) => copy[key][locale];
  return (
    <footer className="footer">
      <div className="wrap">
        <div className="foot">
          <div>
            <div className="brand" style={{ marginBottom: '0.6rem' }}>
              Sun<i>up</i>
            </div>
            <p>{l('blurb')}</p>
          </div>
          <div>
            <h4>{l('cafe')}</h4>
            <ul>
              <li><Link href={`/${locale}/menu`}>{l('menu')}</Link></li>
              <li><Link href={`/${locale}/about`}>{l('kitchen')}</Link></li>
              <li><Link href={`/${locale}/visit`}>{l('visit')}</Link></li>
            </ul>
          </div>
          <div>
            <h4>{l('more')}</h4>
            <ul>
              <li><Link href={`/${locale}/visit`}>{l('reserve')}</Link></li>
              <li><Link href={`/${locale}/credits`}>{l('credits')}</Link></li>
            </ul>
          </div>
          <div>
            <h4>{l('visit')}</h4>
            <ul>
              <li><a href="tel:+2020000000" dir="ltr">+20 2 0000 0000</a></li>
              <li><a href="mailto:hello@example.com">hello@example.com</a></li>
              <li>{l('address')}</li>
              <li>{l('hours')}</li>
            </ul>
          </div>
        </div>
        <div className="sample-note">{l('note')}</div>
        <div className="foot-bottom">
          <span>© 2026 Sunup Cafe</span>
          <span>{locale === 'ar' ? 'قالب من صنع أحمد حسين' : 'Template by Ahmed Hussien'}</span>
        </div>
      </div>
    </footer>
  );
}
