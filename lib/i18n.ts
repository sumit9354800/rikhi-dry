/* ==========================================================================
   ✏️ TRANSLATIONS: English / हिन्दी / ਪੰਜਾਬੀ
   Change any wording here (keep the same key in all three languages).
   Product names are translated in data/products.json.
   ========================================================================== */

export type Lang = "en" | "hi" | "pa";

const en = {
  "nav.home": "Home", "nav.shop": "Shop", "nav.gifts": "Gifting", "nav.about": "Our Story",
  "nav.reviews": "Reviews", "nav.contact": "Visit Us",
  "cta.order": "Order on WhatsApp", "cta.visit": "Visit the Store", "cta.shop": "Explore the Shop", "cta.menu": "Menu",

  "hero.badge": "Taazgi aur Bharosa · Civil Lines, Ludhiana",
  "hero.l1": "Purity you can taste.",
  "hero.l2": "Trust you can gift.",
  "hero.lead": "Premium dry fruits, festive gift trays and royal jar sets from your family store on Main Hambran Road, Ludhiana.",
  "hero.t1": "Fresh stock", "hero.t2": "Hygienically packed", "hero.t3": "Fair prices", "hero.t4": "Home delivery",
  "hero.scroll": "Scroll",

  "col.eyebrow": "The Collection", "col.title": "Taazgi in every handful",
  "col.sub": "Badam, kaju, akhrot, pista and more, plus gift trays that make every occasion feel special.",
  "col.view": "View",

  "shop.eyebrow": "Shop", "shop.title": "Build your order",
  "shop.sub": "Pick what you like and add it to your list. Then send it to us on WhatsApp and we'll confirm the price and delivery.",
  "shop.all": "All", "shop.add": "Add to order", "shop.added": "Added", "shop.ask": "Price on request", "shop.size": "Size",

  "gift.eyebrow": "Gifting", "gift.title": "Gifts that say <em>shagun</em>",
  "gift.sub": "Golden and silver platters, filled the way you want, for your budget and quantity.",
  "gift.o1.t": "Diwali Hampers", "gift.o1.d": "Ornate golden trays for family, friends and clients.",
  "gift.o2.t": "Wedding & Shagun", "gift.o2.d": "Platters for shagun, milni, roka and return gifts.",
  "gift.o3.t": "Lohri, Rakhi & Gurpurab", "gift.o3.d": "Festive trays that look as good as they taste.",
  "gift.o4.t": "Corporate Gifting", "gift.o4.d": "Bulk trays and jar sets, packed and ready on time.",
  "gift.cta": "Customise your gift tray",

  "why.eyebrow": "Our Promise", "why.title": "Why Ludhiana shops with us",
  "why.q.t": "Quality Checked", "why.q.d": "Every batch is checked before it reaches our shelves.",
  "why.f.t": "Fresh Stock", "why.f.d": "Regular restocking, so what you take home is fresh.",
  "why.w.t": "Honest Weights", "why.w.d": "Full weight, every time. What you pay for is what you get.",
  "why.b.t": "Bulk & Wholesale Rates", "why.b.d": "Special rates for shops, functions and large orders.",
  "why.d.t": "Home Delivery in Ludhiana", "why.d.d": "Order on WhatsApp and we'll bring it to your door.",
  "why.t.t": "Trusted Family Store", "why.t.d": "A family-run shop serving Ludhiana families.",

  "bulk.eyebrow": "Bulk · Wholesale · Corporate", "bulk.title": "Planning a big order?",
  "bulk.sub": "Tell us what you need. Your enquiry opens in WhatsApp, ready to send, and we'll reply with options and rates.",
  "bulk.p1": "Wedding & shagun platters", "bulk.p2": "Diwali corporate gifting", "bulk.p3": "Wholesale for shops & caterers", "bulk.p4": "Custom packing",
  "form.name": "Your name", "form.phone": "Phone number", "form.type": "Enquiry type",
  "form.t1": "Bulk order", "form.t2": "Wholesale", "form.t3": "Corporate gifting", "form.t4": "Wedding / festive trays",
  "form.req": "Your requirement", "form.req.ph": "e.g. 50 Diwali trays, budget per tray, delivery date",
  "form.send": "Send enquiry on WhatsApp", "form.err": "Please fill in your name, a 10-digit phone number and your requirement.",

  "about.eyebrow": "Our Story", "about.title": "A family store, built on trust",
  "about.quote": "We pack every order the way we would for our own home.",
  "about.p1": "At Rikhi Dry Fruits, we serve the families of Ludhiana from our shop on Main Hambran Road, Green Park. Whether it's almonds for the winter, a box of kaju for guests or a golden tray for shagun, each order is packed with care.",
  "about.p2": "Walk in, call or just send us a WhatsApp. You'll find the same warm welcome every time.",
  "about.sign": "The Rikhi Family", "about.owner": "Owner's photo",

  "rev.eyebrow": "Kind Words", "rev.title": "What our customers say",
  "rev.sample": "Sample review", "rev.google": "See us on Google Maps",

  "gal.eyebrow": "Gallery", "gal.title": "A look inside",

  "con.eyebrow": "Visit Us", "con.title": "Come by, call or WhatsApp",
  "con.address": "Address", "con.phone": "Phone & WhatsApp", "con.hours": "Store timings",
  "con.call": "Call now", "con.wa": "WhatsApp us", "con.dir": "Get directions",

  "foot.tag": "Purity you can taste. Trust you can gift.", "foot.links": "Explore", "foot.reach": "Reach us",
  "foot.follow": "Follow", "foot.rights": "All rights reserved.",

  "cart.title": "Your order", "cart.empty": "Your list is empty. Add dry fruits or gift trays to build your WhatsApp order.",
  "cart.name": "Your name (optional)", "cart.addr": "Delivery address (optional)",
  "cart.note": "Prices and availability are confirmed with you on WhatsApp before delivery.",
  "cart.send": "Send order on WhatsApp", "cart.clear": "Clear list", "cart.total": "Estimated total", "cart.items": "items",
  "mob.call": "Call", "mob.wa": "WhatsApp", "mob.order": "My order",
};

