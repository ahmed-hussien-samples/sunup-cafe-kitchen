'use client';

import { useState } from 'react';
import type { Locale } from '@/lib/i18n';

export function BookForm({ locale }: { locale: Locale }) {
  const [sent, setSent] = useState(false);
  const ar = locale === 'ar';
  return (
    <form
      className="form"
      onSubmit={(event) => {
        event.preventDefault();
        setSent(true);
      }}
    >
      <div className="field">
        <label htmlFor="name">{ar ? 'الاسم' : 'Name'}</label>
        <input id="name" required placeholder={ar ? 'الاسم الكامل' : 'Full name'} />
      </div>
      <div className="row-2">
        <div className="field">
          <label htmlFor="people">{ar ? 'عدد الأفراد' : 'People'}</label>
          <select id="people">
            {[1, 2, 3, 4, 5, 6, 7, 8].map((n) => (
              <option key={n}>{n}</option>
            ))}
          </select>
        </div>
        <div className="field">
          <label htmlFor="phone">{ar ? 'الموبايل' : 'Phone'}</label>
          <input id="phone" required inputMode="tel" placeholder="+20 1XX XXX XXXX" dir="ltr" />
        </div>
      </div>
      <div className="row-2">
        <div className="field">
          <label htmlFor="date">{ar ? 'اليوم' : 'Day'}</label>
          <input id="date" type="date" dir="ltr" />
        </div>
        <div className="field">
          <label htmlFor="time">{ar ? 'الوقت' : 'Time'}</label>
          <select id="time">
            <option>08:00</option>
            <option>10:00</option>
            <option>12:00</option>
            <option>14:00</option>
            <option>18:00</option>
            <option>20:00</option>
          </select>
        </div>
      </div>
      <div className="field">
        <label htmlFor="notes">{ar ? 'ملاحظات' : 'Notes'}</label>
        <textarea id="notes" rows={3} placeholder={ar ? 'ترابيزة بره، عربية أطفال، مناسبة...' : 'Outside table, high chair, an occasion...'} />
      </div>
      <button className="btn" type="submit">{ar ? 'ابعت الحجز' : 'Send the booking'}</button>
      <p className={`form-ok${sent ? ' show' : ''}`} role="status">
        {ar
          ? 'وصل الحجز. بنأكد برسالة قبل الموعد بساعة. (نموذج تجريبي، مفيش بيانات اتبعتت.)'
          : 'Booking received. We confirm by message an hour before. (Sample form: nothing was sent.)'}
      </p>
      <p className="small muted">
        {ar ? 'بنحفظ الترابيزة ١٥ دقيقة بعد الموعد.' : 'We hold the table 15 minutes past the booking time.'}
      </p>
    </form>
  );
}
