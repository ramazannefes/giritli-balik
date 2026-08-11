// ============================================================
// GİRİTLİ BALIK RESTAURANT — SITE DATA
// ------------------------------------------------------------
// Menü verisi resmi menüden (giritlibalik.com.tr/menu.html)
// alınmıştır. Görseller: menü kategorileri için Unsplash
// placeholder'dır — gerçek tabak fotoğrafları geldiğinde
// `MENU_IMAGES` içindeki URL'ler değiştirilir, kod düzenlenmez.
// ============================================================

export const SITE = {
  name: 'Giritli Balık Restaurant',
  shortName: 'GİRİTLİ',
  tagline: 'Balık Restaurant',
  address: 'Şükrü Çavuş Mah. 12 Eylül Cad., Hükümet Sk. No:1, Mudanya/Bursa',
  addressShort: 'Hükümet Sk. No:1 · Mudanya/Bursa',
  phoneDisplay: '(0224) 543 13 43',
  phoneTel: '+902245431343',
  whatsapp: '905079541343',
  bookingUrl: 'https://prte.io/X-m0Xw',
  website: 'https://www.giritlibalik.com.tr',
  hours: { open: '11:00', close: '02:00', note: 'Her gün 11:00 – 02:00' },
  mapsEmbed:
    'https://www.google.com/maps?q=%C5%9E%C3%BCkr%C3%BC%20%C3%87avu%C5%9F%20Mah%2012%20Eyl%C3%BCl%20Caddesi%20H%C3%BCk%C3%BCmet%20Sk%20No%3A1%20Mudanya%20Bursa&z=16&output=embed',
  mapsDirections:
    'https://www.google.com/maps/dir/?api=1&destination=%C5%9E%C3%BCkr%C3%BC+%C3%87avu%C5%9F+Mahallesi+12+Eyl%C3%BCl+Caddesi+H%C3%BCk%C3%BCmet+Sk+No%3A1+Mudanya+Bursa',
  mapsSearch:
    'https://www.google.com/maps/search/?api=1&query=Giritli+Bal%C4%B1k+Restaurant+Mudanya',
} as const;

export type Bi = { tr: string; en: string };

export type MenuItem = {
  name: Bi;
  price: string;
  desc: Bi;
  note?: Bi;
  badge?: Bi;
};

export type MenuCategory = {
  id: string;
  label: Bi;
  note?: Bi;
  items: MenuItem[];
};

export const NAV_LINKS = [
  { href: '#hikaye', label: { tr: 'Hikayemiz', en: 'Our Story' } },
  { href: '#deneyim', label: { tr: 'Mekan', en: 'Venue' } },
  { href: '#menu', label: { tr: 'Menü', en: 'Menu' } },
  { href: '#galeri', label: { tr: 'Galeri', en: 'Gallery' } },
  { href: '#rezervasyon', label: { tr: 'Rezervasyon', en: 'Reservation' } },
  { href: '#iletisim', label: { tr: 'İletişim', en: 'Contact' } },
] as const;

