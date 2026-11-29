import type { L } from "../kit/i18n";

export const brand = { en: "Sunup Café & Kitchen", ar: "شروق كافيه ومطبخ" };

export const nav: { id: string; label: L }[] = [
  { id: "story", label: { en: "Our story", ar: "قصتنا" } },
  { id: "menu", label: { en: "Menu", ar: "القائمة" } },
  { id: "gallery", label: { en: "Gallery", ar: "الصور" } },
  { id: "reserve", label: { en: "Reserve", ar: "احجز" } },
  { id: "visit", label: { en: "Visit", ar: "زورنا" } },
];

export type Dish = { name: L; text: L; price: number; veg?: boolean };
export const categories: { id: string; label: L; items: Dish[] }[] = [
  {
    id: "coffee",
    label: { en: "Coffee", ar: "القهوة" },
    items: [
      { name: { en: "Espresso", ar: "إسبريسو" }, text: { en: "Double shot, house blend of Brazil and Ethiopia.", ar: "شوت مزدوج من مزيج البرازيل وإثيوبيا." }, price: 45, veg: true },
      { name: { en: "Flat white", ar: "فلات وايت" }, text: { en: "Silky milk, two shots, small cup.", ar: "حليب ناعم وشوتان في كوب صغير." }, price: 75, veg: true },
      { name: { en: "Spanish latte", ar: "سبانش لاتيه" }, text: { en: "Espresso with condensed milk and a pinch of cinnamon.", ar: "إسبريسو مع حليب مكثف ولمسة قرفة." }, price: 85, veg: true },
      { name: { en: "Iced V60", ar: "في 60 مثلج" }, text: { en: "Filter coffee poured over ice, bright and clean.", ar: "قهوة مفلترة على الثلج، خفيفة ومنعشة." }, price: 90, veg: true },
      { name: { en: "Turkish coffee", ar: "قهوة تركي" }, text: { en: "Slow-cooked in a copper pot, served with water.", ar: "تُحضَّر ببطء في كنكة نحاس وتُقدَّم مع الماء." }, price: 50, veg: true },
    ],
  },
  {
    id: "bakery",
    label: { en: "Bakery", ar: "المخبوزات" },
    items: [
      { name: { en: "Butter croissant", ar: "كرواسون بالزبدة" }, text: { en: "Laminated for three days. Baked at 6 a.m.", ar: "عجينة مطوية على ثلاثة أيام. تُخبز السادسة صباحًا." }, price: 55, veg: true },
      { name: { en: "Pistachio croissant", ar: "كرواسون فستق" }, text: { en: "Pistachio cream filling and crushed nuts.", ar: "حشوة كريمة الفستق مع فستق مجروش." }, price: 95, veg: true },
      { name: { en: "Cinnamon roll", ar: "رول القرفة" }, text: { en: "Warm, soft, with cream cheese glaze.", ar: "دافئ وطري مع صوص الكريمة الجبنية." }, price: 80, veg: true },
      { name: { en: "Cronut of the day", ar: "كرونت اليوم" }, text: { en: "Flavour changes daily. Ask at the counter.", ar: "النكهة تتغير يوميًا. اسأل عند الكاونتر." }, price: 90, veg: true },
    ],
  },
  {
    id: "brunch",
    label: { en: "Brunch", ar: "برانش" },
    items: [
      { name: { en: "Shakshuka", ar: "شكشوكة" }, text: { en: "Eggs baked in spiced tomato sauce, with bread.", ar: "بيض مطهو في صلصة طماطم متبلة مع الخبز." }, price: 140, veg: true },
      { name: { en: "Foul and egg bowl", ar: "طبق فول وبيض" }, text: { en: "Slow-cooked fava, olive oil, soft egg, pickles.", ar: "فول مسلوق ببطء وزيت زيتون وبيض وطرشي." }, price: 90, veg: true },
      { name: { en: "Avocado toast", ar: "توست أفوكادو" }, text: { en: "Sourdough, avocado, lemon, chilli flakes.", ar: "خبز سوردو وأفوكادو وليمون وفلفل مجروش." }, price: 150, veg: true },
      { name: { en: "Labneh and za'atar plate", ar: "طبق لبنة وزعتر" }, text: { en: "Strained yoghurt, olive oil, tomatoes, warm bread.", ar: "لبنة وزيت زيتون وطماطم وخبز دافئ." }, price: 110, veg: true },
    ],
  },
  {
    id: "dinner",
    label: { en: "Dinner", ar: "العشاء" },
    items: [
      { name: { en: "Grilled sea bass", ar: "سمك قاروص مشوي" }, text: { en: "Whole fish, lemon butter, grilled vegetables.", ar: "سمكة كاملة بصلصة الليمون والزبدة وخضار مشوي." }, price: 340 },
      { name: { en: "Chicken tagine", ar: "طاجن دجاج" }, text: { en: "Preserved lemon, olives, potatoes, rice on the side.", ar: "ليمون مخلل وزيتون وبطاطس مع أرز جانبي." }, price: 260 },
      { name: { en: "Lamb kofta plate", ar: "طبق كفتة ضأن" }, text: { en: "Charcoal grilled, tahini, tomato salad, flatbread.", ar: "مشوية على الفحم مع طحينة وسلطة طماطم وخبز." }, price: 290 },
      { name: { en: "Mushroom risotto", ar: "ريزوتو مشروم" }, text: { en: "Arborio rice, three mushrooms, parmesan.", ar: "أرز أربوريو وثلاثة أنواع مشروم وبارميزان." }, price: 230, veg: true },
    ],
  },
];

export const testimonials = [
  { quote: { en: "The pistachio croissant is the reason I come early on Fridays.", ar: "كرواسون الفستق هو سبب مجيئي مبكرًا يوم الجمعة." }, name: { en: "Layla M.", ar: "ليلى م." }, role: { en: "Regular guest (sample review)", ar: "ضيفة دائمة (رأي تجريبي)" } },
  { quote: { en: "Quiet enough to work, warm enough to stay for dinner.", ar: "هادئ بما يكفي للعمل ودافئ بما يكفي للبقاء على العشاء." }, name: { en: "Omar K.", ar: "عمر ك." }, role: { en: "Freelancer (sample review)", ar: "عمل حر (رأي تجريبي)" } },
  { quote: { en: "We booked a table for twelve and nothing went wrong.", ar: "حجزنا طاولة لاثني عشر شخصًا ولم يحدث أي خطأ." }, name: { en: "Nour A.", ar: "نور أ." }, role: { en: "Birthday host (sample review)", ar: "منظّمة عيد ميلاد (رأي تجريبي)" } },
];

export const hours: { day: L; time: L }[] = [
  { day: { en: "Saturday to Wednesday", ar: "السبت إلى الأربعاء" }, time: { en: "7:00 am to 11:00 pm", ar: "7:00 ص إلى 11:00 م" } },
  { day: { en: "Thursday and Friday", ar: "الخميس والجمعة" }, time: { en: "7:00 am to 1:00 am", ar: "7:00 ص إلى 1:00 ص" } },
];