export type Key = keyof typeof en;

const hi: Record<Key, string> = {
  "nav.home": "होम", "nav.shop": "शॉप", "nav.gifts": "गिफ्टिंग", "nav.about": "हमारी कहानी",
  "nav.reviews": "समीक्षाएँ", "nav.contact": "हमसे मिलें",
  "cta.order": "व्हाट्सऐप पर ऑर्डर करें", "cta.visit": "दुकान पर आएँ", "cta.shop": "शॉप देखें", "cta.menu": "मेनू",

  "hero.badge": "ताज़गी और भरोसा · सिविल लाइंस, लुधियाना",
  "hero.l1": "शुद्धता जिसका स्वाद चखें।",
  "hero.l2": "भरोसा जो तोहफ़े में दें।",
  "hero.lead": "प्रीमियम ड्राई फ्रूट्स, त्योहारों की गिफ्ट ट्रे और रॉयल जार सेट, मेन हंबड़ां रोड, लुधियाना की आपकी पारिवारिक दुकान से।",
  "hero.t1": "ताज़ा स्टॉक", "hero.t2": "साफ़-सुथरी पैकिंग", "hero.t3": "उचित दाम", "hero.t4": "होम डिलीवरी",
  "hero.scroll": "नीचे देखें",

  "col.eyebrow": "हमारा कलेक्शन", "col.title": "हर मुट्ठी में ताज़गी",
  "col.sub": "बादाम, काजू, अखरोट, पिस्ता और बहुत कुछ, साथ में गिफ्ट ट्रे जो हर मौके को ख़ास बना दें।",
  "col.view": "देखें",

  "shop.eyebrow": "शॉप", "shop.title": "अपना ऑर्डर बनाएँ",
  "shop.sub": "जो पसंद हो, सूची में जोड़ें और व्हाट्सऐप पर भेजें। हम दाम और डिलीवरी कन्फ़र्म करेंगे।",
  "shop.all": "सभी", "shop.add": "ऑर्डर में जोड़ें", "shop.added": "जुड़ गया", "shop.ask": "दाम पूछें", "shop.size": "साइज़",

  "gift.eyebrow": "तोहफ़े", "gift.title": "तोहफ़े जो कहें <em>शगुन</em>",
  "gift.sub": "सुनहरी और चाँदी रंग की थालें, आपकी पसंद, बजट और मात्रा के अनुसार भरी हुई।",
  "gift.o1.t": "दिवाली हैंपर", "gift.o1.d": "परिवार, दोस्तों और क्लाइंट्स के लिए सुनहरी ट्रे।",
  "gift.o2.t": "शादी और शगुन", "gift.o2.d": "शगुन, मिलनी, रोका और रिटर्न गिफ्ट के लिए थाल।",
  "gift.o3.t": "लोहड़ी, राखी और गुरपुरब", "gift.o3.d": "त्योहारों की ट्रे जो देखने में भी उतनी ही सुंदर।",
  "gift.o4.t": "कॉर्पोरेट गिफ्टिंग", "gift.o4.d": "बल्क ट्रे और जार सेट, समय पर तैयार।",
  "gift.cta": "अपनी गिफ्ट ट्रे बनवाएँ",

  "why.eyebrow": "हमारा वादा", "why.title": "लुधियाना हमसे क्यों खरीदता है",
  "why.q.t": "जाँची-परखी क्वालिटी", "why.q.d": "हर खेप शेल्फ़ पर आने से पहले जाँची जाती है।",
  "why.f.t": "ताज़ा स्टॉक", "why.f.d": "नियमित नया स्टॉक, ताकि आप घर ताज़ा सामान ले जाएँ।",
  "why.w.t": "पूरा वज़न", "why.w.d": "हर बार पूरा वज़न। जितना दाम, उतना सामान।",
  "why.b.t": "थोक और होलसेल दाम", "why.b.d": "दुकानों, समारोहों और बड़े ऑर्डर के लिए ख़ास दाम।",
  "why.d.t": "लुधियाना में होम डिलीवरी", "why.d.d": "व्हाट्सऐप पर ऑर्डर करें, हम घर तक पहुँचाएँगे।",
  "why.t.t": "भरोसेमंद पारिवारिक दुकान", "why.t.d": "लुधियाना के परिवारों की सेवा में एक पारिवारिक दुकान।",

  "bulk.eyebrow": "थोक · होलसेल · कॉर्पोरेट", "bulk.title": "बड़ा ऑर्डर देना है?",
  "bulk.sub": "अपनी ज़रूरत बताएँ। आपका संदेश व्हाट्सऐप में भेजने के लिए तैयार खुलेगा, और हम विकल्प और दाम के साथ जवाब देंगे।",
  "bulk.p1": "शादी और शगुन थाल", "bulk.p2": "दिवाली कॉर्पोरेट गिफ्टिंग", "bulk.p3": "दुकानों और कैटरर्स के लिए होलसेल", "bulk.p4": "कस्टम पैकिंग",
  "form.name": "आपका नाम", "form.phone": "फ़ोन नंबर", "form.type": "पूछताछ का प्रकार",
  "form.t1": "बल्क ऑर्डर", "form.t2": "होलसेल", "form.t3": "कॉर्पोरेट गिफ्टिंग", "form.t4": "शादी / त्योहार ट्रे",
  "form.req": "आपकी ज़रूरत", "form.req.ph": "जैसे 50 दिवाली ट्रे, प्रति ट्रे बजट, डिलीवरी की तारीख़",
  "form.send": "व्हाट्सऐप पर पूछताछ भेजें", "form.err": "कृपया नाम, 10 अंकों का फ़ोन नंबर और ज़रूरत भरें।",

  "about.eyebrow": "हमारी कहानी", "about.title": "भरोसे पर बनी एक पारिवारिक दुकान",
  "about.quote": "हर ऑर्डर हम वैसे ही पैक करते हैं, जैसे अपने घर के लिए।",
  "about.p1": "रिखी ड्राई फ्रूट्स में हम मेन हंबड़ां रोड, ग्रीन पार्क की अपनी दुकान से लुधियाना के परिवारों की सेवा करते हैं। सर्दियों के लिए बादाम हों, मेहमानों के लिए काजू का डिब्बा या शगुन की सुनहरी ट्रे, हर ऑर्डर पूरे ध्यान से पैक होता है।",
  "about.p2": "दुकान पर आइए, कॉल कीजिए या बस व्हाट्सऐप कीजिए। हर बार वही अपनापन मिलेगा।",
  "about.sign": "रिखी परिवार", "about.owner": "मालिक की फ़ोटो",

  "rev.eyebrow": "आपके शब्द", "rev.title": "हमारे ग्राहक क्या कहते हैं",
  "rev.sample": "नमूना समीक्षा", "rev.google": "गूगल मैप्स पर देखें",

  "gal.eyebrow": "गैलरी", "gal.title": "दुकान की एक झलक",

  "con.eyebrow": "हमसे मिलें", "con.title": "आइए, कॉल करें या व्हाट्सऐप करें",
  "con.address": "पता", "con.phone": "फ़ोन और व्हाट्सऐप", "con.hours": "दुकान का समय",
  "con.call": "अभी कॉल करें", "con.wa": "व्हाट्सऐप करें", "con.dir": "रास्ता देखें",

  "foot.tag": "शुद्धता जिसका स्वाद चखें। भरोसा जो तोहफ़े में दें।", "foot.links": "देखें", "foot.reach": "हम तक पहुँचें",
  "foot.follow": "फ़ॉलो करें", "foot.rights": "सर्वाधिकार सुरक्षित।",

  "cart.title": "आपका ऑर्डर", "cart.empty": "आपकी सूची ख़ाली है। व्हाट्सऐप ऑर्डर बनाने के लिए ड्राई फ्रूट्स या गिफ्ट ट्रे जोड़ें।",
  "cart.name": "आपका नाम (वैकल्पिक)", "cart.addr": "डिलीवरी का पता (वैकल्पिक)",
  "cart.note": "दाम और उपलब्धता डिलीवरी से पहले व्हाट्सऐप पर कन्फ़र्म की जाती है।",
  "cart.send": "व्हाट्सऐप पर ऑर्डर भेजें", "cart.clear": "सूची साफ़ करें", "cart.total": "अनुमानित कुल", "cart.items": "आइटम",
  "mob.call": "कॉल", "mob.wa": "व्हाट्सऐप", "mob.order": "मेरा ऑर्डर",
};

