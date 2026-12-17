// The same clock drives the offline player and the MP4. Times are milliseconds.
export const parts = ['Book', 'Scan', 'Ask AI', 'Order', 'Split'];
const steps = [
  [
    'home',
    0,
    3000,
    'Three states, one table.',
    'Asha, Rohan and Meera open Swiggy to plan dinner in Hyderabad.',
    'dineout',
  ],
  ['dine', 0, 2300, 'Dinner on Dineout', 'Asha looks for a table near campus.', 'book'],
  [
    'venue',
    0,
    2550,
    'A table at Terracotta',
    'The friends pick Terracotta Social and check the booking offer.',
    'reserve',
  ],
  [
    'reserve',
    0,
    2950,
    'A table for three',
    'Asha picks a 7:30 pm slot and confirms the booking.',
    'confirm',
  ],
  ['confirmed', 0, 2450, 'Table confirmed', 'Asha saves the booking and returns to Dineout.', 'done'],
  ['atTable', 1, 3300, 'Later, at the restaurant', 'From Dineout home, Asha taps Scan table.', 'scan'],
  ['scan', 1, 3000, 'Scan the table QR', 'One scan opens the menu for Table 07.', 'open'],
  [
    'menu',
    1,
    2850,
    'What should I order?',
    'New to Hyderabad, Meera wants a veg dish under ₹150.',
    'ask',
  ],
  [
    'ask',
    2,
    4100,
    '₹21 under budget',
    'MenuDot suggests a ₹129 dosa from the restaurant’s menu.',
    'taste',
  ],
  [
    'taste',
    2,
    6500,
    'What’s in the dosa?',
    'Meera checks the portion, ingredients and spice level.',
    'region',
  ],
  [
    'region',
    2,
    6250,
    'Will it be too spicy?',
    'Meera compares this dosa with her usual mild one in Delhi.',
    'language',
  ],
  ['language', 2, 2100, 'Five languages', 'Meera switches to Hindi without starting over.', 'hi'],
  ['answer', 2, 4000, 'The same advice in Hindi', 'Meera asks for the chilli podi on the side.', 'mild'],
  [
    'mild',
    2,
    3200,
    'Podi on the side',
    'Her request stays with the dosa when she adds it to the order.',
    'add',
  ],
  [
    'invite',
    3,
    2850,
    'One link for the table',
    'Meera invites Asha and Rohan to the same menu.',
    'invite',
  ],
  ['group', 3, 4150, 'Everyone picks a dish', 'Three mains and a shared lassi come to ₹687.', 'budget'],
  [
    'budget',
    3,
    4650,
    'Is ₹250 each enough?',
    'The average is ₹229, but Asha’s share is ₹289 before offers.',
    'keep',
  ],
  ['review', 3, 3300, 'Review before ordering', 'Asha keeps her biryani. The group saves ₹60.', 'order'],
  [
    'kitchen',
    3,
    4500,
    'One ticket for the kitchen',
    'The friends follow a single ticket until their meal is served.',
    'bill',
  ],
  [
    'equal',
    4,
    3400,
    'An equal split costs ₹209',
    'Meera’s dosa cost ₹129. Is an equal split fair?',
    'dish',
  ],
  [
    'dish',
    4,
    3400,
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
    3600,
    'Three payments, one bill',
    'Asha and Rohan have paid. Meera settles her remaining ₹139.',
    'pay',
  ],
  [
    'receipt',
    4,
    3600,
    'A meal settled together',
    'All three shares add up to ₹627. The restaurant closes one bill.',
    'rewards',
  ],
  ['wallet', 4, 3550, 'DineCash for next time', 'Meera earns ₹27.80 on her ₹139 share in this demo.'],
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
    'What’s in the dosa? Is it spicy?',
    'Podi is a nutty powder of roasted lentils and sesame. Red chilli gives it heat.',
    'Medium heat',
    'Contains sesame',
  ],
  hi: [
    'हिन्दी',
    'Hindi',
    'डोसे में क्या है? कितना तीखा है?',
    'पोडी भुनी दाल और तिल का पाउडर है। तीखापन लाल मिर्च से आता है।',
    'मध्यम तीखा',
    'इसमें तिल हैं',
  ],
  te: [
    'తెలుగు',
    'Telugu',
    'దోసెలో ఏముంటాయి? కారం ఎంత?',
    'వేయించిన పప్పులు, నువ్వులతో పొడికి మంచి రుచి వస్తుంది. ఎండుమిర్చి వల్ల కారం ఉంటుంది.',
    'ఓ మోస్తరు కారం',
    'నువ్వులు ఉన్నాయి',
  ],
  pa: [
    'ਪੰਜਾਬੀ',
    'Punjabi',
    'ਡੋਸੇ ਵਿੱਚ ਕੀ ਹੈ? ਕਿੰਨਾ ਤਿੱਖਾ ਹੈ?',
    'ਪੋਡੀ ਨੂੰ ਭੁੰਨੀਆਂ ਦਾਲਾਂ ਤੇ ਤਿਲਾਂ ਤੋਂ ਸੁਆਦ ਅਤੇ ਲਾਲ ਮਿਰਚ ਤੋਂ ਤਿੱਖਾਪਣ ਮਿਲਦਾ ਹੈ।',
    'ਦਰਮਿਆਨਾ ਤਿੱਖਾ',
    'ਇਸ ਵਿੱਚ ਤਿਲ ਹਨ',
  ],
  as: [
    'অসমীয়া',
    'Assamese',
    'দোছাত কি আছে? কিমান জলা?',
    'ভজা দাইল আৰু তিলে পডিৰ সোৱাদ বঢ়ায়। ৰঙা জলকীয়াৰ বাবে ই জলা হয়।',
    'মধ্যমীয়া জলা',
    'তিল আছে',
  ],
};
