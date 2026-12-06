import type { Bi } from './i18n';

export type MenuItem = {
  name: Bi;
  note: Bi;
  price: string;
  category: 'coffee' | 'kitchen' | 'pastry';
  tag?: Bi;
};

export const menu: MenuItem[] = [
  { name: { en: 'Filter, single origin', ar: 'فلتر، أصل واحد' }, note: { en: 'Changes every two weeks. Ask what is open.', ar: 'بيتغير كل أسبوعين. اسأل إيه المفتوح.' }, price: '85', category: 'coffee' },
  { name: { en: 'Flat white', ar: 'فلات وايت' }, note: { en: 'Six ounces, one shot, whole milk unless you ask.', ar: '٦ أونص، شوت واحد، لبن كامل إلا لو طلبت غير كده.' }, price: '95', category: 'coffee' },
  { name: { en: 'Cortado', ar: 'كورتادو' }, note: { en: 'Equal parts, in a glass.', ar: 'بالساوي، في كوباية.' }, price: '85', category: 'coffee' },
  { name: { en: 'Iced pistachio latte', ar: 'لاتيه بستاشيو مثلج' }, note: { en: 'Made with pistachio paste, not syrup. Sweet.', ar: 'بعجينة بستاشيو مش شربات. مسكر.' }, price: '130', category: 'coffee', tag: { en: 'Most ordered', ar: 'الأكثر طلباً' } },
  { name: { en: 'Espresso tonic', ar: 'إسبريسو تونيك' }, note: { en: 'Double shot over tonic and ice, one orange peel.', ar: 'دبل شوت على تونيك وتلج، وقشرة برتقانة.' }, price: '110', category: 'coffee' },
  { name: { en: 'Hot chocolate', ar: 'شوكولاتة ساخنة' }, note: { en: 'Dark, 70%, thickened with cornflour not powder.', ar: 'دارك ٧٠٪، متقلبة بنشا مش بودرة.' }, price: '105', category: 'coffee' },
  { name: { en: 'Shakshuka for one', ar: 'شكشوكة لفرد' }, note: { en: 'Two eggs, sourdough on the side. Served until 14:00.', ar: 'بيضتين، وعيش ساوردو. بتتقدم لحد ٢ الظهر.' }, price: '180', category: 'kitchen' },
  { name: { en: 'Halloumi and honey toast', ar: 'توست حلومي وعسل' }, note: { en: 'Thick cut, grilled, with thyme honey.', ar: 'تقيلة، مشوية، بعسل زعتر.' }, price: '165', category: 'kitchen' },
  { name: { en: 'Chicken schnitzel sandwich', ar: 'ساندويتش شنيتزل فراخ' }, note: { en: 'On focaccia, with pickles made here.', ar: 'على فوكاتشيا، مع مخلل معمول هنا.' }, price: '195', category: 'kitchen' },
  { name: { en: 'Green bowl', ar: 'بول أخضر' }, note: { en: 'Freekeh, herbs, lemon, and whatever came in that morning.', ar: 'فريكة وأعشاب وليمون، وأي حاجة وصلت الصبح.' }, price: '175', category: 'kitchen' },
  { name: { en: 'Butter croissant', ar: 'كرواسون بالزبدة' }, note: { en: 'Laminated here, baked twice a day.', ar: 'معمول هنا، بيتخبز مرتين في اليوم.' }, price: '70', category: 'pastry' },
  { name: { en: 'Pistachio croissant', ar: 'كرواسون بستاشيو' }, note: { en: 'Filled after baking, so it stays crisp.', ar: 'بيتحشي بعد الخبز، عشان يفضل مقرمش.' }, price: '110', category: 'pastry', tag: { en: 'Sells out by noon', ar: 'بيخلص قبل الضهر' } },
  { name: { en: 'Basbousa slice', ar: 'قطعة بسبوسة' }, note: { en: 'With labneh ice cream, if the machine is on.', ar: 'مع آيس لبنة، لو الماكينة شغالة.' }, price: '95', category: 'pastry' },
  { name: { en: 'Banana bread', ar: 'بانانا بريد' }, note: { en: 'Toasted, with salted butter.', ar: 'محمص، مع زبدة مملحة.' }, price: '80', category: 'pastry' },
];

export const categories: { key: 'coffee' | 'kitchen' | 'pastry'; label: Bi }[] = [
  { key: 'coffee', label: { en: 'Coffee and drinks', ar: 'قهوة ومشروبات' } },
  { key: 'kitchen', label: { en: 'Kitchen', ar: 'المطبخ' } },
  { key: 'pastry', label: { en: 'Pastry', ar: 'الحلو' } },
];

