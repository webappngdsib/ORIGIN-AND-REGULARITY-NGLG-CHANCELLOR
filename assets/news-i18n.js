/* News translations — all five site languages. */
(function () {
  var news = {
  "en": {
    "corfuNewsNav": "News",
    "corfuDate": "19 December 2026",
    "corfuTitle": "Semi-Annual Grand Communication in Corfu",
    "corfuSubtitle": "National Grand Lodge of Greece · Corfu, Greece",
    "corfuLead": "On Saturday, 19 December 2026, the National Grand Lodge of Greece held its Semi-Annual Grand Communication on the historic island of Corfu. The gathering brought Brethren together in a spirit of ceremonial dignity, fellowship and commitment to the principles of Regular Freemasonry.",
    "corfuGalleryTitle": "Moments from the Grand Communication",
    "corfuHeroCaption": "The Grand Communication assembled in Corfu",
    "corfuPhoto0": "The ceremonial procession",
    "corfuPhoto2": "Brotherhood and fellowship",
    "corfuPhoto3": "The ceremonial entrance",
    "corfuPhoto4": "Grand Officers in ceremonial regalia",
    "corfuPhoto5": "A moment of fraternal exchange",
    "corfuCoverLink": "Latest news · Corfu, 19 December 2026"
  },
  "es": {
    "corfuNewsNav": "Noticias",
    "corfuDate": "19 de diciembre de 2026",
    "corfuTitle": "Tenida Semestral de la Gran Logia en Corfú",
    "corfuSubtitle": "Gran Logia Nacional de Grecia · Corfú, Grecia",
    "corfuLead": "El sábado 19 de diciembre de 2026, la Gran Logia Nacional de Grecia celebró su Tenida Semestral en la histórica isla de Corfú. El encuentro reunió a los Hermanos en un espíritu de solemnidad ceremonial, fraternidad y compromiso con los principios de la Masonería Regular.",
    "corfuGalleryTitle": "Momentos de la Tenida",
    "corfuHeroCaption": "La Gran Logia reunida en Corfú",
    "corfuPhoto0": "La procesión ceremonial",
    "corfuPhoto2": "Hermandad y fraternidad",
    "corfuPhoto3": "La entrada ceremonial",
    "corfuPhoto4": "Grandes Oficiales con sus insignias",
    "corfuPhoto5": "Un momento de intercambio fraternal",
    "corfuCoverLink": "Últimas noticias · Corfú, 19 de diciembre de 2026"
  },
  "pt": {
    "corfuNewsNav": "Notícias",
    "corfuDate": "19 de dezembro de 2026",
    "corfuTitle": "Sessão Semestral da Grande Loja em Corfu",
    "corfuSubtitle": "Grande Loja Nacional da Grécia · Corfu, Grécia",
    "corfuLead": "No sábado, 19 de dezembro de 2026, a Grande Loja Nacional da Grécia realizou a sua Sessão Semestral na histórica ilha de Corfu. O encontro reuniu Irmãos num espírito de solenidade cerimonial, fraternidade e compromisso com os princípios da Maçonaria Regular.",
    "corfuGalleryTitle": "Momentos da Sessão",
    "corfuHeroCaption": "A Grande Loja reunida em Corfu",
    "corfuPhoto0": "A procissão cerimonial",
    "corfuPhoto2": "Irmandade e fraternidade",
    "corfuPhoto3": "A entrada cerimonial",
    "corfuPhoto4": "Grandes Oficiais com as suas insígnias",
    "corfuPhoto5": "Um momento de intercâmbio fraterno",
    "corfuCoverLink": "Últimas notícias · Corfu, 19 de dezembro de 2026"
  },
  "he": {
    "corfuNewsNav": "חדשות",
    "corfuDate": "19 בדצמבר 2026",
    "corfuTitle": "הכינוס החצי־שנתי של הלשכה הגדולה בקורפו",
    "corfuSubtitle": "הלשכה הגדולה הלאומית של יוון · קורפו, יוון",
    "corfuLead": "ביום שבת, 19 בדצמבר 2026, קיימה הלשכה הגדולה הלאומית של יוון את הכינוס החצי־שנתי שלה באי ההיסטורי קורפו. הכינוס איחד אחים ברוח של הדר טקסי, אחווה ומחויבות לעקרונות הבנייה החופשית הסדירה.",
    "corfuGalleryTitle": "רגעים מן הכינוס",
    "corfuHeroCaption": "הכינוס הגדול בקורפו",
    "corfuPhoto0": "התהלוכה הטקסית",
    "corfuPhoto2": "אחווה וידידות",
    "corfuPhoto3": "הכניסה הטקסית",
    "corfuPhoto4": "נושאי משרות בלבוש טקסי",
    "corfuPhoto5": "רגע של מפגש אחווה",
    "corfuCoverLink": "חדשות אחרונות · קורפו, 19 בדצמבר 2026"
  },
  "ja": {
    "corfuNewsNav": "ニュース",
    "corfuDate": "2026年12月19日",
    "corfuTitle": "コルフ島での半期グランド・コミュニケーション",
    "corfuSubtitle": "ギリシャ国立グランドロッジ · ギリシャ、コルフ島",
    "corfuLead": "2026年12月19日（土）、ギリシャ国立グランドロッジは歴史あるコルフ島で半期グランド・コミュニケーションを開催しました。兄弟たちが集い、儀礼の尊厳と友愛の精神、正規フリーメイソンの原則への献身を分かち合いました。",
    "corfuGalleryTitle": "コミュニケーションの記録",
    "corfuHeroCaption": "コルフ島で開催されたグランド・コミュニケーション",
    "corfuPhoto0": "儀礼の行進",
    "corfuPhoto2": "兄弟愛と友好",
    "corfuPhoto3": "儀礼の入場",
    "corfuPhoto4": "儀礼装束をまとったグランドオフィサー",
    "corfuPhoto5": "友愛の交流のひととき",
    "corfuCoverLink": "最新ニュース · コルフ島、2026年12月19日"
  }
};
  Object.keys(news).forEach(function (locale) {
    if (window.NGLG_I18N[locale]) Object.assign(window.NGLG_I18N[locale], news[locale]);
  });
})();
