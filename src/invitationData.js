/**
 * =========================================================================
 * ملف بيانات وتفاصيل دعوة الزفاف
 * INVITATION CONFIGURATION FILE
 * =========================================================================
 * يمكنك تغيير أي صورة بكل سهولة إما:
 * 1) استبدال ملف الصورة مباشرة في مجلد public (مثل: couple.jpg أو children.png)
 * 2) أو تعديل المسار هنا في هذا الملف مباشرة.
 * =========================================================================
 */

export const INVITATION_DATA = {
  // =========================================================================
  // 📸 قسم الصور (جميع الصور موجودة في مجلد public ويمكن استبدالها وتغييرها بسهولة)
  // =========================================================================
  images: {
    // 1. صورة العروسين الرئيسية (الصورة 1 في معرض الصور)
    couple: "/couple.jpg",

    // 2. صور معرض الصور
    gallery1: "/gallery_sunset.jpg",
    gallery2: "/gallery1.jpg",

    // 3. صورة الأطفال في أسفل الدعوة
    children: "/children.png",

    // 4. صورة الظرف الملكي (شاشة البداية)
    envelope: "/envelope.png",

    // 5. صورة الستارة المخملية (أعلى البطاقة)
    curtain: "/curtain.png",

    // 6. صورة باقة الورد (أعلى اليمين)
    bouquet: "/bouquet.png",

    // 7. صورة الحمامة الطائرة
    dove: "/dove.png",
  },

  // ترويسة الغلاف والظرف
  envelopeHeader: "We're getting married",

  // الاسمان بالخط الإنجليزي المائل (مثل الصورة المرجعية تماماً)
  scriptNames: "Mahmoud & Rana",

  // ترويسة الدعوة
  headerTitleEn: "THE WEDDING OF OUR CHILDREN",
  headerTitleAr: "حفل زفاف مبارك",

  // بيانات العريس
  groom: {
    name: "Mahmoud",
    nameAr: "محمود",
    subtitle: "GROOM"
  },

  // بيانات العروس
  bride: {
    name: "Rana",
    nameAr: "رنا",
    subtitle: "BRIDE"
  },

  // عبارة الدعوة الترحيبية بالإنجليزية
  welcomeMessage: "We would love to have you with us as we celebrate the beginning of our forever.",

  // معرض الصور
  gallery: {
    title: "PHOTO GALLERY",
    photos: [
      { id: 1, src: "/gallery_sunset.jpg", fallback: "/images/gallery_sunset.jpg", alt: "لحظات رومانسية عند الغروب" },
      { id: 2, src: "/gallery1.jpg", fallback: "/images/gallery1.jpg", alt: "صورة من ذكريات العروسين" },
    ],
    photoMainPortrait: "/couple.jpg",
  },

  // تفاصيل الموعد والوقت (العد التنازلي)
  schedule: {
    headingEn: "THE WEDDING PARTY WILL TAKE PLACE AT:",
    timeDisplay: "7:00 PM",
    dateDayName: "SUNDAY",
    dateDayNameAr: "الأحد",
    dateDayNumber: "17",
    dateMonthYear: "JANUARY 2027",
    dateMonthYearAr: "يناير ٢٠٢٧",
    // تاريخ ووقت الحفل لحساب العد التنازلي: 17 يناير 2027 الساعة 3:00 عصراً
    targetDateTime: "2027-01-17T15:00:00"
  },

  // تفاصيل المكان وخريطة Google Maps
  location: {
    title: "LOCATION",
    venueName: "Egypt View",
    venueNameAr: "إيجيبت فيو",
    address: "",
    addressAr: "إيجيبت فيو",
    // رابط خريطة Google Maps المرسل من المستخدم
    googleMapsUrl: "https://maps.app.goo.gl/uY1CkGNshYew2TMo6?g_st=aw",
    // تضمين خريطة Google Maps
    mapEmbedIframe: "https://maps.google.com/maps?q=Egypt+View&t=&z=15&ie=UTF8&iwloc=&output=embed"
  },

  // تأكيد الحضور ورسائل التهنئة للعروسين (RSVP)
  rsvp: {
    title: "RSVP",
    subtitle: "PLEASE CONFIRM YOUR ATTENDANCE",
    namePlaceholder: "Name",
    messagePlaceholder: "Leave a message for Mahmoud & Rana...",
    submitText: "SEND RSVP",
    successHeading: "THANK YOU!",
    successMessage: "Your message has been received with love for Mahmoud & Rana ❤️"
  },

  // مسار ملف الموسيقى الرومانسية
  audioTrack: "/song.mp3"
};

