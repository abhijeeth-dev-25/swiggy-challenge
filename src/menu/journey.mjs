// The same clock drives the offline player and the MP4. Times are milliseconds.
export const parts = ['Book', 'Scan', 'Ask AI', 'Order', 'Split'];
const steps = [
  [
    'home',
    0,
    3250,
    'Three states, one table.',
    'Asha, Rohan and Meera open Swiggy to plan dinner in Hyderabad.',
    'dineout',
  ],
  ['dine', 0, 2800, 'Dinner on Dineout', 'Asha looks for a table near campus.', 'book'],
  [
    'venue',
    0,
    3000,
    'A table at Terracotta',
    'The friends pick Terracotta Social and check the booking offer.',
    'reserve',
  ],
  [
    'reserve',
    0,
    3400,
    'A table for three',
    'Asha picks a 7:30 pm slot and confirms the booking.',
    'confirm',
  ],
  ['confirmed', 0, 2800, 'Table confirmed', 'Asha saves the booking and returns to Dineout.', 'done'],
  ['atTable', 1, 3950, 'Later, at the restaurant', 'From Dineout home, Asha taps Scan table.', 'scan'],
  ['scan', 1, 3300, 'Scan the table QR', 'One scan opens the menu for Table 07.', 'open'],
  [
    'menu',
    1,
    3300,
    'What should I order?',
    'New to Hyderabad, Meera wants a veg dish under ₹150.',
    'ask',
  ],
  [
    'ask',
    2,
    4150,
    '₹21 under budget',
    'MenuDot suggests a ₹129 dosa from the restaurant’s menu.',
    'taste',
  ],
  [
    'taste',
    2,
    4050,
    'What does podi taste like?',
    'Meera checks the flavour, spice level and ingredients.',
    'language',
  ],
  ['language', 2, 2500, 'Five languages', 'Meera switches to Hindi without starting over.', 'hi'],
  [
    'answer',
    2,
    4350,
    'Flavour in her own language',
    'In Hindi, Meera asks for the podi on the side.',
    'mild',
  ],
  [
    'mild',
    2,
    3700,
    'From chat to kitchen',
    'Meera adds the dosa with her kitchen note attached.',
    'add',
  ],
  [
    'invite',
    3,
    3400,
    'One link for the table',
    'Meera invites Asha and Rohan to the same menu.',
    'invite',
  ],
  ['group', 3, 4450, 'Everyone picks a dish', 'Three mains and a shared lassi come to ₹687.', 'budget'],
  [
    'budget',
    3,
    5100,
    'Is ₹250 each enough?',
    'The average is ₹229, but Asha’s share is ₹289 before offers.',
    'keep',
  ],
  ['review', 3, 3650, 'Review before ordering', 'Asha keeps her biryani. The group saves ₹60.', 'order'],
  [
    'kitchen',
    3,
    4750,
    'One ticket for the kitchen',
    'The friends follow a single ticket until their meal is served.',
    'bill',
  ],
  [
    'equal',
    4,
    3500,
    'An equal split costs ₹209',
    'Meera’s dosa cost ₹129. Is an equal split fair?',
    'dish',
  ],
  [
    'dish',
    4,
    3600,
    'Meera pays ₹70 less',
    'Her share drops from ₹209 to ₹139 when they split by dish.',
    'meera',
  ],
  [
    'details',
    4,
    3950,
    'Every rupee explained',
    'For Meera, that’s ₹129 for dosa, ₹30 for lassi and ₹20 off.',
    'split',
  ],
  [
    'payment',
    4,
    3900,
    'Three payments, one bill',
    'Asha and Rohan have paid. Meera settles her remaining ₹139.',
    'pay',
  ],
  [
    'receipt',
    4,
    3900,
    'A meal settled together',
    'All three shares add up to ₹627. The restaurant closes one bill.',
    'rewards',
  ],
  ['wallet', 4, 3700, 'DineCash for next time', 'Meera earns ₹27.80 on her ₹139 share in this demo.'],
];
export const scenes = steps.map(([id, part, length, title, body, target]) => ({
  id,
  part,
  length,
  title,
  body,
  target,
}));
export const offsets = [0];
for (const scene of scenes) offsets.push(offsets.at(-1) + scene.length);
export const duration = offsets.at(-1);
export const chapters = parts.map((name, i) => {
  const index = scenes.findIndex((s) => s.part === i);
  return {
    name,
    index,
    start: offsets[index],
    end: offsets[scenes.findIndex((s) => s.part > i)] ?? duration,
  };
});
export const clamp = (n, min = 0, max = 1) => Math.min(max, Math.max(min, n));
export const progress = (t, start, length) => clamp((t - start) / length);
export const ease = (t, start, length) => 1 - (1 - progress(t, start, length)) ** 3;
export const smooth = (t, start, length) => {
  const v = progress(t, start, length);
  return v * v * (3 - 2 * v);
};
export function atTime(time) {
  const i = offsets.findIndex((offset) => offset > clamp(time, 0, duration));
  return i < 0 ? scenes.length - 1 : i - 1;
}
export function clock(ms) {
  const sec = Math.floor(ms / 1000);
  return Math.floor(sec / 60) + ':' + String(sec % 60).padStart(2, '0');
}
export const money = (n) => '₹' + Math.round(n).toLocaleString('en-IN');
// Example only. Reward is in paise and never enters the bill or the discount calculation.
export const dineCashRate = 20;
export const rewardFor = (paidRupees) => Math.round(paidRupees * dineCashRate);
export const cashText = (paise) =>
  '₹' +
  (paise / 100).toLocaleString('en-IN', {
    minimumFractionDigits: paise % 100 ? 2 : 0,
    maximumFractionDigits: 2,
  });