export const MENU: MenuCategory[] = [
  {
    id: 'tadim',
    label: { tr: 'Tadım Menüleri', en: 'Tasting Menus' },
    note: { tr: 'Kişiye özel hazırlanır. Şarap eşleşmeli seçenekler servis ekibimizle planlanır.', en: 'Prepared individually. Wine-paired options are arranged with our service team.' },
    items: [
      {
        name: { tr: 'Şeflerin Önerisi — Tadım Tablası', en: "Chefs' Recommendation — Tasting Plate" },
        price: '4.000 ₺ / kişi',
        badge: { tr: 'Şefin Seçimi', en: "Chef's Choice" },
        desc: {
          tr: "Giritli'nin hoşlukları, özel başlangıçları, sıcakları ve birbirinden güzel tatlılarıyla bu özel menüye özel bir deneyim.",
          en: 'A bespoke experience of Giritli amuse-bouches, special starters, warm plates and exquisite desserts.',
        },
        note: { tr: 'Şarap eşleşmesi ile 6.000 ₺', en: 'With wine pairing 6.000 ₺' },
      },
      {
        name: { tr: 'Tadım Menüsü', en: 'Tasting Menu' },
        price: '4.000 ₺ / kişi',
        badge: { tr: '8 Adım', en: '8 Courses' },
        desc: {
          tr: 'Karşılama · Enginar & Karides · Olta Levrek Tartar · Kuzu Kulağı Sorbesi · Sardalya & Domates · Ahtapot & Patates · Çikolata, Zeytinyağı & Deniz Tuzu · Pancar & Zencefil.',
          en: 'Welcome · Artichoke & Shrimp · Line-Caught Sea Bass Tartare · Sorrel Sorbet · Sardines & Tomato · Octopus & Potato · Chocolate, Olive Oil & Sea Salt · Beetroot & Ginger.',
        },
        note: { tr: 'Şarap eşleşmesi ile 6.000 ₺ · 4 adımda 4 şarap', en: 'With wine pairing 6.000 ₺ · 4 wines over 4 courses' },
      },
      {
        name: { tr: 'Şarap Eşleşmeli Tadım', en: 'Wine-Paired Tasting' },
        price: '6.000 ₺ / kişi',
        desc: {
          tr: 'Kavaklıdere Emir, Umurbey Sauvignon Blanc, Kuzubağ Kalecik Karası ve Kavaklıdere Tatlı Sert Öküzgözü eşleşmeleriyle dört adımda dört şarap.',
          en: 'Four wines over four courses — Kavaklıdere Emir, Umurbey Sauvignon Blanc, Kuzubağ Kalecik Karası and Kavaklıdere Tatlı Sert Öküzgözü.',
        },
      },
    ],
  },
  {
    id: 'hosluklar',
    label: { tr: 'Karşılama & Özel Başlangıçlar', en: 'Welcome & Special Starters' },
    note: { tr: 'Trilye meralarından 1924 Giritli zeytinyağı ve Giritli Mutfağı & Barı hoş geldin ikramlarıyla.', en: 'With 1924 Giritli olive oil from Trilye pastures and welcome offerings from the Giritli Kitchen & Bar.' },
    items: [
      {
        name: { tr: 'Cevizli Ekmek & 1924 Giritli Zeytinyağı', en: 'Walnut Bread & 1924 Giritli Olive Oil' },
        price: '340 ₺ / adet',
        desc: {
          tr: "Bursa'nın cevizli lokumuna ithafen cevizli ekmek, Trilye meralarından erken hasat sızma zeytinyağı ile.",
          en: 'Walnut bread inspired by Bursa walnut delight, served with cold-pressed extra virgin olive oil.',
        },
      },
      {
        name: { tr: 'Gölyazı Havyar Tarama, Nohut Ekmeği', en: 'Gölyazı Caviar Tarama, Chickpea Bread' },
        price: '340 ₺ / kişi',
        desc: { tr: 'Gölyazı havyarıyla tarama, nohut ekmeği eşliğinde.', en: 'Caviar tarama with warm chickpea bread.' },
      },
      {
        name: { tr: 'Pancarlı Humus & Tartolet', en: 'Beetroot Hummus & Tartlet' },
        price: '340 ₺ / kişi',
        desc: { tr: 'Pancarlı humus, gevrek tartolet üzerinde.', en: 'Beetroot hummus on a crisp tartlet.' },
      },
      {
        name: { tr: 'Sinkonta & Tuzlu Kornet', en: 'Sinkonta & Savory Cornet' },
        price: '340 ₺ / kişi',
        desc: { tr: 'Girit mutfağının imza közlemesi sinkonta, tuzlu kornet ile.', en: 'Sinkonta, a signature Giritli toast, with a savory cornet.' },
      },
      {
        name: { tr: 'Levrek Tartar & Peksimet', en: 'Sea Bass Tartare & Peksimet' },
        price: '340 ₺ / kişi',
        desc: { tr: 'Taze levrek tartar, Girit usulü peksimet ile.', en: 'Fresh sea bass tartare on Cretan rusk.' },
      },
      {
        name: { tr: 'Mevsim Meyveli Cacık', en: 'Cacık with Seasonal Fruits' },
        price: '590 ₺',
        desc: { tr: 'Mevsim meyveleriyle ferahlatan cacık.', en: 'Cooling cacık finished with seasonal fruit.' },
      },
      {
        name: { tr: 'Yerli Kalamar & Humus', en: 'Local Calamari & Hummus' },
        price: '690 ₺',
        desc: { tr: 'İnce dilim kalamar, sade humus eşliğinde.', en: 'Thinly sliced local calamari over smooth hummus.' },
      },
      {
        name: { tr: 'Şeftali & Enginar', en: 'Peach & Artichoke' },
        price: '590 ₺',
        desc: { tr: 'Mevsim şeftalisi ve zeytinyağlı enginar buluşması.', en: 'Ripe peach with olive-oil braised artichoke.' },
      },
      {
        name: { tr: 'Enginar & Karides & Ahtapot', en: 'Artichoke & Shrimp & Octopus' },
        price: '890 ₺',
        desc: { tr: 'Üç deniz lezzetinin zarif bir tabakta buluşması.', en: 'Three sea treasures in one elegant plate.' },
      },
      {
        name: { tr: 'Pancar & Narenciye', en: 'Beetroot & Citrus' },
        price: '590 ₺',
        desc: { tr: 'Fırınlanmış pancar, narenciye sosuyla.', en: 'Roasted beetroot with a citrus dressing.' },
      },
      {
        name: { tr: 'Bal Kabağı Sinkonta', en: 'Pumpkin Sinkonta' },
        price: '540 ₺',
        desc: { tr: 'Kavrulmuş bal kabağı, Girit usulü sinkonta.', en: 'Roasted pumpkin in the Giritli sinkonta style.' },
      },
      {
        name: { tr: 'Semizotu & Çilek', en: 'Purslane & Strawberry' },
        price: '590 ₺',
        desc: { tr: 'Taze semizotu ve çileğin hafif dokunuşu.', en: 'Fresh purslane with a light strawberry touch.' },
      },
      {
        name: { tr: 'Girit Ezme', en: 'Giritli Paste' },
        price: '540 ₺',
        desc: { tr: 'Girit mutfağının ezmesi, denizden ve bahçeden.', en: 'A Giritli classic blending sea and garden.' },
      },
    ],
  },
  {
    id: 'cig',
    label: { tr: 'Çiğ, Taze & Marine', en: 'Raw, Fresh & Cured' },
    note: { tr: 'Marmara ve Ege’nin günlük tazeliği.', en: 'Daily freshness from the Marmara and Aegean seas.' },
    items: [
      {
        name: { tr: 'Ahtapot Carpaccio', en: 'Octopus Carpaccio' },
        price: '1.190 ₺',
        badge: { tr: 'İmza', en: 'Signature' },
        desc: { tr: 'İncecik kesilmiş haşlanmış ahtapot, zeytinyağı ve limon.', en: 'Paper-thin octopus, olive oil and lemon.' },
      },
      {
        name: { tr: 'Karides Söğüş & Zeytinyağı', en: 'Cold Poached Shrimp & Olive Oil' },
        price: '1.040 ₺',
        desc: { tr: 'Haşlanmış karides, Trilye zeytinyağı ile.', en: 'Poached shrimp dressed with Trilye olive oil.' },
      },
      {
        name: { tr: 'Levrek Tartar', en: 'Sea Bass Tartare' },
        price: '840 ₺',
        badge: { tr: 'İmza', en: 'Signature' },
        desc: { tr: 'Günlük kesim levrek, hafif hardal ve taze otlarla.', en: 'Daily-cut sea bass with mild mustard and herbs.' },
      },
      {
        name: { tr: 'Havyar Tarama', en: 'Caviar Tarama' },
        price: '790 ₺',
        desc: { tr: 'Havyar katkılı tarama, klasik lezzet.', en: 'A classic tarama enriched with caviar.' },
      },
      {
        name: { tr: 'Torik Lakerda', en: 'Salted Bonito' },
        price: '390 ₺ / adet',
        desc: { tr: 'Torik lakerda, zeytinyağı ve limonla.', en: 'Cured bonito with olive oil and lemon.' },
      },
      {
        name: { tr: 'Levrek Marin & Hardal', en: 'Marinated Sea Bass & Mustard' },
        price: '940 ₺',
        desc: { tr: 'Marine levrek, hardal sosu eşliğinde.', en: 'Marinated sea bass with a mustard sauce.' },
      },
      {
        name: { tr: 'Çiroz Uskumru', en: 'Cured Mackerel' },
        price: '890 ₺',
        desc: { tr: 'Uskumrunun olgunlaştırılmış hali, mevsimin müjdecisi.', en: 'Age-cured mackerel — a seasonal herald.' },
      },
      {
        name: { tr: 'Midye Füme', en: 'Smoked Mussels' },
        price: '890 ₺',
        desc: { tr: 'Hafif füme midye, aromatik yağlarla.', en: 'Lightly smoked mussels in aromatic oil.' },
      },
    ],
  },
  {
    id: 'zeytinyagli',
    label: { tr: 'Zeytinyağlı Başlangıçlar', en: 'Olive Oil Starters' },
    note: { tr: '1924 Giritli zeytinyağı ile.', en: 'Prepared with 1924 Giritli olive oil.' },
    items: [
      {
        name: { tr: 'Fava', en: 'Fava' },
        price: '440 ₺',
        badge: { tr: 'Klasik', en: 'Classic' },
        desc: { tr: 'Bakla püresi, soğan ve dereotu; zeytinyağıyla.', en: 'Mashed broad beans with onion and dill in olive oil.' },
      },
      {
        name: { tr: 'Vişneli Yaprak Sarma', en: 'Stuffed Vine Leaves with Sour Cherries' },
        price: '440 ₺',
        desc: { tr: 'Vişne aromalı zeytinyağlı yaprak sarma.', en: 'Vine leaves stuffed with rice and sour cherry.' },
      },
      {
        name: { tr: 'Kabak Çiçeği Dolması', en: 'Zucchini Flower Dolma' },
        price: '150 ₺ / adet',
        desc: { tr: 'Kabak çiçeği, zeytinyağlı iç harcıyla.', en: 'Zucchini flowers filled with an olive-oil stuffing.' },
      },
      {
        name: { tr: 'Zeytinyağlı Enginar & Bakla', en: 'Artichoke & Broad Beans in Olive Oil' },
        price: '440 ₺',
        desc: { tr: 'Enginar ve taze bakla, zeytinyağında.', en: 'Artichoke hearts with fresh broad beans.' },
      },
      {
        name: { tr: 'Patlıcan Ezme', en: 'Smoked Aubergine Paste' },
        price: '440 ₺',
        desc: { tr: 'Közlenmiş patlıcan ezmesi, Giritli dokunuşuyla.', en: 'Smoked aubergine paste with a Giritli touch.' },
      },
      {
        name: { tr: 'Köpeoğlu', en: 'Köpeoğlu' },
        price: '440 ₺',
        desc: { tr: 'Kızarmış patlıcan, yoğurt ve domates sosuyla.', en: 'Fried aubergine with yogurt and tomato sauce.' },
      },
      {
        name: { tr: 'Humus', en: 'Hummus' },
        price: '440 ₺',
        desc: { tr: 'Nohut, tahin ve zeytinyağının buluşması.', en: 'Chickpeas, tahini and olive oil.' },
      },
      {
        name: { tr: 'Deniz Börülcesi', en: 'Samphire Salad' },
        price: '440 ₺',
        desc: { tr: 'Taze deniz börülcesi, sarımsak ve zeytinyağı ile.', en: 'Fresh samphire with garlic and olive oil.' },
      },
    ],
  },
  {
    id: 'salatalar',
    label: { tr: 'Salatalar', en: 'Salads' },
    items: [
      {
        name: { tr: 'Şefin Salatası', en: "Chef's Salad" },
        price: '690 ₺',
        desc: { tr: 'Şefin günlük seçkisi, mevsimin en taze sebzeleri.', en: "The chef's daily selection of seasonal greens." },
      },
      {
        name: { tr: 'Balıkçı Salatası', en: "Fisherman's Salad" },
        price: '590 ₺',
        desc: { tr: 'Denizden ve bahçeden, balıkçı sofrasından ilhamla.', en: 'Inspired by the fisherman table — sea and garden together.' },
      },
      {
        name: { tr: 'Suyun Öteki Tarafı', en: 'The Other Side of the Water' },
        price: '640 ₺',
        desc: { tr: 'Denizin iki yakasının buluştuğu özel karışım.', en: 'A special blend where two shores of the sea meet.' },
      },
      {
        name: { tr: 'Avokadolu Salata', en: 'Avocado Salad' },
        price: '640 ₺',
        desc: { tr: 'Avokado, turunçgiller ve taze otlar.', en: 'Avocado, citrus and fresh herbs.' },
      },
      {
        name: { tr: 'Yeşil Salata', en: 'Green Salad' },
        price: '540 ₺',
        desc: { tr: 'Mevsim yeşillikleri, hafif zeytinyağı sosu.', en: 'Seasonal greens with a light olive-oil dressing.' },
      },
      {
        name: { tr: 'Roka & Domates & Peynir', en: 'Arugula & Tomato & Cheese' },
        price: '540 ₺',
        desc: { tr: 'Roka, olgun domates ve yerel peynir.', en: 'Arugula, ripe tomato and local cheese.' },
      },
      {
        name: { tr: 'Kaşık Salata', en: 'Chopped Spoon Salad' },
        price: '540 ₺',
        desc: { tr: 'Küçük küçük doğranmış, kaşıkla yenen salata.', en: 'Finely chopped salad, meant to be eaten by the spoonful.' },
      },
    ],
  },
  {
    id: 'sicak',
    label: { tr: 'Sıcak Başlangıçlar', en: 'Hot Starters' },
    items: [
      {
        name: { tr: 'Levrek Simit', en: 'Sea Bass Simit' },
        price: '390 ₺ / adet',
        desc: { tr: 'Levrek, simit formunda; çıtır ve taze.', en: 'Sea bass crafted like simit — crisp and fresh.' },
      },
      {
        name: { tr: 'Levrek Pazı Sarma', en: 'Chard-Wrapped Sea Bass' },
        price: '390 ₺ / adet',
        desc: { tr: 'Pazı yaprağına sarılmış levrek.', en: 'Sea bass wrapped in chard leaves.' },
      },
      {
        name: { tr: 'Sıcak Mevsim Otları', en: 'Sautéed Seasonal Aegean Greens' },
        price: '590 ₺',
        desc: { tr: 'Ege’nin sıcak mevsim otları, zeytinyağıyla.', en: 'Warm Aegean wild greens in olive oil.' },
      },
      {
        name: { tr: 'Ballı Börek', en: 'Honey Filo Pastry' },
        price: '590 ₺',
        desc: { tr: 'İnce filo hamuru, bal dokunuşuyla.', en: 'Crisp filo pastry with a touch of honey.' },
      },
      {
        name: { tr: 'Rum Böreği', en: 'Rum-Style Pastry' },
        price: '340 ₺ / adet',
        desc: { tr: 'Girit göçmenlerinin mirası rum böreği.', en: 'Rum pastry — a Giritli legacy.' },
      },
      {
        name: { tr: 'Rum Çiçeği', en: 'Rum Flower' },
        price: '340 ₺ / adet',
        desc: { tr: 'Rum çiçeği formunda ince börek.', en: 'A delicate pastry shaped like a rum flower.' },
      },
      {
        name: { tr: 'Deniz Mahsüllü Beyti', en: 'Seafood Beyti Kebab' },
        price: '790 ₺',
        badge: { tr: 'Öne Çıkan', en: 'Highlight' },
        desc: { tr: 'Deniz mahsulleri, beyti usulü; domates sos ve yoğurtla.', en: 'Seafood prepared beyti-style with tomato sauce and yogurt.' },
      },
      {
        name: { tr: 'Karides Mantı', en: 'Shrimp Dumplings (Mantı)' },
        price: '740 ₺',
        desc: { tr: 'Mantı usulü karides, sarımsaklı yoğurt ile.', en: 'Shrimp dumplings with garlic yogurt.' },
      },
      {
        name: { tr: 'Kabak Tempura', en: 'Zucchini Tempura' },
        price: '590 ₺',
        desc: { tr: 'İnce dilim kabak, hafif tempura kızartma.', en: 'Thin zucchini in a light tempura batter.' },
      },
      {
        name: { tr: 'Gofret Patates', en: 'Crispy Wafer Potatoes' },
        price: '590 ₺',
        desc: { tr: 'Çıtır gofret patates.', en: 'Crispy wafer-cut potatoes.' },
      },
      {
        name: { tr: 'Gofret Patates, Denizden', en: 'Crispy Wafer Potatoes from the Sea' },
        price: '940 ₺',
        desc: { tr: 'Gofret patates, deniz mahsulleriyle taçlanmış.', en: 'Wafer potatoes crowned with seafood.' },
      },
    ],
  },
  {
    id: 'ana',
    label: { tr: 'Sıcaklar', en: 'Hot Dishes' },
    note: { tr: 'Ana tabaklar — paylaşmalık ya da tek kişilik, karar sizin.', en: 'Mains — made for sharing or for one, your choice.' },
    items: [
      {
        name: { tr: 'Ahtapot & Patates', en: 'Octopus & Potato' },
        price: '1.190 ₺',
        badge: { tr: 'İmza', en: 'Signature' },
        desc: { tr: 'Izgara ahtapot, patates ve zeytinyağı ile.', en: 'Grilled octopus with potatoes and olive oil.' },
      },
      {
        name: { tr: 'Sardalya & Domates', en: 'Sardines & Tomato' },
        price: '590 ₺',
        desc: { tr: 'Taze sardalya, olgun domates ve Ege otları.', en: 'Fresh sardines with ripe tomato and Aegean herbs.' },
      },
      {
        name: { tr: 'Deniz Mahsüllü İçli Köfte', en: 'Stuffed Bulgur Shells with Seafood' },
        price: '790 ₺',
        desc: { tr: 'İçli köfte, deniz mahsullü iç harcıyla.', en: 'Bulgur shells stuffed with seafood.' },
      },
      {
        name: { tr: 'Deniz Mahsüllü Şevketi Bostan', en: 'Şevketi Bostan with Seafood' },
        price: '990 ₺',
        desc: { tr: 'Şevketi bostan, deniz mahsulleriyle yeniden yorumlandı.', en: 'Şevketi bostan reinterpreted with seafood.' },
      },
      {
        name: { tr: 'Deniz Mahsüllü Erişte', en: 'Handmade Noodles with Seafood' },
        price: '1.090 ₺',
        desc: { tr: 'El açması erişte, deniz mahsulleriyle.', en: 'Handmade noodles tossed with seafood.' },
      },
      {
        name: { tr: 'Deniz Mahsüllü Kokoreç', en: 'Seafood Kokoreç' },
        price: '990 ₺',
        desc: { tr: 'Kokoreç formunda, denizden gelen bir yorum.', en: 'Kokoreç reimagined with seafood.' },
      },
      {
        name: { tr: 'Kalamar Izgara', en: 'Grilled Calamari' },
        price: '1.090 ₺',
        desc: { tr: 'Izgara kalamar, limon ve zeytinyağı ile.', en: 'Grilled calamari with lemon and olive oil.' },
      },
      {
        name: { tr: 'Kalamar Tava', en: 'Fried Calamari' },
        price: '1.090 ₺',
        desc: { tr: 'Unlanmış kalamar, altın kızartma.', en: 'Floured calamari, golden fried.' },
      },
      {
        name: { tr: 'Karides Cızlama', en: 'Sizzling Shrimp' },
        price: '1.040 ₺',
        badge: { tr: 'Öne Çıkan', en: 'Highlight' },
        desc: { tr: 'Sıcak sacda cızlayan karides, tereyağı ve sarımsakla.', en: 'Shrimp sizzling on hot iron with butter and garlic.' },
      },
      {
        name: { tr: 'Karides Izgara', en: 'Grilled Shrimp' },
        price: '1.040 ₺',
        desc: { tr: 'Izgara karides, taze otlarla.', en: 'Grilled shrimp with fresh herbs.' },
      },
      {
        name: { tr: 'Karides Tempura', en: 'Shrimp Tempura' },
        price: '1.040 ₺',
        desc: { tr: 'Hafif tempura kızartma karides.', en: 'Lightly battered shrimp tempura.' },
      },
      {
        name: { tr: 'Midye Tempura', en: 'Mussel Tempura' },
        price: '840 ₺',
        desc: { tr: 'Çıtır tempura midye.', en: 'Crispy mussel tempura.' },
      },
    ],
  },
  {
    id: 'balik',
    label: { tr: 'Balık Listesi', en: 'Fish List' },
    note: { tr: 'Fiyatlar mevsime ve günlük pazara göre değişiklik gösterebilir. Balıklar günlük taze tedarik edilir.', en: 'Prices vary by season and the daily market. Fish is sourced fresh daily.' },
    items: [
      {
        name: { tr: 'Levrek — Izgara', en: 'Sea Bass — Grilled' },
        price: '2.000 ₺ / kg',
        desc: { tr: 'Izgara levrek, sade ve lezzetli.', en: 'Grilled sea bass, simple and honest.' },
      },
      {
        name: { tr: 'Levrek — Şiş · Pane · Porsiyon', en: 'Sea Bass — Skewer · Breaded · Portion' },
        price: '1.000 ₺ / port.',
        desc: { tr: 'Üç farklı usul, tek tazelik.', en: 'Three preparations, one freshness.' },
      },
      {
        name: { tr: 'Levrek — Buğulama · Güveç', en: 'Sea Bass — Steamed · Casserole' },
        price: '3.000 ₺ / kg',
        desc: { tr: 'Buğulama ve güveç usulü levrek.', en: 'Steamed or slow-cooked in a casserole.' },
      },
      {
        name: { tr: 'Levrek Olta — Izgara · Pirzola', en: 'Line-Caught Sea Bass — Grilled · Cutlet' },
        price: '1.250 ₺ / kg',
        badge: { tr: 'Olta', en: 'Line-Caught' },
        desc: { tr: 'Oltayla yakalanmış levrek, ızgara ya da pirzola.', en: 'Line-caught bass, grilled or cutlet style.' },
      },
      {
        name: { tr: 'Kırlangıç — Kavurma · Şiş', en: 'Gurnard — Sautéed · Skewer' },
        price: '2.500 ₺ / kg',
        desc: { tr: 'Kavurma ya da şiş usulü kırlangıç.', en: 'Gurnard sautéed or on the skewer.' },
      },
      {
        name: { tr: 'Kırlangıç — Buğulama', en: 'Gurnard — Steamed' },
        price: '2.500 ₺ / kg',
        desc: { tr: 'Hafif buğulama, mevsim sebzeleriyle.', en: 'Lightly steamed with seasonal vegetables.' },
      },
      {
        name: { tr: 'Dil — Izgara · Tava', en: 'Winter Flounder — Grilled · Pan-Fried' },
        price: '1.000 ₺ / kg',
        desc: { tr: 'Dil balığı, ızgara ya da tavada.', en: 'Winter flounder, grilled or pan-fried.' },
      },
      {
        name: { tr: 'Dil — Kavurma · Şiş', en: 'Winter Flounder — Sautéed · Skewer' },
        price: '1.000 ₺ / kg',
        desc: { tr: 'Kavurma ve şiş usulü dil balığı.', en: 'Flounder sautéed or skewered.' },
      },
      {
        name: { tr: 'Lipsöz — Kavurma · Şiş', en: 'Lipsos — Sautéed · Skewer' },
        price: '2.500 ₺ / kg',
        desc: { tr: 'Nadir bulunan lipsöz, iki usul.', en: 'The rare lipsos, two ways.' },
      },
      {
        name: { tr: 'Lipsöz — Buğulama', en: 'Lipsos — Steamed' },
        price: '1.250 ₺ / kg',
        desc: { tr: 'Lipsöz, zarif buğulama ile.', en: 'Lipsos in a delicate steam.' },
      },
      {
        name: { tr: 'Fener — Kavurma · Şiş', en: 'Monkfish — Sautéed · Skewer' },
        price: '2.500 ₺ / kg',
        badge: { tr: 'Uzmanlık', en: 'Specialty' },
        desc: { tr: 'Fener balığı, kavurma ya da şiş.', en: 'Monkfish sautéed or skewered.' },
      },
      {
        name: { tr: 'Kalkan — Izgara · Tandır · Tava', en: 'Turbot — Grilled · Tandoor · Pan-Fried' },
        price: '7.500 ₺ / kg',
        badge: { tr: 'Kral', en: 'The King' },
        desc: { tr: "Kalkanın en özel hali: ızgara, tandır ya da tava.", en: 'Turbot at its finest — grilled, tandoor or pan.' },
      },
      {
        name: { tr: 'Pisi — Kavurma · Izgara', en: 'Halibut — Sautéed · Grilled' },
        price: '3.000 ₺ / kg',
        desc: { tr: 'Pisi, kavurma ve ızgara usulü.', en: 'Halibut, sautéed or grilled.' },
      },
      {
        name: { tr: 'Barbun — Tava · Izgara', en: 'Red Mullet — Pan-Fried · Grilled' },
        price: 'Günün fiyatı',
        desc: { tr: 'Barbun, tavada ya da ızgarada.', en: 'Red mullet, pan-fried or grilled.' },
      },
      {
        name: { tr: 'Tekir — Tava · Izgara', en: 'Striped Red Mullet — Pan-Fried · Grilled' },
        price: 'Günün fiyatı',
        desc: { tr: 'Tekir, mevsimin müjdecisi.', en: 'Striped red mullet, the season’s herald.' },
      },
      {
        name: { tr: 'Sardalya', en: 'Sardines' },
        price: 'Günün fiyatı',
        desc: { tr: 'Marmara sardalyası, kızgın ızgarada.', en: 'Marmara sardines on a hot grill.' },
      },
    ],
  },
  {
    id: 'tatli',
    label: { tr: 'Tatlılar & Meyve', en: 'Desserts & Fruit' },
    items: [
      {
        name: { tr: 'Çikolata & Zeytinyağı & Frambuaz', en: 'Chocolate & Olive Oil & Raspberry' },
        price: '610 ₺',
        badge: { tr: 'İmza', en: 'Signature' },
        desc: { tr: 'Koyu çikolata, 1924 Giritli zeytinyağı ve frambuaz.', en: 'Dark chocolate, 1924 Giritli olive oil and raspberry.' },
      },
      {
        name: { tr: 'Pancar & Zencefil', en: 'Beetroot & Ginger' },
        price: '610 ₺',
        desc: { tr: 'Pancar ve zencefilin dengeli buluşması.', en: 'A balanced meeting of beetroot and ginger.' },
      },
      {
        name: { tr: 'Bal Kabağı & Tarçın', en: 'Pumpkin & Cinnamon' },
        price: '610 ₺',
        desc: { tr: 'Sıcak bal kabağı, tarçın aromasıyla.', en: 'Warm pumpkin with cinnamon.' },
      },
      {
        name: { tr: 'Limoncello Tiramisu', en: 'Limoncello Tiramisu' },
        price: '610 ₺',
        desc: { tr: 'Limoncello ile yeniden yorumlanmış tiramisu.', en: 'Tiramisu reimagined with limoncello.' },
      },
      {
        name: { tr: 'İrmik Helvası & İncir', en: 'Semolina Halva & Fig' },
        price: '610 ₺',
        desc: { tr: 'Sıcak irmik helvası, kuru incir ile.', en: 'Warm semolina halva with dried fig.' },
      },
      {
        name: { tr: '40 Yıl Hatırlı Türk Kahvesi', en: 'Turkish Coffee to Be Remembered for 40 Years' },
        price: '200 ₺',
        desc: { tr: 'Köpüklü Türk kahvesi, lokum eşliğinde.', en: 'Frothy Turkish coffee with lokum.' },
      },
      {
        name: { tr: 'Giritli Baklava', en: 'Giritli Baklava' },
        price: '400 ₺ / adet',
        desc: { tr: 'Giritli’nin baklavası, ince ve şerbetli.', en: 'Giritli baklava — thin and syrup-soaked.' },
      },
      {
        name: { tr: 'Mevsim Meyveleri Tabağı', en: 'Seasonal Fruit Plate' },
        price: '610 ₺',
        desc: { tr: 'Mevsimin en taze meyveleri.', en: 'The freshest fruit of the season.' },
      },
      {
        name: { tr: 'Serpme Mevsim Meyveleri', en: 'Seasonal Fruit Platter' },
        price: '610 ₺',
        desc: { tr: 'Sofraya serpilen mevsim meyveleri.', en: 'Seasonal fruit scattered for the table.' },
      },
    ],
  },
  {
    id: 'raki',
    label: { tr: 'Rakı & Kokteyller', en: 'Rakı & Cocktails' },
    note: { tr: "Tüm imza kokteyller 750 ₺. Rakılar tek kadeh olarak servis edilir.", en: 'All signature cocktails 750 ₺. Rakı served by the glass.' },
    items: [
      {
        name: { tr: 'Yeni Rakı', en: 'Yeni Rakı' },
        price: '350 ₺ / tek',
        desc: { tr: 'Balık sofralarının klasik eşlikçisi.', en: 'The classic companion of a fish table.' },
      },
      {
        name: { tr: 'Tekirdağ Rakısı', en: 'Tekirdağ Rakı' },
        price: '350 ₺ / tek',
        desc: { tr: 'Üzüm bağının ve anasonun dengesi.', en: 'The balance of grape and anise.' },
      },
      {
        name: { tr: 'Efe Gold', en: 'Efe Gold' },
        price: '400 ₺ / tek',
        desc: { tr: 'Yumuşak içimli, altın dokunuşlu rakı.', en: 'Smooth, golden-touched rakı.' },
      },
      {
        name: { tr: 'Sarı Zeybek 3 Meşe', en: 'Sarı Zeybek 3 Meşe' },
        price: '350 ₺ / tek',
        desc: { tr: 'Üç meşe fıçıda olgunlaştırılmış.', en: 'Matured in three oak barrels.' },
      },
      {
        name: { tr: 'Beylerbeyi Göbek', en: 'Beylerbeyi Göbek' },
        price: '450 ₺ / tek',
        desc: { tr: 'Göbek anasonlu, özel seleksiyon.', en: 'Special selection with heart anise.' },
      },
      {
        name: { tr: 'Ouzo of Plomari', en: 'Ouzo of Plomari' },
        price: '450 ₺ / kadeh',
        desc: { tr: 'Ege’nin diğer yakasından, anason dostumuz.', en: 'From across the Aegean — our aniseed friend.' },
      },
      {
        name: { tr: 'Zeytin Negroni', en: 'Olive Negroni' },
        price: '750 ₺',
        badge: { tr: 'İmza', en: 'Signature' },
        desc: { tr: 'Yeşil zeytinle demlenmiş dry gin, tatlı vermut, bitter likör, itır yaprağı ve zeytinyağı.', en: 'Dry gin infused with green olive, sweet vermouth, bitter liqueur, geranium leaf and olive oil.' },
      },
      {
        name: { tr: 'Domates', en: 'Tomato' },
        price: '750 ₺',
        badge: { tr: 'İmza', en: 'Signature' },
        desc: { tr: '1924 Giritli zeytinyağıyla yıkanmış dry gin, damla sakızı, domates cordial, fesleğen ve balzamik.', en: 'Dry gin washed with 1924 Giritli olive oil, mastic, tomato cordial, basil and balsamic.' },
      },
      {
        name: { tr: 'Karpuz', en: 'Watermelon' },
        price: '750 ₺',
        badge: { tr: 'İmza', en: 'Signature' },
        desc: { tr: 'Hibiscus ve kakuleyle demlenmiş rom, Lillet Blanc, karpuz & çilek oleo saccharum, nane ve lime.', en: 'Rom infused with hibiscus and cardamom, Lillet Blanc, watermelon & strawberry oleo saccharum, mint and lime.' },
      },
      {
        name: { tr: 'Kuzu Kulağı', en: 'Sorrel' },
        price: '750 ₺',
        badge: { tr: 'İmza', en: 'Signature' },
        desc: { tr: '1924 Giritli zeytinyağıyla yıkanmış dry gin, kavun, kuzu kulağı ve narenciye karışımı.', en: 'Dry gin washed with 1924 Giritli olive oil, melon, sorrel and citrus blend.' },
      },
      {
        name: { tr: 'Espresso Martini', en: 'Espresso Martini' },
        price: '750 ₺',
        desc: { tr: 'Votka, kahve likörü ve taze espresso.', en: 'Vodka, coffee liqueur and fresh espresso.' },
      },
      {
        name: { tr: 'Aperol Spritz', en: 'Aperol Spritz' },
        price: '750 ₺',
        desc: { tr: 'Aperol, prosecco ve soda.', en: 'Aperol, prosecco and soda.' },
      },
      {
        name: { tr: 'Old Fashioned', en: 'Old Fashioned' },
        price: '750 ₺',
        desc: { tr: 'Bourbon, şeker ve Angostura bitter.', en: 'Bourbon, sugar and Angostura bitters.' },
      },
      {
        name: { tr: 'Negroni', en: 'Negroni' },
        price: '750 ₺',
        desc: { tr: 'Gin, Campari ve rosso vermut.', en: 'Gin, Campari and rosso vermouth.' },
      },
    ],
  },
  {
    id: 'icecek',
    label: { tr: 'İçecekler', en: 'Beverages' },
    note: { tr: 'Geniş şarap ve viski seçkimiz için servis ekibimize danışabilirsiniz.', en: 'Ask our service team about our full wine and whiskey selection.' },
    items: [
      {
        name: { tr: 'Uludağ Premium Su 1L', en: 'Uludağ Premium Water 1L' },
        price: '100 ₺',
        desc: { tr: 'Bursa’nın dağ suyu.', en: 'Water from Bursa’s mountain.' },
      },
      {
        name: { tr: 'Uludağ Gazoz 250ml', en: 'Uludağ Gazoz 250ml' },
        price: '120 ₺',
        desc: { tr: 'Bursa’nın efsane gazozu.', en: 'Bursa’s legendary fizzy drink.' },
      },
      {
        name: { tr: 'Coca-Cola / Fanta 250ml', en: 'Coca-Cola / Fanta 250ml' },
        price: '120 ₺',
        desc: { tr: 'Klasik tercihler.', en: 'The classics.' },
      },
      {
        name: { tr: 'Doğanay Şalgam 300ml', en: 'Doğanay Şalgam 300ml' },
        price: '120 ₺',
        desc: { tr: 'Acılı ya da sade.', en: 'Spicy or plain.' },
      },
      {
        name: { tr: 'Efes Malt 50cl', en: 'Efes Malt 50cl' },
        price: '300 ₺',
        desc: { tr: 'Balık sofranıza buz gibi.', en: 'Ice-cold with your fish.' },
      },
      {
        name: { tr: 'Bomonti 50cl', en: 'Bomonti 50cl' },
        price: '350 ₺',
        desc: { tr: 'Fıçı lezzetinde şişe.', en: 'Bottle with a draught soul.' },
      },
      {
        name: { tr: 'Becks 50cl', en: 'Becks 50cl' },
        price: '300 ₺',
        desc: { tr: 'Hafif ve ferah.', en: 'Light and refreshing.' },
      },
      {
        name: { tr: 'Corona 33cl', en: 'Corona 33cl' },
        price: '350 ₺',
        desc: { tr: 'Limon dilimi eşliğinde.', en: 'Best served with lime.' },
      },
      {
        name: { tr: 'Alkolsüz Bira 500ml', en: 'Alcohol-Free Beer 500ml' },
        price: '300 ₺',
        desc: { tr: 'Aynı keyif, sıfır alkol.', en: 'All the taste, none of the alcohol.' },
      },
    ],
  },
];