export const hours: { day: Bi; time: Bi }[] = [
  { day: { en: 'Saturday to Wednesday', ar: 'السبت للأربع' }, time: { en: '07:00 - 22:00', ar: '٠٧:٠٠ - ٢٢:٠٠' } },
  { day: { en: 'Thursday', ar: 'الخميس' }, time: { en: '07:00 - 23:00', ar: '٠٧:٠٠ - ٢٣:٠٠' } },
  { day: { en: 'Friday', ar: 'الجمعة' }, time: { en: '08:00 - 23:00', ar: '٠٨:٠٠ - ٢٣:٠٠' } },
];

export const bakes = [
  { image: '/img/croissant.jpg', title: { en: 'Cakes, cut at ten', ar: 'تورت، بتتقطع ١٠' }, body: { en: 'One whole cake a day, by the slice from ten. The berry one in the photograph goes first, every time.', ar: 'تورتة واحدة في اليوم، بالتقطيع من ١٠. اللي بالتوت في الصورة بتخلص الأول كل مرة.' } },
  { image: '/img/display.jpg', title: { en: 'The counter', ar: 'الكاونتر' }, body: { en: 'Six things, not sixteen. Everything on it was baked or made in the kitchen behind it.', ar: '٦ حاجات، مش ١٦. كل حاجة عليه اتخبزت أو اتعملت في المطبخ اللي وراه.' } },
  { image: '/img/pistachio.jpg', title: { en: 'Pistachio, properly', ar: 'بستاشيو بجد' }, body: { en: 'Paste, not syrup, which is why the latte costs what it costs.', ar: 'عجينة مش شربات، وعشان كده اللاتيه سعره كده.' } },
];

export const story: { title: Bi; body: Bi }[] = [
  { title: { en: 'One roaster, two weeks', ar: 'محمصة واحدة، أسبوعين' }, body: { en: 'We buy green from one roaster in Cairo and use each lot within two weeks of roast. The filter changes when the bag empties, not on a schedule.', ar: 'بنشتري أخضر من محمصة واحدة في القاهرة، وبنستخدم كل دفعة في خلال أسبوعين من التحميص. الفلتر بيتغير لما الشنطة تخلص، مش بجدول.' } },
  { title: { en: 'The kitchen is the point', ar: 'المطبخ هو الحكاية' }, body: { en: 'Half the room is kitchen. The pastry is laminated here at 5 am, and the pickles are made here too, which is unusual for a cafe this size.', ar: 'نص المكان مطبخ. الحلو بيتعمل هنا ٥ الصبح، والمخلل كمان، وده مش عادي لقهوة بالحجم ده.' } },
  { title: { en: 'No queue system', ar: 'مفيش نظام طابور' }, body: { en: 'You order at the counter and sit. The number goes on the table, and a person brings it, because the room is small enough.', ar: 'بتطلب على الكاونتر وتقعد. الرقم بيتحط على الترابيزة، وحد بيجيبه، لأن المكان صغير كفاية.' } },
];

export const reviews: { quote: Bi; name: string }[] = [
  { quote: { en: 'The only place in the neighbourhood where the filter coffee is different every time I come and nobody minds explaining why.', ar: 'المكان الوحيد في المنطقة اللي الفلتر فيه مختلف كل مرة أجي، ومحدش بيتضايق يشرح ليه.' }, name: 'Hala M.' },
  { quote: { en: 'I come for the croissant at 7:35 and I am not proud of it.', ar: 'باجي عشان الكرواسون الساعة ٧:٣٥ ومش فخور بده.' }, name: 'Ziad R.' },
  { quote: { en: 'They let me sit with a laptop for three hours and refilled my water twice. That is the whole review.', ar: 'سابوني أقعد باللابتوب ٣ ساعات وزوّدوا الماية مرتين. ده كل الريفيو.' }, name: 'Mariam T.' },
];

export const stats = [
  { value: '07:00', label: { en: 'Doors open', ar: 'بنفتح' } },
  { value: '2', label: { en: 'Bakes a day', ar: 'خبزات في اليوم' } },
  { value: '1', label: { en: 'Roaster we buy from', ar: 'محمصة بنشتري منها' } },
  { value: '34', label: { en: 'Seats, inside and out', ar: 'كرسي، جوه وبره' } },
];
