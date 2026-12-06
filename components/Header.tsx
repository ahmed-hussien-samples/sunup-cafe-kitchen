import Link from 'next/link';
import type { Locale } from '@/lib/i18n';
import { LocaleSwitch } from './LocaleSwitch';
import { ThemeToggle } from './ThemeToggle';

const copy = {
  menu: { en: 'Menu', ar: 'المنيو' },
  kitchen: { en: 'Kitchen', ar: 'المطبخ' },
  visit: { en: 'Visit', ar: 'زورنا' },
  order: { en: 'Reserve a table', ar: 'احجز ترابيزة' },
  open: { en: 'Open now · until 22:00', ar: 'مفتوح · لحد ٢٢:٠٠' },
  dark: { en: 'Dark', ar: 'ليلي' },
  light: { en: 'Light', ar: 'نهاري' },
  other: { en: 'ع', ar: 'EN' },
};

export function Header({ locale }: { locale: Locale }) {
  const l = (key: keyof typeof copy) => copy[key][locale];
  return (
    <header className="top">
      <div className="wrap top-inner">
        <Link className="brand" href={`/${locale}`}>
          Sun<i>up</i> <small>{locale === 'ar' ? 'كافيه' : 'cafe'}</small>
        </Link>
        <nav className="nav" aria-label="Main">
          <Link href={`/${locale}/menu`}>{l('menu')}</Link>
          <Link href={`/${locale}/about`}>{l('kitchen')}</Link>
          <Link href={`/${locale}/visit`}>{l('visit')}</Link>
        </nav>
        <div className="tools">
          <span className="open-pill"><b />{l('open')}</span>
          <LocaleSwitch locale={locale} label={l('other')} />
          <ThemeToggle dark={l('dark')} light={l('light')} />
          <Link className="btn" href={`/${locale}/visit`}>{l('order')}</Link>
        </div>
      </div>
    </header>
  );
}
