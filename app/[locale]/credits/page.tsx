import type { Locale } from '@/lib/i18n';

export function generateStaticParams() {
  return [{ locale: 'en' }, { locale: 'ar' }];
}

const items = [
  'Sunup Cafe is a sample template, not a real cafe.',
  'The menu, prices, opening hours and reviews are fictional.',
  'Photographs are used under the Pexels and Unsplash licences.',
  'Typefaces: Schibsted Grotesk, Instrument Sans and IBM Plex Sans Arabic, under the SIL Open Font License.',
  'Built with Next.js and React. No tracking, no analytics, no cookies beyond the theme and language choice.',
];

export default async function CreditsPage({ params }: { params: Promise<{ locale: Locale }> }) {
  const { locale } = (await params) as { locale: Locale };
  const ar = locale === 'ar';
  return (
    <section className="section">
      <div className="wrap narrow">
        <p className="kicker">{ar ? 'التراخيص' : 'Credits'}</p>
        <h2 style={{ fontSize: 'clamp(1.8rem, 4vw, 2.5rem)', marginBlock: '0.4rem 1.1rem' }}>
          {ar ? 'إيه الحقيقي هنا، وإيه لأ' : 'What is real here, and what is not'}
        </h2>
        <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'grid', gap: '0.55rem' }}>
          {(ar
            ? [
                'صن أب قالب تجريبي، مش كافيه حقيقي.',
                'المنيو والأسعار والمواعيد والمراجعات خيالية.',
                'الصور مستخدمة بترخيص Pexels و Unsplash.',
                'الخطوط: Schibsted Grotesk و Instrument Sans و IBM Plex Sans Arabic بترخيص SIL Open Font.',
                'مبني بـ Next.js و React. مفيش تتبع ولا تحليلات ولا كوكيز غير اختيار الثيم واللغة.',
              ]
            : items
          ).map((item) => (
            <li key={item} style={{ borderBottom: '1px solid var(--line)', paddingBottom: '0.55rem' }}>
              {item}
            </li>
          ))}
        </ul>
        <p className="small muted" style={{ marginTop: '1.2rem' }}>
          {ar
            ? 'القالب من صنع أحمد حسين. نسخة لكافيهك بتاخد ألوان وخطوط وصور خاصة بيها.'
            : 'Template by Ahmed Hussien. A version for your own cafe gets its own palette, type and photography.'}
        </p>
      </div>
    </section>
  );
}
