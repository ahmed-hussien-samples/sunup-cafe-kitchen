'use client';

import { useState } from 'react';
import type { Locale } from '@/lib/i18n';
import { categories, menu } from '@/lib/content';

export function MenuTabs({ locale }: { locale: Locale }) {
  const [active, setActive] = useState<'coffee' | 'kitchen' | 'pastry'>('coffee');
  const items = menu.filter((item) => item.category === active);
  const ar = locale === 'ar';

  return (
    <div>
      <div className="tabs" role="tablist" aria-label={ar ? 'أقسام المنيو' : 'Menu sections'}>
        {categories.map((category) => (
          <button
            key={category.key}
            type="button"
            role="tab"
            className="tab"
            aria-selected={category.key === active}
            onClick={() => setActive(category.key)}
          >
            {category.label[locale]}
          </button>
        ))}
      </div>
      <div className="menu-list">
        {items.map((item) => (
          <div key={item.name.en} className="menu-item">
            <div>
              <h4>
                {item.name[locale]}{' '}
                {item.tag ? <span className="tag">{item.tag[locale]}</span> : null}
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
  );
}