// ------------------------------------------------------------
// GÖRSELLER
// ------------------------------------------------------------
const U = (id: string) => `https://images.unsplash.com/${id}?auto=format&fit=crop&q=80`;

// Son derece güvenilir yedek havuzu — görsel yüklenmezse buraya düşer.
export const SAFE_POOL = [
  U('photo-1517248135467-4c7edcad34c4'),
  U('photo-1540189549336-e6e99c3679fe'),
  U('photo-1555396273-367ea4eb4db5'),
  U('photo-1553621042-f6e147245754'),
  U('photo-1507525428034-b723cf961d3e'),
];

export const HERO_IMAGES = [
  U('photo-1505142468610-359e7d316be0'),
  U('photo-1507525428034-b723cf961d3e'),
  ...SAFE_POOL,
];

export const STORY_IMAGES = {
  main: [U('photo-1517248135467-4c7edcad34c4'), ...SAFE_POOL],
  sea: [U('photo-1507525428034-b723cf961d3e'), ...SAFE_POOL],
};

export const EXPERIENCE_IMAGES = [
  U('photo-1414235077428-338989a2e8c0'),
  U('photo-1552566626-52f8b828add9'),
  U('photo-1555396273-367ea4eb4db5'),
  ...SAFE_POOL,
];

const MENU_POOLS: Record<string, string[]> = {
  tadim: [U('photo-1414235077428-338989a2e8c0'), U('photo-1601050690597-df0568f70950'), U('photo-1533777857889-4be7c70b33f7')],
  hosluklar: [U('photo-1540189549336-e6e99c3679fe'), U('photo-1546069901-ba9599a7e63c'), U('photo-1476224203421-9ac39bcb3327')],
  cig: [U('photo-1543489822-c49534f3271f'), U('photo-1579584425555-c3ce17fd4351'), U('photo-1553621042-f6e147245754')],
  zeytinyagli: [U('photo-1540189549336-e6e99c3679fe'), U('photo-1512621776951-a57141f2eefd'), U('photo-1546069901-ba9599a7e63c')],
  salatalar: [U('photo-1512621776951-a57141f2eefd'), U('photo-1540189549336-e6e99c3679fe'), U('photo-1546069901-ba9599a7e63c')],
  sicak: [U('photo-1553621042-f6e147245754'), U('photo-1543489822-c49534f3271f'), U('photo-1579584425555-c3ce17fd4351')],
  ana: [U('photo-1596462502278-27bfdc403348'), U('photo-1553621042-f6e147245754'), U('photo-1543489822-c49534f3271f')],
  balik: [U('photo-1553621042-f6e147245754'), U('photo-1543489822-c49534f3271f'), U('photo-1579584425555-c3ce17fd4351')],
  tatli: [U('photo-1565958011703-44f9829ba187'), U('photo-1567620905732-2d1ec7ab7445'), U('photo-1551107696-a4b0c5a106db')],
  raki: [U('photo-1510812431401-41d2bd2722f3'), U('photo-1470337458703-46ad1756a187'), U('photo-1551024709-8f23befc6f87')],
  icecek: [U('photo-1510812431401-41d2bd2722f3'), U('photo-1551024709-8f23befc6f87'), U('photo-1470337458703-46ad1756a187')],
};

