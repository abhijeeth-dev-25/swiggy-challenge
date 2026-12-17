import { dishes, languages, bill, money } from './journey.mjs';

// The demo runs offline. Responses are limited to these illustrative menu notes
// and to prices from the same calculator as the order and checkout.
const lexicon = {
  budget: [
    'A veg dish under ₹150?',
    '₹150 से कम में कुछ शाकाहारी?',
    '₹150 లోపు శాకాహారం ఉందా?',
    '₹150 ਤੋਂ ਘੱਟ ਵਿੱਚ ਸ਼ਾਕਾਹਾਰੀ ਖਾਣਾ?',
    '₹150ৰ তলত নিৰামিষ কি আছে?',
  ],
  region: [
    'I order mild masala dosa in Delhi. How does this compare?',
    'मैं दिल्ली में हल्का मसाला डोसा खाती हूँ। यहाँ कितना तीखा है?',
    'ఢిల్లీలో తక్కువ కారం దోసె తింటాను. ఇక్కడ ఎలా ఉంటుంది?',
    'ਮੈਂ ਦਿੱਲੀ ਵਿੱਚ ਘੱਟ ਮਿਰਚ ਵਾਲਾ ਡੋਸਾ ਖਾਂਦੀ ਹਾਂ। ਇੱਥੇ ਕਿੰਨਾ ਤਿੱਖਾ ਹੈ?',
    'দিল্লীত মই কম জলা দোছা খাওঁ। ইয়াত কিমান জলা?',
  ],
  local: [
    'Here, red chilli podi goes over the potato filling. Try it on the side and add a pinch at a time.',
    'यहाँ आलू के ऊपर लाल मिर्च वाली पोडी डालते हैं। पोडी अलग मँगाएँ और थोड़ी-थोड़ी मिलाएँ।',
    'ఇక్కడ ఆలూ మసాలాపై కారం పొడి వేస్తారు. పొడి విడిగా తెప్పించుకుని కొద్దికొద్దిగా వేసుకోండి.',
    'ਇੱਥੇ ਆਲੂ ਉੱਤੇ ਲਾਲ ਮਿਰਚ ਵਾਲੀ ਪੋਡੀ ਪਾਉਂਦੇ ਹਨ। ਵੱਖਰੀ ਮੰਗਵਾ ਕੇ ਥੋੜ੍ਹੀ-ਥੋੜ੍ਹੀ ਪਾਓ।',
    'ইয়াত আলুৰ ওপৰত ৰঙা জলকীয়াৰ পডি দিয়ে। বেলেগে লৈ অলপ অলপকৈ মিহলাওক।',
  ],
  home: ['Compare with home', 'घर से तुलना', 'పోల్చి చూడండి', 'ਘਰ ਨਾਲ ਤੁਲਨਾ', 'ঘৰৰ লগত তুলনা'],
  pick: [
    'Try the podi masala dosa. It’s crisp outside with a soft potato filling.',
    'पोडी मसाला डोसा आज़माएँ। यह शाकाहारी है और चटनी के साथ मिलता है।',
    'పొడి మసాలా దోసె ప్రయత్నించండి. ఇది శాకాహారం. చట్నీతో వడ్డిస్తారు.',
    'ਪੋਡੀ ਮਸਾਲਾ ਡੋਸਾ ਅਜ਼ਮਾਓ। ਇਹ ਸ਼ਾਕਾਹਾਰੀ ਹੈ ਤੇ ਚਟਨੀ ਨਾਲ ਮਿਲਦਾ ਹੈ।',
    'পডি মছলা দোছা খাই চাওক। ই নিৰামিষ আৰু চাটনিৰ সৈতে দিয়া হয়।',
  ],
  mild: ['Podi on the side', 'पोडी अलग से दें', 'పొడి విడిగా ఇవ్వండి', 'ਪੋਡੀ ਵੱਖਰੀ ਦਿਓ', 'পডি বেলেগে দিয়ক'],
  noted: [
    'I’ve added a kitchen note to serve the podi separately. You can add as much as you like.',
    'मैंने रसोई के लिए पोडी अलग से देने का नोट जोड़ दिया है। आप अपने हिसाब से डाल सकती हैं।',
    'పొడి విడిగా ఇవ్వాలని వంటగదికి సూచన జోడించాను. మీకు నచ్చినంత వేసుకోవచ్చు.',
    'ਮੈਂ ਰਸੋਈ ਲਈ ਪੋਡੀ ਵੱਖਰੀ ਦੇਣ ਦਾ ਨੋਟ ਜੋੜ ਦਿੱਤਾ ਹੈ। ਜਿੰਨੀ ਚਾਹੋ ਪਾਓ।',
    'পডি বেলেগে দিবলৈ পাকঘৰৰ বাবে টোকা লিখিলোঁ। ইচ্ছামতে মিহলাই লওক।',
  ],
  note: ['Kitchen note', 'रसोई के लिए नोट', 'వంటగదికి సూచన', 'ਰਸੋਈ ਲਈ ਨੋਟ', 'পাকঘৰৰ বাবে টোকা'],
  price: ['My share', 'मेरा हिस्सा', 'నా వాటా', 'ਮੇਰਾ ਹਿੱਸਾ', 'মোৰ ভাগ'],
  compare: ['Compare dishes', 'तुलना करें', 'పోల్చండి', 'ਤੁਲਨਾ ਕਰੋ', 'তুলনা কৰক'],
  veg: ['Vegetarian options', 'शाकाहारी विकल्प', 'శాకాహారం', 'ਸ਼ਾਕਾਹਾਰੀ ਭੋਜਨ', 'নিৰামিষ খাদ্য'],
  taste: ['Dish details', 'डिश की जानकारी', 'వివరాలు', 'ਵੇਰਵਾ', 'বিৱৰণ'],
  about: ['What’s in this dish?', 'इस डिश में क्या है?', 'ఇందులో ఏమున్నాయి?', 'ਇਸ ਵਿੱਚ ਕੀ ਹੈ?', 'ইয়াত কি আছে?'],
  allergies: ['Allergens', 'एलर्जी', 'అలెర్జీలు', 'ਐਲਰਜੀ', 'এলাৰ্জি'],
  input: [
    'Ask about this menu…',
    'मेन्यू के बारे में पूछें…',
    'మెనూ గురించి అడగండి…',
    'ਮੀਨੂ ਬਾਰੇ ਪੁੱਛੋ…',
    'মেনুৰ বিষয়ে সোধক…',
  ],
  add: ['Add', 'जोड़ें', 'చేర్చు', 'ਜੋੜੋ', 'যোগ কৰক'],
  side: ['Podi on the side', 'पोडी अलग से', 'పొడి విడిగా', 'ਪੋਡੀ ਵੱਖਰੀ', 'পডি বেলেগে'],
  bowl: [
    'The garden grain bowl is mild, with soft grains and crunchy vegetables.',
    'इस बाउल में नरम अनाज और कुरकुरी सब्ज़ियाँ हैं। मिर्च कम है।',
    'గింజలు, కరకరలాడే కూరగాయలు ఉన్న ఈ బౌల్‌లో కారం తక్కువ.',
    'ਇਸ ਬਾਊਲ ਵਿੱਚ ਨਰਮ ਅਨਾਜ ਤੇ ਕਰਾਰੀਆਂ ਸਬਜ਼ੀਆਂ ਹਨ। ਮਿਰਚ ਘੱਟ ਹੈ।',
    'এই বাটিত কোমল শস্য আৰু মচমচীয়া পাচলি থাকে। জলা কম।',
  ],
  biryani: [
    'The chicken biryani has fragrant basmati rice and a spicy masala. It comes with raita.',
    'चिकन बिरयानी में खुशबूदार बासमती चावल और तीखा मसाला है। साथ में रायता मिलता है।',
    'చికెన్ బిర్యానీలో సువాసన గల బాస్మతి బియ్యం, ఘాటైన మసాలా ఉంటాయి. రైతాతో వడ్డిస్తారు.',
    'ਚਿਕਨ ਬਿਰਯਾਨੀ ਵਿੱਚ ਖੁਸ਼ਬੂਦਾਰ ਚੌਲ ਤੇ ਤਿੱਖਾ ਮਸਾਲਾ ਹੈ। ਨਾਲ ਰਾਇਤਾ ਮਿਲਦਾ ਹੈ।',
    'চিকেন বিৰিয়ানীত সুগন্ধি বাচমতী চাউল আৰু জলা মছলা থাকে। লগত ৰায়তা দিয়ে।',
  ],
  hot: ['Spicy', 'तीखा', 'కారం ఎక్కువ', 'ਤਿੱਖਾ', 'জলা'],
  low: ['Mild', 'कम तीखा', 'కారం తక్కువ', 'ਘੱਟ ਤਿੱਖਾ', 'কম জলা'],
  staff: [
    'Please check with the restaurant about ingredients and cross-contact before ordering.',
    'सामग्री और एलर्जी के जोखिम के बारे में ऑर्डर से पहले रेस्तरां से पूछें।',
    'పదార్థాలు, అలెర్జీల గురించి ఆర్డర్ చేసే ముందు సిబ్బందిని అడగండి.',
    'ਸਮੱਗਰੀ ਅਤੇ ਐਲਰਜੀ ਬਾਰੇ ਆਰਡਰ ਤੋਂ ਪਹਿਲਾਂ ਸਟਾਫ਼ ਨੂੰ ਪੁੱਛੋ।',
    'উপাদান আৰু এলাৰ্জিৰ বিষয়ে অৰ্ডাৰ কৰাৰ আগতে কৰ্মচাৰীক সোধক।',
  ],
  unknown: [
    'I only have this table’s menu. Ask about a dish, a budget or your share of the bill.',
    'मुझे सिर्फ़ इस मेन्यू की जानकारी है। किसी डिश, बजट या बिल के बारे में पूछें।',
    'ఈ మెనూ గురించే నాకు తెలుసు. వంటకం, బడ్జెట్ లేదా బిల్లు గురించి అడగండి.',
    'ਮੇਰੇ ਕੋਲ ਇਸ ਮੀਨੂ ਦੀ ਜਾਣਕਾਰੀ ਹੈ। ਖਾਣੇ, ਬਜਟ ਜਾਂ ਬਿੱਲ ਬਾਰੇ ਪੁੱਛੋ।',
    'মই কেৱল এই মেনুৰ কথাই জানোঁ। খাদ্য, বাজেট বা বিলৰ বিষয়ে সোধক।',
  ],
  none: [
    'No matching main at that price. The lowest-priced main is the dosa at ₹129.',
    'इस बजट में कोई मुख्य व्यंजन नहीं है। सबसे सस्ता डोसा ₹129 का है।',
    'ఆ ధరలో వంటకం లేదు. దోసె ధర ₹129 నుంచి మొదలు.',
    'ਇਸ ਕੀਮਤ ’ਤੇ ਕੋਈ ਮੁੱਖ ਪਕਵਾਨ ਨਹੀਂ। ਡੋਸਾ ₹129 ਦਾ ਹੈ।',
    'এই দামত মুখ্য ব্যঞ্জন নাই। দোছাৰ দাম ₹129।',
  ],
  choices: [
    'Here’s what fits your request.',
    'ये विकल्प आपकी पसंद से मेल खाते हैं।',
    'మీకు సరిపోయే వంటకాలు ఇవి.',
    'ਇਹ ਤੁਹਾਡੀ ਪਸੰਦ ਦੇ ਵਿਕਲਪ ਹਨ।',
    'এইবোৰ আপোনাৰ পছন্দৰ লগত মিলে।',
  ],
  drink: ['Shared lassi', 'साझा लस्सी', 'లస్సీ వాటా', 'ਲੱਸੀ ਦਾ ਹਿੱਸਾ', 'লাচ্ছিৰ ভাগ'],
  offer: ['Booking offer', 'बुकिंग छूट', 'బుకింగ్ తగ్గింపు', 'ਬੁਕਿੰਗ ਛੋਟ', 'বুকিঙৰ ৰেহাই'],
  total: ['Table total', 'कुल बिल', 'మొత్తం బిల్లు', 'ਕੁੱਲ ਬਿੱਲ', 'মুঠ বিল'],
  diff: ['Price difference', 'कीमत का अंतर', 'ధర తేడా', 'ਕੀਮਤ ਦਾ ਫ਼ਰਕ', 'দামৰ পাৰ্থক্য'],
  estimate: [
    'Estimate with the shared lassi and current table choices.',
    'लस्सी और टेबल की मौजूदा पसंद के साथ अनुमान।',
    'లస్సీ, ప్రస్తుత ఆర్డర్‌తో అంచనా.',
    'ਲੱਸੀ ਤੇ ਮੌਜੂਦਾ ਆਰਡਰ ਨਾਲ ਅੰਦਾਜ਼ਾ।',
    'লাচ্ছি আৰু বৰ্তমানৰ অৰ্ডাৰৰ হিচাপ।',
  ],
};
export const copy = (key, lang = 'en') =>
  lexicon[key][Object.keys(languages).indexOf(lang)] || lexicon[key][0];
