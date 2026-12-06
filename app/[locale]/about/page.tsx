import Link from 'next/link';
import type { Locale } from '@/lib/i18n';
import { stats, story } from '@/lib/content';

export function generateStaticParams() {
  return [{ locale: 'en' }, { locale: 'ar' }];
}

export default async function AboutPage({ params }: { params: Promise<{ locale: Locale }> }) {
  const { locale } = (await params) as { locale: Locale };
  const ar = locale === 'ar';
  return (
    <>
      <section className="section">
        <div className="wrap">
          <div className="head">
            <div>
              <p className="kicker">{ar ? 'المطبخ' : 'Kitchen'}</p>
              <h2>{ar ? 'بنخبز ٥ الصبح، عشان كده بنفتح ٧' : 'We bake at five, which is why we open at seven'}</h2>
              <p>
                {ar
                  ? 'المكان بدأ ٢٠٢١ بمحمصة واحدة وماكينة إسبريسو مستعملة. المطبخ كبر، والماكينة اتغيرت، والباقي زي ما هو.'
                  : 'We opened in 2021 with one grinder and a second-hand espresso machine. The kitchen grew, the machine was replaced, the rest is the same.'}
              </p>
            </div>
            <Link className="btn" href={`/${locale}/visit`}>{ar ? 'تعالى' : 'Come by'}</Link>
          </div>
          <div className="strip">
            {stats.map((stat) => (
              <div key={stat.value} className="cell">
                <h4>{stat.label[locale]}</h4>
                <p dir="ltr">{stat.value}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section section--paper">
        <div className="wrap split">
          <img src="/img/interior2.jpg" alt="" />
          <div className="body">
            <h2 style={{ fontSize: 'clamp(1.7rem, 3.4vw, 2.4rem)' }}>{ar ? 'تلات حاجات بنعملها كده' : 'Three things we do a certain way'}</h2>
            {story.map((item) => (
              <div key={item.title.en} className="fact">
                <h3>{item.title[locale]}</h3>
                <p>{item.body[locale]}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap split">
          <div className="body">
            <h2 style={{ fontSize: 'clamp(1.7rem, 3.4vw, 2.4rem)' }}>{ar ? 'القهوة' : 'The coffee'}</h2>
            <p className="muted">
              {ar
                ? 'بنشتري من محمصة واحدة في القاهرة، وبنستخدم كل دفعة في خلال أسبوعين. الفلتر بيتغير لما الشنطة تخلص. الإسبريسو ثابت طول السنة، لأن الناس بتزهق من التغيير في حاجة بتحبها.'
                : 'One roaster in Cairo, and each lot is used within two weeks of roast. The filter changes when the bag empties. The espresso blend stays the same all year, because people get tired of change in the one thing they like.'}
            </p>
            <p className="muted">
              {ar
                ? 'لو مش عاجبك مشروب، رجّعه. بنعمله تاني أو بنرجع فلوسه، من غير أسئلة.'
                : 'If a drink is not right, send it back. We will remake it or refund it, without a discussion.'}
            </p>
            <Link className="btn btn--line" href={`/${locale}/menu`}>{ar ? 'شوف المنيو' : 'See the menu'}</Link>
          </div>
          <img src="/img/latte.jpg" alt="" />
        </div>
      </section>
    </>
  );
}
