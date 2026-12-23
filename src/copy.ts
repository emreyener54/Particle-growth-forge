/** Every word on the site, in both languages. */
export type Lang = 'en' | 'tr';

export const EMAIL = 'info@yenersolutions.com';
export const COMPANY = 'Yener Solutions Teknoloji Ticaret ve Sanayi Limited Şirketi';
export const STORE = {
  earthsafe: 'https://apps.apple.com/app/id6801138598',
  starslicer: 'https://apps.apple.com/app/id6818660708',
};

export interface Shot {
  /** The picture's number in public/img/<app>/<lang>/. */
  n: number;
  alt: string;
}

interface Product {
  name: string;
  line: string;
  body: string;
  facts: { title: string; text: string }[];
  store: string;
  gallery: string;
  shots: Shot[];
  note: string;
}

export interface Copy {
  meta: { title: string; description: string };
  skip: string;
  nav: { label: string; apps: string; services: string; contact: string; other: string; otherLabel: string };
  hero: { title: [string, string]; body: string; cut: string; day: string; night: string };
  earthsafe: Product;
  starslicer: Product;
  gallery: { prev: string; next: string; prevOne: string; nextOne: string; open: string; close: string };
  services: { title: string; body: string; items: { title: string; text: string }[] };
  contact: { title: string; body: string; button: string };
  footer: { privacy: string; terms: string; support: string; rights: string };
}