export function menuImage(categoryId: string, index: number): string {
  const pool = MENU_POOLS[categoryId] ?? SAFE_POOL;
  return pool[index % pool.length];
}

export const GALLERY = [
  { src: [U('photo-1507525428034-b723cf961d3e'), ...SAFE_POOL], alt: 'Marmara kıyısı, Mudanya', caption: { tr: 'Mudanya kıyısı', en: 'Mudanya coastline' }, span: true },
  { src: [U('photo-1596462502278-27bfdc403348'), ...SAFE_POOL], alt: 'Izgara ahtapot tabağı', caption: { tr: 'Izgara ahtapot', en: 'Grilled octopus' }, span: false },
  { src: [U('photo-1414235077428-338989a2e8c0'), ...SAFE_POOL], alt: 'Restoran atmosferi', caption: { tr: 'Sofra atmosferi', en: 'Table atmosphere' }, span: false },
  { src: [U('photo-1540189549336-e6e99c3679fe'), ...SAFE_POOL], alt: 'Meze ve salatalar', caption: { tr: 'Mezeler hazır', en: 'Meze ready' }, span: false },
  { src: [U('photo-1553621042-f6e147245754'), ...SAFE_POOL], alt: 'Izgara balık', caption: { tr: 'Izgara balık', en: 'Grilled fish' }, span: true },
  { src: [U('photo-1517248135467-4c7edcad34c4'), ...SAFE_POOL], alt: 'Butik restoran salonu', caption: { tr: 'Butik salon', en: 'Boutique dining room' }, span: false },
  { src: [U('photo-1510812431401-41d2bd2722f3'), ...SAFE_POOL], alt: 'Şarap ve rakı servisi', caption: { tr: 'İyi bir eşlik', en: 'A fine pairing' }, span: false },
  { src: [U('photo-1546069901-ba9599a7e63c'), ...SAFE_POOL], alt: 'Denizden gelen tabak', caption: { tr: 'Denizden gelen', en: 'From the sea' }, span: false },
];
