// The same clock drives the offline player and the MP4. Times are milliseconds.
export const parts = ['Book', 'Scan', 'Choose', 'Order', 'Split'];
const steps = [
  [
    'intro',
    0,
    3900,
    'Three states, one table.',
    'Asha, Rohan and Meera try local food in Hyderabad.',
    'start',
  ],
  ['home', 0, 2800, 'Dinner with friends', 'Asha opens Dineout to find a table for three.', 'dineout'],
  ['dine', 0, 3100, 'A place near campus', 'Terracotta Social offers ₹60 off a table booking.', 'book'],
  [
    'reserve',
    0,
    3700,
    'A table for three',
    'Asha picks a 7:30 pm slot and confirms the booking.',
    'confirm',
  ],
  [
    'arrival',
    1,
    3300,
    'At the restaurant',
    'The friends arrive and open the scanner in Dineout.',
    'scan',
  ],
  ['scan', 1, 3800, 'Scan once at the table', 'The QR code connects the group to Table 07.', 'open'],
  [
    'menu',
    1,
    3500,
    'A dish worth trying',
    'Meera spots a podi dosa. She wants to know how spicy it is.',
    'ask',
  ],
  [
    'ask',
    2,
    3400,
    'What does podi taste like?',
    'MenuDot explains the dish using the restaurant’s notes.',
    'language',
  ],
  ['language', 2, 2500, 'Pick a language', 'Meera switches the explanation to Hindi.', 'hi'],
  [
    'answer',
    2,
    4800,
    'Flavour in her language',
    'The dosa is crisp and moderately spicy. Meera adds it for ₹129.',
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
  ['group', 3, 4800, 'Everyone picks a dish', 'Three mains and a shared lassi come to ₹687.', 'budget'],
  [
    'budget',
    3,
    5500,
    'Is ₹250 each enough?',
    'The average is ₹229, but Asha’s share is ₹289 before offers.',
    'keep',
  ],
  ['review', 3, 4100, 'Review before ordering', 'Asha keeps her biryani. The group saves ₹60.', 'order'],
  [
    'kitchen',
    3,
    5100,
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
    4400,
    'Every rupee explained',
    'For Meera, that’s ₹129 for dosa, ₹30 for lassi and ₹20 off.',
    'split',
  ],
  [
    'payment',
    4,
    4300,
    'Three payments, one bill',
    'Asha and Rohan have paid. Meera settles her remaining ₹139.',
    'pay',
  ],
  [
    'receipt',
    4,
    4300,
    'A meal settled together',
    'All three shares add up to ₹627. The restaurant closes one bill.',
  ],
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
export function bill(swap = false) {
  const choices = diners.map((person, i) =>
    swap && i === 0 ? { ...person, dish: 'Garden grain bowl', photo: 'bowl', price: 209 } : person,
  );
  const subtotal = choices.reduce((sum, d) => sum + d.price, lassi);
  const total = subtotal - discount;
  const equal = divide(total, choices.length);
  const rows = choices.map((d, i) => {
    const drink = divide(lassi, 3)[i],
      saving = divide(discount, 3)[i];
    return {
      ...d,
      drink,
      saving,
      before: d.price + drink,
      share: d.price + drink - saving,
      equal: equal[i],
    };
  });
  return { rows, total, subtotal, average: subtotal / rows.length };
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