export const COPY: Record<Lang, Copy> = {
  en: {
    meta: {
      title: 'Yener Solutions: EarthSafe, Star Slicer and studio work',
      description:
        'Yener Solutions makes EarthSafe, an app for earthquakes, weather and family safety, and Star Slicer, a space arcade game. We also design, plan and market for other companies.',
    },
    skip: 'Skip to content',
    nav: { label: 'Main', apps: 'Apps', services: 'Services', contact: 'Contact', other: 'TR', otherLabel: 'Türkçe' },
    hero: {
      title: ['Apps for hard days,', 'and for good ones.'],
      body: 'Yener Solutions makes its own apps, and designs, plans and markets for other companies.',
      cut: 'Move the cut between EarthSafe and Star Slicer',
      day: 'Earthquakes, weather, family',
      night: 'A space arcade game',
    },
    earthsafe: {
      name: 'EarthSafe',
      line: 'Know what is happening around you, and that your family is safe.',
      body: 'Earthquakes, floods, storms and the weather for the place you are in, on one screen. When something strong happens nearby, the app asks if you are okay, and your answer goes to your family.',
      facts: [
        { title: 'Sky, water, land and underground', text: 'One picture of your place, with this week’s earthquakes below it.' },
        { title: '“I’m safe” in one press', text: 'From a widget, Siri or the lock screen. Without data, by text message.' },
        { title: 'The parts you need most work offline', text: 'What to do step by step, your Medical ID, a torch and a siren.' },
        { title: 'No ads', text: 'In English, Turkish, Spanish and Arabic.' },
      ],
      store: 'EarthSafe on the App Store',
      gallery: 'EarthSafe screens',
      shots: [
        { n: 1, alt: 'The home screen: sky, water, land and underground in one picture' },
        { n: 2, alt: 'This week’s earthquakes' },
        { n: 3, alt: 'The weather, hour by hour' },
        { n: 4, alt: 'The family circle and who is safe' },
        { n: 5, alt: 'The emergency screen' },
        { n: 6, alt: 'A question answered by EarthSafe' },
        { n: 7, alt: 'Floods, storms and other hazards' },
        { n: 9, alt: 'Getting ready: the preparedness list' },
        { n: 10, alt: 'Simple mode, with a few large buttons' },
      ],
      note: 'EarthSafe is not an early-warning system and does not replace the emergency services. Its data comes from AFAD, EMSC, USGS, GDACS, MET Norway, Copernicus and others, each named in the app.',
    },
    starslicer: {
      name: 'Star Slicer',
      line: 'Leave the edge, cut the void, get back alive.',
      body: 'The survey ship HALCYON went to the moon Veyra to answer a signal, then fell silent. You fly a small ship through what is left, and every space you close off is yours.',
      facts: [
        { title: 'One finger, one rule', text: 'If a creature touches your trail before you make it back, the ship is gone.' },
        { title: 'A Warden ends every sector', text: 'Corner it with your cuts. Each one fights in its own way.' },
        { title: 'Live duels', text: 'Two pilots on one board, or against the computer when you are offline.' },
        { title: 'Nothing you buy makes you stronger', text: 'Ships and trails change how you look. Every score is checked by replaying it.' },
      ],
      store: 'Star Slicer on the App Store',
      gallery: 'Star Slicer screens',
      shots: [
        { n: 1, alt: 'Slice the void: a cut in progress' },
        { n: 2, alt: 'Topple the Wardens: a boss fight' },
        { n: 3, alt: 'Live one-on-one duels' },
        { n: 4, alt: 'The map of the sectors' },
        { n: 5, alt: 'Piece the story together: the evidence board' },
        { n: 6, alt: 'The hangar and its ships' },
        { n: 7, alt: 'New worlds with new rules' },
        { n: 8, alt: 'A new hunt every day' },
      ],
      note: 'Free to play, in English and Turkish.',
    },
    gallery: { prev: 'Previous screens', next: 'Next screens', prevOne: 'Previous', nextOne: 'Next', open: 'Enlarge', close: 'Close' },
    services: {
      title: 'The same work, for your company',
      body: 'We design, launch and look after our own apps every day. We do it for other companies too.',
      items: [
        { title: 'Design', text: 'Brand identity, app and web interfaces, motion.' },
        { title: 'Digital marketing', text: 'Search, paid campaigns, social media, and honest reports on what worked.' },
        { title: 'Consulting', text: 'A clear look at the business: where it earns, where it leaks, what to change first.' },
        { title: 'Planning', text: 'Market position, product roadmap, and the steps between here and there.' },
      ],
    },
    contact: {
      title: 'Tell us what you have in mind',
      body: 'Write a few lines about the work, or about one of our apps.',
      button: 'Write to us',
    },
    footer: { privacy: 'Privacy', terms: 'Terms', support: 'Support', rights: 'Yener Solutions' },
  },
  tr: {
    meta: {
      title: 'Yener Solutions: EarthSafe, Star Slicer ve stüdyo işleri',
      description:
        'Yener Solutions; deprem, hava ve aile güvenliği uygulaması EarthSafe’i ve uzay oyunu Star Slicer’ı yapar. Başka şirketler için de tasarlar, planlar ve pazarlar.',
    },
    skip: 'İçeriğe geç',
    nav: { label: 'Ana menü', apps: 'Uygulamalar', services: 'Hizmetler', contact: 'İletişim', other: 'EN', otherLabel: 'English' },
    hero: {
      title: ['Zor günler için de', 'iyi günler için de.'],
      body: 'Yener Solutions kendi uygulamalarını yapar; başka şirketler için de tasarlar, planlar ve pazarlar.',
      cut: 'EarthSafe ile Star Slicer arasındaki kesiği kaydırın',
      day: 'Deprem, hava, aile',
      night: 'Uzayda geçen bir oyun',
    },
    earthsafe: {
      name: 'EarthSafe',
      line: 'Çevrenizde ne olduğunu ve ailenizin güvende olduğunu bilin.',
      body: 'Bulunduğunuz yerin depremleri, selleri, fırtınaları ve havası tek ekranda. Yakınınızda güçlü bir şey olduğunda uygulama iyi olup olmadığınızı sorar, yanıtınız ailenize gider.',
      facts: [
        { title: 'Gök, su, kara ve yer altı', text: 'Bulunduğunuz yer tek resimde, altında bu haftanın depremleri.' },
        { title: 'Tek dokunuşla “Güvendeyim”', text: 'Widget’tan, Siri’den ya da kilit ekranından. İnternet yoksa SMS ile.' },
        { title: 'En çok gereken bölümler internetsiz çalışır', text: 'Adım adım ne yapılır, tıbbi kimlik, fener ve siren.' },
        { title: 'Reklam yok', text: 'Türkçe, İngilizce, İspanyolca ve Arapça.' },
      ],
      store: 'App Store’da EarthSafe',
      gallery: 'EarthSafe ekranları',
      shots: [
        { n: 1, alt: 'Ana ekran: gök, su, kara ve yer altı tek resimde' },
        { n: 2, alt: 'Bu haftanın depremleri' },
        { n: 3, alt: 'Saat saat hava durumu' },
        { n: 4, alt: 'Aile çevresi ve kimin güvende olduğu' },
        { n: 5, alt: 'Acil durum ekranı' },
        { n: 6, alt: 'EarthSafe’in yanıtladığı bir soru' },
        { n: 7, alt: 'Sel, fırtına ve diğer afetler' },
        { n: 9, alt: 'Hazırlık listesi' },
        { n: 10, alt: 'Birkaç büyük düğmeli basit mod' },
      ],
      note: 'EarthSafe bir erken uyarı sistemi değildir ve acil servislerin yerini tutmaz. Verileri AFAD, EMSC, USGS, GDACS, MET Norway, Copernicus ve uygulamada adı yazan diğer kurumlardan gelir.',
    },
    starslicer: {
      name: 'Star Slicer',
      line: 'Kenardan ayrıl, boşluğu kes, sağ dön.',
      body: 'Araştırma gemisi HALCYON, Veyra ayına bir sinyale cevap vermeye gitti, sonra sustu. Ondan geriye kalanların arasında küçük bir gemiyle uçarsın; kapattığın her alan senin olur.',
      facts: [
        { title: 'Tek parmak, tek kural', text: 'Sen kenara dönmeden bir yaratık izine dokunursa gemi gider.' },
        { title: 'Her sektörün sonunda bir Muhafız', text: 'Onu kesimlerinle köşeye sıkıştır. Her biri başka türlü savaşır.' },
        { title: 'Canlı düello', text: 'Aynı haritada iki pilot; internet yoksa bilgisayara karşı.' },
        { title: 'Satın alınan hiçbir şey güçlendirmez', text: 'Gemiler ve izler yalnızca görünüşü değiştirir. Her skor yeniden oynatılarak doğrulanır.' },
      ],
      store: 'App Store’da Star Slicer',
      gallery: 'Star Slicer ekranları',
      shots: [
        { n: 1, alt: 'Boşluğu kes: süren bir kesim' },
        { n: 2, alt: 'Muhafızları devir: bir boss savaşı' },
        { n: 3, alt: 'Canlı bire bir düello' },
        { n: 4, alt: 'Sektörlerin haritası' },
        { n: 5, alt: 'Parçaları birleştir: kanıt panosu' },
        { n: 6, alt: 'Hangar ve gemiler' },
        { n: 7, alt: 'Yeni dünyalar, yeni kurallar' },
        { n: 8, alt: 'Her gün yeni bir av' },
      ],
      note: 'Ücretsiz oynanır; Türkçe ve İngilizce.',
    },
    gallery: { prev: 'Önceki ekranlar', next: 'Sonraki ekranlar', prevOne: 'Önceki', nextOne: 'Sonraki', open: 'Büyüt', close: 'Kapat' },
    services: {
      title: 'Aynı işi sizin için de yapıyoruz',
      body: 'Kendi uygulamalarımızı her gün tasarlıyor, yayımlıyor ve büyütüyoruz. Bunu başka şirketler için de yapıyoruz.',
      items: [
        { title: 'Tasarım', text: 'Marka kimliği, uygulama ve web arayüzü, hareketli grafik.' },
        { title: 'Dijital pazarlama', text: 'Arama, reklam kampanyaları, sosyal medya ve neyin işe yaradığını açıkça yazan raporlar.' },
        { title: 'Danışmanlık', text: 'İşe net bir bakış: nerede kazanıyor, nerede kaybediyor, önce ne değişmeli.' },
        { title: 'Planlama', text: 'Pazardaki yeriniz, ürün yol haritası ve oraya giden adımlar.' },
      ],
    },
    contact: {
      title: 'Aklınızdakini anlatın',
      body: 'İşiniz ya da uygulamalarımızdan biri hakkında birkaç satır yazmanız yeterli.',
      button: 'Bize yazın',
    },
    footer: { privacy: 'Gizlilik', terms: 'Koşullar', support: 'Destek', rights: 'Yener Solutions' },
  },
};