const pa: Record<Key, string> = {
  "nav.home": "ਹੋਮ", "nav.shop": "ਸ਼ਾਪ", "nav.gifts": "ਗਿਫ਼ਟਿੰਗ", "nav.about": "ਸਾਡੀ ਕਹਾਣੀ",
  "nav.reviews": "ਰਿਵਿਊ", "nav.contact": "ਸਾਨੂੰ ਮਿਲੋ",
  "cta.order": "ਵਟਸਐਪ 'ਤੇ ਆਰਡਰ ਕਰੋ", "cta.visit": "ਦੁਕਾਨ 'ਤੇ ਆਓ", "cta.shop": "ਸ਼ਾਪ ਵੇਖੋ", "cta.menu": "ਮੀਨੂ",

  "hero.badge": "ਤਾਜ਼ਗੀ ਤੇ ਭਰੋਸਾ · ਸਿਵਲ ਲਾਈਨਜ਼, ਲੁਧਿਆਣਾ",
  "hero.l1": "ਸ਼ੁੱਧਤਾ ਜਿਸਦਾ ਸੁਆਦ ਚੱਖੋ।",
  "hero.l2": "ਭਰੋਸਾ ਜੋ ਤੋਹਫ਼ੇ ਵਿੱਚ ਦਿਓ।",
  "hero.lead": "ਪ੍ਰੀਮੀਅਮ ਡਰਾਈ ਫਰੂਟ, ਤਿਉਹਾਰਾਂ ਦੀਆਂ ਗਿਫ਼ਟ ਟ੍ਰੇਆਂ ਅਤੇ ਰੌਇਲ ਜਾਰ ਸੈੱਟ, ਮੇਨ ਹੰਬੜਾਂ ਰੋਡ, ਲੁਧਿਆਣਾ ਦੀ ਤੁਹਾਡੀ ਪਰਿਵਾਰਕ ਦੁਕਾਨ ਤੋਂ।",
  "hero.t1": "ਤਾਜ਼ਾ ਸਟਾਕ", "hero.t2": "ਸਾਫ਼-ਸੁਥਰੀ ਪੈਕਿੰਗ", "hero.t3": "ਵਾਜਬ ਭਾਅ", "hero.t4": "ਹੋਮ ਡਿਲੀਵਰੀ",
  "hero.scroll": "ਹੇਠਾਂ ਵੇਖੋ",

  "col.eyebrow": "ਸਾਡਾ ਕਲੈਕਸ਼ਨ", "col.title": "ਹਰ ਮੁੱਠੀ ਵਿੱਚ ਤਾਜ਼ਗੀ",
  "col.sub": "ਬਦਾਮ, ਕਾਜੂ, ਅਖਰੋਟ, ਪਿਸਤਾ ਅਤੇ ਹੋਰ ਬਹੁਤ ਕੁਝ, ਨਾਲ ਗਿਫ਼ਟ ਟ੍ਰੇਆਂ ਜੋ ਹਰ ਮੌਕੇ ਨੂੰ ਖ਼ਾਸ ਬਣਾਉਣ।",
  "col.view": "ਵੇਖੋ",

  "shop.eyebrow": "ਸ਼ਾਪ", "shop.title": "ਆਪਣਾ ਆਰਡਰ ਬਣਾਓ",
  "shop.sub": "ਜੋ ਪਸੰਦ ਹੋਵੇ, ਸੂਚੀ ਵਿੱਚ ਜੋੜੋ ਅਤੇ ਵਟਸਐਪ 'ਤੇ ਭੇਜੋ। ਅਸੀਂ ਭਾਅ ਅਤੇ ਡਿਲੀਵਰੀ ਪੱਕੀ ਕਰਾਂਗੇ।",
  "shop.all": "ਸਭ", "shop.add": "ਆਰਡਰ ਵਿੱਚ ਜੋੜੋ", "shop.added": "ਜੁੜ ਗਿਆ", "shop.ask": "ਭਾਅ ਪੁੱਛੋ", "shop.size": "ਸਾਈਜ਼",

  "gift.eyebrow": "ਤੋਹਫ਼ੇ", "gift.title": "ਤੋਹਫ਼ੇ ਜੋ ਕਹਿਣ <em>ਸ਼ਗਨ</em>",
  "gift.sub": "ਸੁਨਹਿਰੀ ਅਤੇ ਚਾਂਦੀ ਰੰਗ ਦੇ ਥਾਲ, ਤੁਹਾਡੀ ਪਸੰਦ, ਬਜਟ ਅਤੇ ਗਿਣਤੀ ਮੁਤਾਬਕ ਭਰੇ ਹੋਏ।",
  "gift.o1.t": "ਦੀਵਾਲੀ ਹੈਂਪਰ", "gift.o1.d": "ਪਰਿਵਾਰ, ਦੋਸਤਾਂ ਅਤੇ ਕਲਾਇੰਟਾਂ ਲਈ ਸੁਨਹਿਰੀ ਟ੍ਰੇਆਂ।",
  "gift.o2.t": "ਵਿਆਹ ਅਤੇ ਸ਼ਗਨ", "gift.o2.d": "ਸ਼ਗਨ, ਮਿਲਣੀ, ਰੋਕਾ ਅਤੇ ਰਿਟਰਨ ਗਿਫ਼ਟ ਲਈ ਥਾਲ।",
  "gift.o3.t": "ਲੋਹੜੀ, ਰੱਖੜੀ ਅਤੇ ਗੁਰਪੁਰਬ", "gift.o3.d": "ਤਿਉਹਾਰਾਂ ਦੀਆਂ ਟ੍ਰੇਆਂ ਜੋ ਵੇਖਣ ਵਿੱਚ ਵੀ ਓਨੀਆਂ ਹੀ ਸੋਹਣੀਆਂ।",
  "gift.o4.t": "ਕਾਰਪੋਰੇਟ ਗਿਫ਼ਟਿੰਗ", "gift.o4.d": "ਬਲਕ ਟ੍ਰੇਆਂ ਅਤੇ ਜਾਰ ਸੈੱਟ, ਸਮੇਂ ਸਿਰ ਤਿਆਰ।",
  "gift.cta": "ਆਪਣੀ ਗਿਫ਼ਟ ਟ੍ਰੇ ਬਣਵਾਓ",

  "why.eyebrow": "ਸਾਡਾ ਵਾਅਦਾ", "why.title": "ਲੁਧਿਆਣਾ ਸਾਡੇ ਤੋਂ ਕਿਉਂ ਖਰੀਦਦਾ ਹੈ",
  "why.q.t": "ਜਾਂਚੀ-ਪਰਖੀ ਕੁਆਲਿਟੀ", "why.q.d": "ਹਰ ਖੇਪ ਸ਼ੈਲਫ਼ 'ਤੇ ਆਉਣ ਤੋਂ ਪਹਿਲਾਂ ਜਾਂਚੀ ਜਾਂਦੀ ਹੈ।",
  "why.f.t": "ਤਾਜ਼ਾ ਸਟਾਕ", "why.f.d": "ਨਿਯਮਤ ਨਵਾਂ ਸਟਾਕ, ਤਾਂ ਜੋ ਤੁਸੀਂ ਘਰ ਤਾਜ਼ਾ ਸਮਾਨ ਲੈ ਜਾਓ।",
  "why.w.t": "ਪੂਰਾ ਵਜ਼ਨ", "why.w.d": "ਹਰ ਵਾਰ ਪੂਰਾ ਵਜ਼ਨ। ਜਿੰਨਾ ਭਾਅ, ਉਨਾ ਸਮਾਨ।",
  "why.b.t": "ਥੋਕ ਅਤੇ ਹੋਲਸੇਲ ਭਾਅ", "why.b.d": "ਦੁਕਾਨਾਂ, ਸਮਾਗਮਾਂ ਅਤੇ ਵੱਡੇ ਆਰਡਰਾਂ ਲਈ ਖ਼ਾਸ ਭਾਅ।",
  "why.d.t": "ਲੁਧਿਆਣੇ ਵਿੱਚ ਹੋਮ ਡਿਲੀਵਰੀ", "why.d.d": "ਵਟਸਐਪ 'ਤੇ ਆਰਡਰ ਕਰੋ, ਅਸੀਂ ਘਰ ਤੱਕ ਪਹੁੰਚਾਵਾਂਗੇ।",
  "why.t.t": "ਭਰੋਸੇਯੋਗ ਪਰਿਵਾਰਕ ਦੁਕਾਨ", "why.t.d": "ਲੁਧਿਆਣੇ ਦੇ ਪਰਿਵਾਰਾਂ ਦੀ ਸੇਵਾ ਵਿੱਚ ਇੱਕ ਪਰਿਵਾਰਕ ਦੁਕਾਨ।",

  "bulk.eyebrow": "ਥੋਕ · ਹੋਲਸੇਲ · ਕਾਰਪੋਰੇਟ", "bulk.title": "ਵੱਡਾ ਆਰਡਰ ਦੇਣਾ ਹੈ?",
  "bulk.sub": "ਆਪਣੀ ਲੋੜ ਦੱਸੋ। ਤੁਹਾਡਾ ਸੁਨੇਹਾ ਵਟਸਐਪ ਵਿੱਚ ਭੇਜਣ ਲਈ ਤਿਆਰ ਖੁੱਲ੍ਹੇਗਾ, ਅਤੇ ਅਸੀਂ ਵਿਕਲਪਾਂ ਅਤੇ ਭਾਅ ਨਾਲ ਜਵਾਬ ਦਿਆਂਗੇ।",
  "bulk.p1": "ਵਿਆਹ ਅਤੇ ਸ਼ਗਨ ਥਾਲ", "bulk.p2": "ਦੀਵਾਲੀ ਕਾਰਪੋਰੇਟ ਗਿਫ਼ਟਿੰਗ", "bulk.p3": "ਦੁਕਾਨਾਂ ਅਤੇ ਕੈਟਰਰਾਂ ਲਈ ਹੋਲਸੇਲ", "bulk.p4": "ਕਸਟਮ ਪੈਕਿੰਗ",
  "form.name": "ਤੁਹਾਡਾ ਨਾਮ", "form.phone": "ਫ਼ੋਨ ਨੰਬਰ", "form.type": "ਪੁੱਛਗਿੱਛ ਦੀ ਕਿਸਮ",
  "form.t1": "ਬਲਕ ਆਰਡਰ", "form.t2": "ਹੋਲਸੇਲ", "form.t3": "ਕਾਰਪੋਰੇਟ ਗਿਫ਼ਟਿੰਗ", "form.t4": "ਵਿਆਹ / ਤਿਉਹਾਰ ਟ੍ਰੇਆਂ",
  "form.req": "ਤੁਹਾਡੀ ਲੋੜ", "form.req.ph": "ਜਿਵੇਂ 50 ਦੀਵਾਲੀ ਟ੍ਰੇਆਂ, ਪ੍ਰਤੀ ਟ੍ਰੇ ਬਜਟ, ਡਿਲੀਵਰੀ ਦੀ ਤਾਰੀਖ਼",
  "form.send": "ਵਟਸਐਪ 'ਤੇ ਪੁੱਛਗਿੱਛ ਭੇਜੋ", "form.err": "ਕਿਰਪਾ ਕਰਕੇ ਨਾਮ, 10 ਅੰਕਾਂ ਦਾ ਫ਼ੋਨ ਨੰਬਰ ਅਤੇ ਲੋੜ ਭਰੋ।",

  "about.eyebrow": "ਸਾਡੀ ਕਹਾਣੀ", "about.title": "ਭਰੋਸੇ 'ਤੇ ਬਣੀ ਇੱਕ ਪਰਿਵਾਰਕ ਦੁਕਾਨ",
  "about.quote": "ਹਰ ਆਰਡਰ ਅਸੀਂ ਉਵੇਂ ਹੀ ਪੈਕ ਕਰਦੇ ਹਾਂ, ਜਿਵੇਂ ਆਪਣੇ ਘਰ ਲਈ।",
  "about.p1": "ਰਿਖੀ ਡਰਾਈ ਫਰੂਟਸ ਵਿੱਚ ਅਸੀਂ ਮੇਨ ਹੰਬੜਾਂ ਰੋਡ, ਗ੍ਰੀਨ ਪਾਰਕ ਦੀ ਆਪਣੀ ਦੁਕਾਨ ਤੋਂ ਲੁਧਿਆਣੇ ਦੇ ਪਰਿਵਾਰਾਂ ਦੀ ਸੇਵਾ ਕਰਦੇ ਹਾਂ। ਸਰਦੀਆਂ ਲਈ ਬਦਾਮ ਹੋਣ, ਮਹਿਮਾਨਾਂ ਲਈ ਕਾਜੂ ਦਾ ਡੱਬਾ ਜਾਂ ਸ਼ਗਨ ਦੀ ਸੁਨਹਿਰੀ ਟ੍ਰੇ, ਹਰ ਆਰਡਰ ਪੂਰੇ ਧਿਆਨ ਨਾਲ ਪੈਕ ਹੁੰਦਾ ਹੈ।",
  "about.p2": "ਦੁਕਾਨ 'ਤੇ ਆਓ, ਕਾਲ ਕਰੋ ਜਾਂ ਬੱਸ ਵਟਸਐਪ ਕਰੋ। ਹਰ ਵਾਰ ਉਹੀ ਅਪਣੱਤ ਮਿਲੇਗੀ।",
  "about.sign": "ਰਿਖੀ ਪਰਿਵਾਰ", "about.owner": "ਮਾਲਕ ਦੀ ਫ਼ੋਟੋ",

  "rev.eyebrow": "ਤੁਹਾਡੇ ਸ਼ਬਦ", "rev.title": "ਸਾਡੇ ਗਾਹਕ ਕੀ ਕਹਿੰਦੇ ਹਨ",
  "rev.sample": "ਨਮੂਨਾ ਰਿਵਿਊ", "rev.google": "ਗੂਗਲ ਮੈਪਸ 'ਤੇ ਵੇਖੋ",

  "gal.eyebrow": "ਗੈਲਰੀ", "gal.title": "ਦੁਕਾਨ ਦੀ ਇੱਕ ਝਲਕ",

  "con.eyebrow": "ਸਾਨੂੰ ਮਿਲੋ", "con.title": "ਆਓ, ਕਾਲ ਕਰੋ ਜਾਂ ਵਟਸਐਪ ਕਰੋ",
  "con.address": "ਪਤਾ", "con.phone": "ਫ਼ੋਨ ਅਤੇ ਵਟਸਐਪ", "con.hours": "ਦੁਕਾਨ ਦਾ ਸਮਾਂ",
  "con.call": "ਹੁਣੇ ਕਾਲ ਕਰੋ", "con.wa": "ਵਟਸਐਪ ਕਰੋ", "con.dir": "ਰਸਤਾ ਵੇਖੋ",

  "foot.tag": "ਸ਼ੁੱਧਤਾ ਜਿਸਦਾ ਸੁਆਦ ਚੱਖੋ। ਭਰੋਸਾ ਜੋ ਤੋਹਫ਼ੇ ਵਿੱਚ ਦਿਓ।", "foot.links": "ਵੇਖੋ", "foot.reach": "ਸਾਡੇ ਤੱਕ ਪਹੁੰਚੋ",
  "foot.follow": "ਫ਼ੌਲੋ ਕਰੋ", "foot.rights": "ਸਾਰੇ ਹੱਕ ਰਾਖਵੇਂ ਹਨ।",

  "cart.title": "ਤੁਹਾਡਾ ਆਰਡਰ", "cart.empty": "ਤੁਹਾਡੀ ਸੂਚੀ ਖ਼ਾਲੀ ਹੈ। ਵਟਸਐਪ ਆਰਡਰ ਬਣਾਉਣ ਲਈ ਡਰਾਈ ਫਰੂਟ ਜਾਂ ਗਿਫ਼ਟ ਟ੍ਰੇਆਂ ਜੋੜੋ।",
  "cart.name": "ਤੁਹਾਡਾ ਨਾਮ (ਵਿਕਲਪਿਕ)", "cart.addr": "ਡਿਲੀਵਰੀ ਦਾ ਪਤਾ (ਵਿਕਲਪਿਕ)",
  "cart.note": "ਭਾਅ ਅਤੇ ਉਪਲਬਧਤਾ ਡਿਲੀਵਰੀ ਤੋਂ ਪਹਿਲਾਂ ਵਟਸਐਪ 'ਤੇ ਪੱਕੀ ਕੀਤੀ ਜਾਂਦੀ ਹੈ।",
  "cart.send": "ਵਟਸਐਪ 'ਤੇ ਆਰਡਰ ਭੇਜੋ", "cart.clear": "ਸੂਚੀ ਸਾਫ਼ ਕਰੋ", "cart.total": "ਅੰਦਾਜ਼ਨ ਕੁੱਲ", "cart.items": "ਆਈਟਮ",
  "mob.call": "ਕਾਲ", "mob.wa": "ਵਟਸਐਪ", "mob.order": "ਮੇਰਾ ਆਰਡਰ",
};

export const DICT: Record<Lang, Record<Key, string>> = { en, hi, pa };