export function question(turn, lang) {
  if (turn.query) return turn.query;
  if (turn.intent === 'taste') return turn.item === 'dosa' ? languages[lang][2] : copy('about', lang);
  return copy(turn.intent, lang);
}
export const scenario = {
  ask: [{ intent: 'budget', item: 'dosa', options: ['dosa'], cap: 150 }],
  taste: [{ intent: 'taste', item: 'dosa' }],
  region: [{ intent: 'region', item: 'dosa', city: 'Delhi', usual: 1 }],
};
export const scripted = (page) => [
  ...scenario.ask,
  ...(page === 'ask' ? [] : scenario.taste),
  ...(['region', 'language', 'answer', 'mild'].includes(page) ? scenario.region : []),
];
export function requestedLanguage(text) {
  const normalized = text.toLowerCase().trim();
  // A translation request keeps the current dish and conversation.
  const names = {
    hi: /hindi|हिंदी|हिन्दी/,
    te: /telugu|తెలుగు/,
    pa: /punjabi|ਪੰਜਾਬੀ/,
    as: /assamese|অসমীয়া/,
    en: /english|अंग्रेज़ी/,
  };
  return Object.keys(names).find((code) => names[code].test(normalized));
}
export function interpret(raw, previous = {}) {
  const query = raw.trim().slice(0, 180);
  const q = query
    .toLowerCase()
    .replace(/[०-९]/g, (v) => v.charCodeAt(0) - 2406)
    .replace(/[౦-౯]/g, (v) => v.charCodeAt(0) - 3174);
  const explicit = ['dosa', 'bowl', 'biryani'].filter((_, i) =>
    [
      /dosa|dosai|podi|डोस|पोड|దోస|పొడి|ਡੋਸ|ਪੋਡੀ|দোছ|পডি/,
      /bowl|grain|बाउल|బౌల్|ਬਾਊਲ|বাটি/,
      /bir[yi]|chicken|बिरयानी|चिकन|బిర్యా|చికెన్|ਬਿਰਯਾਨੀ|বিৰিয়ানী/,
    ][i].test(q),
  );
  const item = explicit[0] || previous.item || 'dosa';
  const answer = (intent, extra = {}) => ({ query, intent, item, ...extra });
  if (
    /allerg|sesame|nuts?|dairy|lactos|gluten|vegan|egg|peanut|milk|soy|jain|safe|तिल|एलर्जी|పాలు|నువ్వు|అలెర్జీ|ਤਿਲ|ਐਲਰਜੀ|তিল|এলাৰ্জি/.test(
      q,
    )
  )
    return answer('allergies');
  if (
    explicit.length <= 1 &&
    /portion|quantity|how big|how large|how many|\bserves?\b|servings?|enough for|grams?|pieces?|ingredients?|what.{0,2}s in|customi[sz]|dish details|कितना मिलता|मात्रा|सामग्री|कितने लोग|పదార్థ|ఎంతమంది|పరిమాణం|ਮਾਤਰਾ|ਸਮੱਗਰੀ|পৰিমাণ|উপাদান/.test(
      q,
    )
  )
    return answer('taste');
  if (
    /share|split|including lassi|including drink|how much do i owe|my total|my cost|after offer|after discount|my bill|how much.+pay|with lassi|total|per head|per person|group|for (three|3)|हिस्स|बिल|వాటా|బిల్లు|ਹਿੱਸਾ|ਬਿੱਲ|ভাগ|বিল/.test(
      q,
    )
  )
    return answer('price');
  // Only compare a diner's stated heat preference. Do not infer it from location.
  const place = q.match(
    /\b(delhi|mumbai|pune|jaipur|kolkata|chennai|lucknow|chandigarh|bengaluru|bangalore|noida|patna|guwahati|kochi|bhopal|ahmedabad)\b/i,
  );
  const city = place
    ? place[0][0].toUpperCase() + place[0].slice(1)
    : /दिल्ली|ఢిల్లీ|ਦਿੱਲੀ|দিল্লী/.test(q)
      ? 'Delhi'
      : undefined;
  const heat = q.match(/([1-5])\s*(?:\/|out of)\s*5/);
  const usual = heat
    ? Number(heat[1])
    : /mild|low heat|not spicy|हल्का|कम तीख|తక్కువ కారం|ਘੱਟ ਮਿਰਚ|কম জলা/.test(q)
      ? 1
      : /medium heat|medium spic/.test(q)
        ? 3
        : /very spicy|extra hot/.test(q)
          ? 5
          : null;
  if (
    item === 'dosa' &&
    explicit.length <= 1 &&
    (city || heat || /back home|at home|my usual|used to|usually|i prefer|i like|घर पर/.test(q))
  ) {
    if (usual && (heat || !/₹|budget|under |below /.test(q))) return answer('region', { city, usual });
    if (!usual && (city || /home|usual/.test(q))) return answer('taste');
  }
  if (explicit.length > 1 || /compar|versus|\bvs\b|difference|other one|तुलना|పోల్చ|ਤੁਲਨਾ|তুলনা/.test(q)) {
    return answer('compare', { options: [item, explicit[1] || (item === 'dosa' ? 'bowl' : 'dosa')] });
  }
  const capMatch = q.replace(/(\d),(\d{3})/g, '$1$2').match(/\d{1,5}(?:\.\d{1,2})?/);
  const cap = capMatch ? Math.floor(Number(capMatch[0])) : undefined;
  const meat = /non[ -]?veg|meat|chicken/.test(q);
  const veg = !meat && /veg|शाकाहार|శాకాహార|ਸ਼ਾਕਾਹਾਰੀ|নিৰামিষ/.test(q);
  const soft =
    /on the side|separate|less (spic|heat|chill)|no (spic|chill)|not hot|kam teekha|takkuva|mild(er)?|not (too )?spicy|low spice|कम तीखा|अलग|తక్కువ|విడిగా|ਵੱਖਰੀ|ਘੱਟ|বেলেগে|কম জলা/.test(
      q,
    );
  if (
    Number.isFinite(cap) ||
    (!explicit.length &&
      (veg ||
        meat ||
        /recommend|suggest|cheap|budget|options|menu|best|what can i (eat|order)|pick for me|i am hungry|something light|popular/.test(
          q,
        )))
  ) {
    const opts = (explicit.length ? explicit : ['dosa', 'bowl', 'biryani']).filter(
      (k) =>
        (!veg || k !== 'biryani') &&
        (!meat || k === 'biryani') &&
        (!soft || k !== 'biryani') &&
        (!Number.isFinite(cap) ||
          (/under|below|less than|से कम|లోపు/.test(q) ? dishes[k].price < cap : dishes[k].price <= cap)),
    );
    if (!opts.length) return answer('none', { specific: !!(meat || explicit.length) });
    return answer('budget', {
      options: opts,
      item: opts[0],
      cap: cap || undefined,
      side: soft && opts.includes('dosa'),
    });
  }
  if (soft && item === 'dosa') return answer('mild');
  if (/price|cost|how much|rupees|कीमत|ధర|ਕੀਮਤ|দাম/.test(q))
    return answer('budget', { options: [item] });
  if (
    explicit.length ||
    soft ||
    /heat|spic|hot|taste|flavou?r|made of|kaisa|swad|teekha|kaaram|karam|entha|ruchi|ingredient|crisp|describe|what is it|तीख|स्वाद|కారం|రుచి|ਸੁਆਦ|ਤਿੱਖਾ|জলা|সোৱাদ/.test(
      q,
    )
  )
    return answer('taste');
  return answer('unknown');
}
export function describe(turn, lang = 'en', choices = {}) {
  const { item, intent, options } = turn;
  const t = (key) => copy(key, lang);
  const result = (text, cards = [], rows = []) => ({ text, cards, rows });

  switch (intent) {
    case 'taste':
      return result(item === 'dosa' ? languages[lang][3] : t(item), [item]);
    case 'budget':
      return result(options.length === 1 && item === 'dosa' ? t('pick') : t('choices'), options);
    case 'region':
      return result(t('local'), ['dosa']);
    case 'mild':
      return result(t('noted'), ['dosa']);
    case 'allergies':
      return result((item === 'dosa' ? languages[lang][5] + '. ' : '') + t('staff'));
    case 'compare': {
      const [a, b] = options;
      return result(t('diff') + ' · ' + money(Math.abs(dishes[b].price - dishes[a].price)), options);
    }
    case 'price': {
      const check = bill(false, item, choices.guests, choices.walkIn ? 0 : choices.rate);
      const { me } = check;
      return result(
        t('estimate'),
        [item],
        [
          [me.dish, money(me.price)],
          [t('drink'), '+' + money(me.drink)],
          ...(me.saving ? [[t('offer'), '−' + money(me.saving)]] : []),
          [t('price'), money(me.share)],
          [t('total'), money(check.total)],
        ],
      );
    }
    case 'veg':
      return result(t('choices'), ['dosa', 'bowl']);
    case 'none':
      return result(
        turn.specific && lang === 'en'
          ? 'That choice doesn’t fit these filters. Try a different main or change the budget.'
          : t('none'),
      );
    default:
      return result(t('unknown'));
  }
}
export function heatFor(item, lang) {
  return item === 'dosa' ? languages[lang][4] : copy(item === 'bowl' ? 'low' : 'hot', lang);
}
