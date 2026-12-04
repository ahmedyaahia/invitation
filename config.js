// إعدادات الدعوة — عدّل القيم هنا فقط
window.INVITE_CONFIG = {
  groom: 'احمد',
  bride: 'فوفا',
  groomEn: 'Ahmed',
  brideEn: 'Foufa',

  date: '2027-01-08T19:00:00+02:00',
  timeZone: 'Africa/Cairo',
  dateDisplayEn: '8 يناير 2027',

  venue: 'مسجد المشير طنطاوي',
  venueEn: 'El-Mosheer Tantawy Mosque',
  address: '',
  addressEn: '',
  mapUrl: 'https://maps.app.goo.gl/f365jTEZj9TEyzxs5',

  whatsappNumber: '201004336275',
  wishesCode: 'toscana2027',

  // وسائط تجريبية (نفس أصول ديمو Wedvite Toscana — للمعاينة فقط)
  media: {
    envelopeClosed:
      'https://vtwrzikavnlkqyhjcbsu.supabase.co/storage/v1/object/public/wedding-media/_assets/envelope-library/og/goldleaf-terracotta-square.jpg',
    venueSketch: 'https://wedvite.net/gallery/gallery-4.jpg',
    envelopePoster: 'https://wedvite.net/envelopes/goldleaf-terracotta-open-poster.jpg',
    envelopeOpenVideo: 'https://wedvite.net/envelopes/goldleaf-terracotta-open.mp4',
    heroVideo: 'https://wedvite.net/toscana/hero-video.mp4',
    heroPoster: 'https://wedvite.net/envelopes/goldleaf-terracotta-open-poster.jpg',
    music: 'https://wedvite.net/toscana/intro-music.mp3',
    gallery: [
      'https://wedvite.net/gallery/gallery-1.jpg',
      'https://wedvite.net/gallery/gallery-2.jpg',
      'https://wedvite.net/gallery/gallery-3.jpg',
      'https://wedvite.net/gallery/gallery-4.jpg',
      'https://wedvite.net/gallery/gallery-5.jpg',
      'https://wedvite.net/gallery/gallery-6.jpg'
    ]
  },

  galleryTitle: 'لحظات غرقنا فيها',
  galleryIntro:
    'نرحب بكم في الأمسية التي نحتفل فيها ببداية حكايتنا — ليلة دافئة بين أحبّائنا، مليئة بالضحك والذكريات الجميلة.',

  welcomeTitle: '!أهلاً وسهلاً',
  welcomeText:
    'يسعدنا أن تكونوا جزءاً من يومنا المميز. حضوركم يعني لنا الكثير، ونتطلع إلى مشاركتكم فرحتنا في أجواء ساحرة.',

  story:
    'التقينا في يوم عادي واكتشفنا أن أجمل الحكايات تبدأ بابتسامة. اليوم ندعوكم لتكونوا جزءاً من بداية حكايتنا — ليلة مليئة بالحب والضحك والرقص تحت النجوم.',

  schedule: [
    { time: '5:00 م', title: 'استقبال الضيوف', note: 'مشروبات ترحيبية في الحديقة' },
    { time: '6:00 م', title: 'مراسم الزفاف', note: 'لحظة القلوب تلتقي' },
    { time: '7:30 م', title: 'عشاء احتفالي', note: 'أطباق توسكانية ونبيذ محلي' },
    { time: '9:00 م', title: 'الحفل والرقص', note: 'حتى آخر لحظة من الفرح' }
  ],

  // إعدادات Supabase
  supabaseUrl: 'https://rihbvsogcjhjerfzpaja.supabase.co',
  supabasePublishableKey: 'sb_publishable_xWBoyf0dXYeN3MFsjOhRcA_GSa3CxQL',
};