export const diners = [
  { name: 'Asha', key: 'asha', dish: 'Chicken biryani', price: 259, photo: 'biryani' },
  { name: 'Rohan', key: 'rohan', dish: 'Garden grain bowl', price: 209, photo: 'bowl' },
  { name: 'Meera', key: 'meera', dish: 'Podi masala dosa', price: 129, photo: 'dosa' },
];
export const lassi = 90,
  discount = 60,
  limit = 250;
// Allocate integer rupees, including any final remainder, without losing a rupee.
export const divide = (amount, count) =>
  Array.from({ length: count }, (_, i) => Math.floor(amount / count) + Number(i < amount % count));
export const dishes = Object.fromEntries(
  diners.map(({ photo, price, dish }) => [photo, { photo, price, dish }]),
);
const others = [
  diners[0],
  diners[1],
  { ...diners[1], key: 'dev', name: 'Dev' },
  { ...diners[2], key: 'sana', name: 'Sana' },
];
export function bill(swap = false, main = 'dosa', guests = 3, rate = 30) {
  const friends = others
    .slice(0, guests - 1)
    .map((p, i) => (i === 0 && swap ? { ...p, ...dishes.bowl } : p));
  const choices = [...friends, { ...diners[2], ...dishes[main] }];
  const subtotal = choices.reduce((sum, d) => sum + d.price, lassi);
  const offer = Math.min(discount, Math.round((subtotal * rate) / 100));
  const total = subtotal - offer;
  const equal = divide(total, choices.length),
    drinks = divide(lassi, choices.length),
    savings = divide(offer, choices.length);
  const rows = choices.map((p, i) => ({
    ...p,
    drink: drinks[i],
    saving: savings[i],
    before: p.price + drinks[i],
    share: p.price + drinks[i] - savings[i],
    equal: equal[i],
  }));
  return {
    rows,
    total,
    subtotal,
    offer,
    average: subtotal / rows.length,
    me: rows.at(-1),
    friends: rows.slice(0, -1),
  };
}
export const languages = {
  en: [
    'English',
    'English',
    'What does podi taste like?',
    'Podi is a savoury blend of lentils and spices. It gives this crisp dosa a nutty kick.',
    'Medium heat',
    'Contains sesame',
  ],
  hi: [
    'हिन्दी',
    'Hindi',
    'पोडी का स्वाद कैसा है?',
    'पोडी दाल और मसालों का नमकीन मिश्रण है। यह डोसा कुरकुरा और मध्यम तीखा है।',
    'मध्यम तीखा',
    'इसमें तिल हैं',
  ],
  te: [
    'తెలుగు',
    'Telugu',
    'పొడి రుచి ఎలా ఉంటుంది?',
    'పప్పులు, మసాలాలతో చేసిన ఈ పొడి కాస్త కారంగా ఉంటుంది. ఈ దోసె కరకరలాడుతుంది.',
    'ఓ మోస్తరు కారం',
    'నువ్వులు ఉన్నాయి',
  ],
  pa: [
    'ਪੰਜਾਬੀ',
    'Punjabi',
    'ਪੋਡੀ ਦਾ ਸੁਆਦ ਕਿਹੋ ਜਿਹਾ ਹੈ?',
    'ਪੋਡੀ ਦਾਲਾਂ ਤੇ ਮਸਾਲਿਆਂ ਦਾ ਨਮਕੀਨ ਮਿਸ਼ਰਣ ਹੈ। ਇਹ ਡੋਸਾ ਕਰਾਰਾ ਤੇ ਦਰਮਿਆਨਾ ਤਿੱਖਾ ਹੈ।',
    'ਦਰਮਿਆਨਾ ਤਿੱਖਾ',
    'ਇਸ ਵਿੱਚ ਤਿਲ ਹਨ',
  ],
  as: [
    'অসমীয়া',
    'Assamese',
    'পডিৰ সোৱাদ কেনেকুৱা?',
    'পডি হৈছে দাইল আৰু মছলাৰ নিমখীয়া মিশ্ৰণ। এই দোছাটো মচমচীয়া আৰু মধ্যমীয়া জলা।',
    'মধ্যমীয়া জলা',
    'তিল আছে',
  ],
};
