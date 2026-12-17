// Illustrative recipes for the demo restaurant. A diner's comparison is a
// personal reference, never an estimate of an entire city's spice preference.
const menu = {
  dosa: {
    heat: 3,
    portions: [
      '1 large dosa · Serves 1',
      '1 बड़ा डोसा · 1 व्यक्ति',
      '1 పెద్ద దోసె · ఒకరికి',
      '1 ਵੱਡਾ ਡੋਸਾ · 1 ਜਣੇ ਲਈ',
      '১খন ডাঙৰ দোছা · এজনৰ বাবে',
    ],
    ingredients: [
      'Rice, urad dal, potato, roasted lentils, sesame and red chilli',
      'चावल, उड़द दाल, आलू, भुनी दाल, तिल और लाल मिर्च',
      'బియ్యం, మినప్పప్పు, ఆలూ, వేయించిన పప్పులు, నువ్వులు, ఎండుమిర్చి',
      'ਚੌਲ, ਮਾਂਹ ਦੀ ਦਾਲ, ਆਲੂ, ਭੁੰਨੀਆਂ ਦਾਲਾਂ, ਤਿਲ ਤੇ ਲਾਲ ਮਿਰਚ',
      'চাউল, মাটিমাহ, আলু, ভজা দাইল, তিল আৰু ৰঙা জলকীয়া',
    ],
    sides: ['Chutney & sambar', 'चटनी और सांभर', 'చట్నీ, సాంబారు', 'ਚਟਨੀ ਤੇ ਸਾਂਬਰ', 'চাটনি আৰু চাম্বাৰ'],
  },
  bowl: {
    heat: 1,
    portions: [
      '1 bowl · 300 g · Serves 1',
      '1 बाउल · 300 ग्राम · 1 व्यक्ति',
      '1 బౌల్ · 300 గ్రా · ఒకరికి',
      '1 ਬਾਊਲ · 300 ਗ੍ਰਾਮ · 1 ਜਣੇ ਲਈ',
      '১ বাটি · ৩০০ গ্ৰাম · এজনৰ বাবে',
    ],
    ingredients: [
      'Millet, brown rice, chickpeas, cucumber and carrots',
      'बाजरा, ब्राउन राइस, चने, खीरा और गाजर',
      'సజ్జలు, ముడి బియ్యం, శనగలు, దోసకాయ, క్యారెట్',
      'ਬਾਜਰਾ, ਭੂਰੇ ਚੌਲ, ਛੋਲੇ, ਖੀਰਾ ਤੇ ਗਾਜਰ',
      'বাজৰা, মুগা চাউল, বুট, তিয়ঁহ আৰু গাজৰ',
    ],
    sides: ['Lemon dressing', 'नींबू की ड्रेसिंग', 'నిమ్మ డ్రెస్సింగ్', 'ਨਿੰਬੂ ਦੀ ਡ੍ਰੈਸਿੰਗ', 'নেমুৰ ড্ৰেছিং'],
  },
  biryani: {
    heat: 4,
    portions: [
      '1 plate · 450 g · Serves 1',
      '1 प्लेट · 450 ग्राम · 1 व्यक्ति',
      '1 ప్లేట్ · 450 గ్రా · ఒకరికి',
      '1 ਪਲੇਟ · 450 ਗ੍ਰਾਮ · 1 ਜਣੇ ਲਈ',
      '১ প্লেট · ৪৫০ গ্ৰাম · এজনৰ বাবে',
    ],
    ingredients: [
      'Basmati rice, chicken, onion, mint, curd and chilli',
      'बासमती चावल, चिकन, प्याज़, पुदीना, दही और मिर्च',
      'బాస్మతి బియ్యం, చికెన్, ఉల్లి, పుదీనా, పెరుగు, మిర్చి',
      'ਬਾਸਮਤੀ ਚੌਲ, ਚਿਕਨ, ਪਿਆਜ਼, ਪੁਦੀਨਾ, ਦਹੀਂ ਤੇ ਮਿਰਚ',
      'বাচমতী চাউল, মুৰ্গীৰ মাংস, পিঁয়াজ, পদিনা, দৈ আৰু জলকীয়া',
    ],
    sides: ['Raita', 'रायता', 'రైతా', 'ਰਾਇਤਾ', 'ৰায়তা'],
  },
};
const labels = {
  contents: ['Ingredients', 'सामग्री', 'పదార్థాలు', 'ਸਮੱਗਰੀ', 'উপাদান'],
  with: ['Served with', 'साथ में', 'తో పాటు', 'ਨਾਲ', 'লগত'],
  spice: ['Spice level', 'तीखापन', 'కారం', 'ਤਿੱਖਾਪਣ', 'জলা'],
  usual: ['Your usual', 'आपकी पसंद', 'మీ ఇష్టం', 'ਤੁਹਾਡੀ ਪਸੰਦ', 'আপোনাৰ পছন্দ'],
  house: ['This dosa', 'यह डोसा', 'ఈ దోసె', 'ਇਹ ਡੋਸਾ', 'এই দোছা'],
  locality: ['Hyderabad', 'हैदराबाद', 'హైదరాబాద్', 'ਹੈਦਰਾਬਾਦ', 'হায়দৰাবাদ'],
  origin: ['Delhi', 'दिल्ली', 'ఢిల్లీ', 'ਦਿੱਲੀ', 'দিল্লী'],
  customise: ['Customise', 'अपनी पसंद चुनें', 'ఎంచుకోండి', 'ਆਪਣੀ ਪਸੰਦ ਚੁਣੋ', 'পছন্দ কৰক'],
  regular: ['Regular', 'सामान्य', 'మామూలుగా', 'ਆਮ ਵਾਂਗ', 'সাধাৰণ'],
  listen: ['Read aloud', 'सुनें', 'వినండి', 'ਸੁਣੋ', 'শুনক'],
  stop: ['Stop reading', 'रोकें', 'ఆపండి', 'ਰੋਕੋ', 'বন্ধ কৰক'],
  noVoice: [
    'No local voice for this language.',
    'इस भाषा की आवाज़ उपलब्ध नहीं है।',
    'ఈ భాషలో వాయిస్ అందుబాటులో లేదు.',
    'ਇਸ ਭਾਸ਼ਾ ਦੀ ਆਵਾਜ਼ ਉਪਲਬਧ ਨਹੀਂ।',
    'এই ভাষাৰ কণ্ঠ উপলব্ধ নহয়।',
  ],
  saved: [
    'Kitchen note saved',
    'रसोई के लिए नोट जुड़ गया',
    'వంటగదికి సూచన జోడించాం',
    'ਰਸੋਈ ਲਈ ਨੋਟ ਜੋੜਿਆ',
    'পাকঘৰৰ বাবে টোকা যোগ কৰা হ’ল',
  ],
};
const languages = ['en', 'hi', 'te', 'pa', 'as'];
const local = (entries, lang) => entries[languages.indexOf(lang)] || entries[0];
export const label = (key, lang) => local(labels[key], lang);
export function details(item, lang) {
  const d = menu[item];
  return {
    heat: d.heat,
    portion: local(d.portions, lang),
    ingredients: local(d.ingredients, lang),
    sides: local(d.sides, lang),
  };
}
