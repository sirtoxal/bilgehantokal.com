// Oyun listesi. Sayfa bu dosyadan çizilir, başka yere dokunmak gerekmez.
//
// Yeni oyun eklemek:
//   1. Oyunun web çıktısını games/oyun-adi/ klasörüne koy (içinde index.html olsun).
//   2. Görsellerini games/img/oyun-adi/ klasörüne koy (en azından 16:9 bir poster.jpg).
//   3. Aşağıya, listenin EN BAŞINA bir kayıt ekle. İlk kayıt sayfanın üstünde büyük görünür,
//      diğerleri altta kart olur.
//
// Zorunlu:   id, name, line, poster, alt, tint, phone
// İsteğe bağlı: loop / loopSmall (sessiz tanıtım videosu), button (oyna düğmesinin rengi),
//               facts, shots, mb (ilk açılışta inen boyut, 15 MB üstündeyse yaz)
// tint koyu bir renk olmalı, üstüne beyaz yazı geliyor.

const GAMES = [
  {
    id: 'robowars',
    name: 'Robowars',
    line: {
      tr: 'Robotunu parça parça kur, arenaya sür, rakibini dağıt. Vuruşu doğru anda bırakan kazanır.',
      en: 'Build a robot piece by piece, drive it into the arena and wreck the other one. Good timing wins.',
    },
    poster: 'img/robowars/poster.jpg',
    loop: 'img/robowars/loop.mp4',
    loopSmall: 'img/robowars/loop-small.mp4',
    alt: {
      tr: 'İki savaş robotu arenanın ortasında kıvılcımlar içinde çarpışıyor',
      en: 'Two combat robots collide in the middle of the arena in a burst of sparks',
    },
    tint: '#141a38',
    button: '#ffc531',
    phone: true,
    facts: [
      { tr: ['Tür', 'Robot dövüşü'], en: ['Genre', 'Robot combat'] },
      { tr: ['İçerik', '19 silah, 4 arena, 5 robotlu kapışma'], en: ['Content', '19 weapons, 4 arenas, 5-robot rumble'] },
      { tr: ['Oyuncu', 'Tek kişi ya da çevrim içi 4 kişiye kadar, telefon ve bilgisayarda'], en: ['Players', 'Solo or online with up to 4 players, on phone and computer'] },
      { tr: ['Yapım', 'Three.js, Rapier fizik motoru'], en: ['Made with', 'Three.js, Rapier physics'] },
    ],
    shots: [
      { src: 'img/robowars/box.jpg', name: 'Steel Box', tr: 'Testereler, köşe balyozları ve vidalar', en: 'Floor saws, corner hammers and screws' },
      { src: 'img/robowars/roof.jpg', name: 'Neon Roof', tr: 'Korkuluk alçak, uçan aşağı düşer', en: 'Low rail. Fly out and you fall' },
      { src: 'img/robowars/dock.jpg', name: 'The Dock', tr: 'Dönen diskler savurur, mızraklar kaldırır', en: 'Spinning discs, and spikes from below' },
      { src: 'img/robowars/pit.jpg', name: 'The Pit', tr: 'Zemin çöker, alev fışkırır, plaka fırlatır', en: 'The floor drops, fire vents, a plate flips you' },
    ],
  },
];
