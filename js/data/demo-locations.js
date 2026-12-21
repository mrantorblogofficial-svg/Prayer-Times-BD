// All 64 official districts of Bangladesh across 8 divisions.
// sampleTimings are placeholder demonstration values for UI preview prior to live API integration.
window.BD_LOCATIONS = [
  // ================= DHAKA DIVISION (13 Districts) =================
  {
    id: "dhaka",
    divisionBn: "ঢাকা বিভাগ",
    divisionEn: "Dhaka Division",
    districtBn: "ঢাকা",
    districtEn: "Dhaka",
    lat: 23.8103,
    lng: 90.4125,
    upazilas: [
      { id: "dhaka-sadar", nameBn: "ঢাকা সদর", nameEn: "Dhaka Sadar", lat: 23.8103, lng: 90.4125 },
      { id: "keraniganj", nameBn: "কেরানীগঞ্জ", nameEn: "Keraniganj", lat: 23.6889, lng: 90.3497 },
      { id: "savar", nameBn: "সাভার", nameEn: "Savar", lat: 23.8583, lng: 90.2667 },
      { id: "dhamrai", nameBn: "ধামরাই", nameEn: "Dhamrai", lat: 23.9167, lng: 90.2167 },
      { id: "nawabganj-dhaka", nameBn: "নবাবগঞ্জ", nameEn: "Nawabganj", lat: 23.6625, lng: 90.1639 }
    ],
    sampleTimings: { Fajr: "05:18", Dhuhr: "11:58", Asr: "15:52", Maghrib: "17:16", Isha: "18:35" }
  },
  {
    id: "faridpur",
    divisionBn: "ঢাকা বিভাগ",
    divisionEn: "Dhaka Division",
    districtBn: "ফরিদপুর",
    districtEn: "Faridpur",
    lat: 23.6078,
    lng: 89.8429,
    upazilas: [{ id: "faridpur-sadar", nameBn: "ফরিদপুর সদর", nameEn: "Faridpur Sadar", lat: 23.6078, lng: 89.8429 }],
    sampleTimings: { Fajr: "05:21", Dhuhr: "12:01", Asr: "15:55", Maghrib: "17:19", Isha: "18:38" }
  },
  {
    id: "gazipur",
    divisionBn: "ঢাকা বিভাগ",
    divisionEn: "Dhaka Division",
    districtBn: "গাজীপুর",
    districtEn: "Gazipur",
    lat: 23.9999,
    lng: 90.4203,
    upazilas: [{ id: "gazipur-sadar", nameBn: "গাজীপুর সদর", nameEn: "Gazipur Sadar", lat: 23.9999, lng: 90.4203 }],
    sampleTimings: { Fajr: "05:17", Dhuhr: "11:57", Asr: "15:51", Maghrib: "17:15", Isha: "18:34" }
  },
  {
    id: "gopalganj",
    divisionBn: "ঢাকা বিভাগ",
    divisionEn: "Dhaka Division",
    districtBn: "গোপালগঞ্জ",
    districtEn: "Gopalganj",
    lat: 23.005,
    lng: 89.8266,
    upazilas: [{ id: "gopalganj-sadar", nameBn: "গোপালগঞ্জ সদর", nameEn: "Gopalganj Sadar", lat: 23.005, lng: 89.8266 }],
    sampleTimings: { Fajr: "05:22", Dhuhr: "12:02", Asr: "15:56", Maghrib: "17:20", Isha: "18:39" }
  },
  {
    id: "kishoreganj",
    divisionBn: "ঢাকা বিভাগ",
    divisionEn: "Dhaka Division",
    districtBn: "কিশোরগঞ্জ",
    districtEn: "Kishoreganj",
    lat: 24.4449,
    lng: 90.7766,
    upazilas: [{ id: "kishoreganj-sadar", nameBn: "কিশোরগঞ্জ সদর", nameEn: "Kishoreganj Sadar", lat: 24.4449, lng: 90.7766 }],
    sampleTimings: { Fajr: "05:15", Dhuhr: "11:55", Asr: "15:48", Maghrib: "17:12", Isha: "18:31" }
  },
  {
    id: "madaripur",
    divisionBn: "ঢাকা বিভাগ",
    divisionEn: "Dhaka Division",
    districtBn: "মাদারীপুর",
    districtEn: "Madaripur",
    lat: 23.1641,
    lng: 90.1896,
    upazilas: [{ id: "madaripur-sadar", nameBn: "মাদারীপুর সদর", nameEn: "Madaripur Sadar", lat: 23.1641, lng: 90.1896 }],
    sampleTimings: { Fajr: "05:20", Dhuhr: "12:00", Asr: "15:54", Maghrib: "17:18", Isha: "18:37" }
  },
  {
    id: "manikganj",
    divisionBn: "ঢাকা বিভাগ",
    divisionEn: "Dhaka Division",
    districtBn: "মানিকগঞ্জ",
    districtEn: "Manikganj",
    lat: 23.8617,
    lng: 90.0003,
    upazilas: [{ id: "manikganj-sadar", nameBn: "মানিকগঞ্জ সদর", nameEn: "Manikganj Sadar", lat: 23.8617, lng: 90.0003 }],
    sampleTimings: { Fajr: "05:19", Dhuhr: "11:59", Asr: "15:53", Maghrib: "17:17", Isha: "18:36" }
  },
  {
    id: "munshiganj",
    divisionBn: "ঢাকা বিভাগ",
    divisionEn: "Dhaka Division",
    districtBn: "মুন্সীগঞ্জ",
    districtEn: "Munshiganj",
    lat: 23.5422,
    lng: 90.5305,
    upazilas: [{ id: "munshiganj-sadar", nameBn: "মুন্সীগঞ্জ সদর", nameEn: "Munshiganj Sadar", lat: 23.5422, lng: 90.5305 }],
    sampleTimings: { Fajr: "05:18", Dhuhr: "11:58", Asr: "15:52", Maghrib: "17:16", Isha: "18:35" }
  },
  {
    id: "narayanganj",
    divisionBn: "ঢাকা বিভাগ",
    divisionEn: "Dhaka Division",
    districtBn: "নারায়ণগঞ্জ",
    districtEn: "Narayanganj",
    lat: 23.6238,
    lng: 90.5,
    upazilas: [{ id: "narayanganj-sadar", nameBn: "নারায়ণগঞ্জ সদর", nameEn: "Narayanganj Sadar", lat: 23.6238, lng: 90.5 }],
    sampleTimings: { Fajr: "05:18", Dhuhr: "11:58", Asr: "15:52", Maghrib: "17:16", Isha: "18:35" }
  },
  {
    id: "narsingdi",
    divisionBn: "ঢাকা বিভাগ",
    divisionEn: "Dhaka Division",
    districtBn: "নরসিংদী",
    districtEn: "Narsingdi",
    lat: 23.9322,
    lng: 90.7154,
    upazilas: [{ id: "narsingdi-sadar", nameBn: "নরসিংদী সদর", nameEn: "Narsingdi Sadar", lat: 23.9322, lng: 90.7154 }],
    sampleTimings: { Fajr: "05:16", Dhuhr: "11:56", Asr: "15:50", Maghrib: "17:14", Isha: "18:33" }
  },
  {
    id: "rajbari",
    divisionBn: "ঢাকা বিভাগ",
    divisionEn: "Dhaka Division",
    districtBn: "রাজবাড়ী",
    districtEn: "Rajbari",
    lat: 23.7151,
    lng: 89.5875,
    upazilas: [{ id: "rajbari-sadar", nameBn: "রাজবাড়ী সদর", nameEn: "Rajbari Sadar", lat: 23.7151, lng: 89.5875 }],
    sampleTimings: { Fajr: "05:22", Dhuhr: "12:02", Asr: "15:56", Maghrib: "17:20", Isha: "18:39" }
  },
  {
    id: "shariatpur",
    divisionBn: "ঢাকা বিভাগ",
    divisionEn: "Dhaka Division",
    districtBn: "শরীয়তপুর",
    districtEn: "Shariatpur",
    lat: 23.2423,
    lng: 90.4348,
    upazilas: [{ id: "shariatpur-sadar", nameBn: "শরীয়তপুর সদর", nameEn: "Shariatpur Sadar", lat: 23.2423, lng: 90.4348 }],
    sampleTimings: { Fajr: "05:19", Dhuhr: "11:59", Asr: "15:53", Maghrib: "17:17", Isha: "18:36" }
  },
  {
    id: "tangail",
    divisionBn: "ঢাকা বিভাগ",
    divisionEn: "Dhaka Division",
    districtBn: "টাঙ্গাইল",
    districtEn: "Tangail",
    lat: 24.2513,
    lng: 89.9167,
    upazilas: [{ id: "tangail-sadar", nameBn: "টাঙ্গাইল সদর", nameEn: "Tangail Sadar", lat: 24.2513, lng: 89.9167 }],
    sampleTimings: { Fajr: "05:19", Dhuhr: "11:59", Asr: "15:52", Maghrib: "17:16", Isha: "18:35" }
  },

  // ================= CHATTOGRAM DIVISION (11 Districts) =================
  {
    id: "chattogram",
    divisionBn: "চট্টগ্রাম বিভাগ",
    divisionEn: "Chattogram Division",
    districtBn: "চট্টগ্রাম",
    districtEn: "Chattogram",
    lat: 22.3569,
    lng: 91.7832,
    upazilas: [
      { id: "chattogram-sadar", nameBn: "চট্টগ্রাম সদর", nameEn: "Chattogram Sadar", lat: 22.3569, lng: 91.7832 },
      { id: "hathazari", nameBn: "হাটহাজারী", nameEn: "Hathazari", lat: 22.5056, lng: 91.8069 }
    ],
    sampleTimings: { Fajr: "05:11", Dhuhr: "11:52", Asr: "15:47", Maghrib: "17:12", Isha: "18:30" }
  },
  {
    id: "bandarban",
    divisionBn: "চট্টগ্রাম বিভাগ",
    divisionEn: "Chattogram Division",
    districtBn: "বান্দরবান",
    districtEn: "Bandarban",
    lat: 22.1953,
    lng: 92.2184,
    upazilas: [{ id: "bandarban-sadar", nameBn: "বান্দরবান সদর", nameEn: "Bandarban Sadar", lat: 22.1953, lng: 92.2184 }],
    sampleTimings: { Fajr: "05:10", Dhuhr: "11:51", Asr: "15:46", Maghrib: "17:11", Isha: "18:29" }
  },
  {
    id: "brahmanbaria",
    divisionBn: "চট্টগ্রাম বিভাগ",
    divisionEn: "Dhaka Division",
    districtBn: "ব্রাহ্মণবাড়িয়া",
    districtEn: "Brahmanbaria",
    lat: 23.9571,
    lng: 91.1115,
    upazilas: [{ id: "brahmanbaria-sadar", nameBn: "ব্রাহ্মণবাড়িয়া সদর", nameEn: "Brahmanbaria Sadar", lat: 23.9571, lng: 91.1115 }],
    sampleTimings: { Fajr: "05:14", Dhuhr: "11:54", Asr: "15:48", Maghrib: "17:12", Isha: "18:31" }
  },
  {
    id: "chandpur",
    divisionBn: "চট্টগ্রাম বিভাগ",
    divisionEn: "Chattogram Division",
    districtBn: "চাঁদপুর",
    districtEn: "Chandpur",
    lat: 23.2333,
    lng: 90.6712,
    upazilas: [{ id: "chandpur-sadar", nameBn: "চাঁদপুর সদর", nameEn: "Chandpur Sadar", lat: 23.2333, lng: 90.6712 }],
    sampleTimings: { Fajr: "05:18", Dhuhr: "11:58", Asr: "15:52", Maghrib: "17:16", Isha: "18:35" }
  },
  {
    id: "comilla",
    divisionBn: "চট্টগ্রাম বিভাগ",
    divisionEn: "Chattogram Division",
    districtBn: "কুমিল্লা",
    districtEn: "Cumilla",
    lat: 23.4607,
    lng: 91.1809,
    upazilas: [{ id: "cumilla-sadar", nameBn: "কুমিল্লা সদর", nameEn: "Cumilla Sadar", lat: 23.4607, lng: 91.1809 }],
    sampleTimings: { Fajr: "05:15", Dhuhr: "11:55", Asr: "15:49", Maghrib: "17:13", Isha: "18:32" }
  },
  {
    id: "coxs-bazar",
    divisionBn: "চট্টগ্রাম বিভাগ",
    divisionEn: "Chattogram Division",
    districtBn: "কক্সবাজার",
    districtEn: "Cox's Bazar",
    lat: 21.4272,
    lng: 92.0058,
    upazilas: [{ id: "coxs-bazar-sadar", nameBn: "কক্সবাজার সদর", nameEn: "Cox's Bazar Sadar", lat: 21.4272, lng: 92.0058 }],
    sampleTimings: { Fajr: "05:11", Dhuhr: "11:52", Asr: "15:48", Maghrib: "17:13", Isha: "18:30" }
  },
  {
    id: "feni",
    divisionBn: "চট্টগ্রাম বিভাগ",
    divisionEn: "Chattogram Division",
    districtBn: "ফেনী",
    districtEn: "Feni",
    lat: 23.0159,
    lng: 91.3976,
    upazilas: [{ id: "feni-sadar", nameBn: "ফেনী সদর", nameEn: "Feni Sadar", lat: 23.0159, lng: 91.3976 }],
    sampleTimings: { Fajr: "05:14", Dhuhr: "11:54", Asr: "15:49", Maghrib: "17:13", Isha: "18:31" }
  },
  {
    id: "khagrachhari",
    divisionBn: "চট্টগ্রাম বিভাগ",
    divisionEn: "Chattogram Division",
    districtBn: "খাগড়াছড়ি",
    districtEn: "Khagrachhari",
    lat: 23.1193,
    lng: 91.9847,
    upazilas: [{ id: "khagrachhari-sadar", nameBn: "খাগড়াছড়ি সদর", nameEn: "Khagrachhari Sadar", lat: 23.1193, lng: 91.9847 }],
    sampleTimings: { Fajr: "05:11", Dhuhr: "11:51", Asr: "15:46", Maghrib: "17:10", Isha: "18:28" }
  },
  {
    id: "lakshmipur",
    divisionBn: "চট্টগ্রাম বিভাগ",
    divisionEn: "Chattogram Division",
    districtBn: "লক্ষ্মীপুর",
    districtEn: "Laxmipur",
    lat: 22.9447,
    lng: 90.8282,
    upazilas: [{ id: "lakshmipur-sadar", nameBn: "লক্ষ্মীপুর সদর", nameEn: "Laxmipur Sadar", lat: 22.9447, lng: 90.8282 }],
    sampleTimings: { Fajr: "05:17", Dhuhr: "11:57", Asr: "15:52", Maghrib: "17:16", Isha: "18:34" }
  },
  {
    id: "noakhali",
    divisionBn: "চট্টগ্রাম বিভাগ",
    divisionEn: "Chattogram Division",
    districtBn: "নোয়াখালী",
    districtEn: "Noakhali",
    lat: 22.8696,
    lng: 91.0995,
    upazilas: [{ id: "noakhali-sadar", nameBn: "নোয়াখালী সদর", nameEn: "Noakhali Sadar", lat: 22.8696, lng: 91.0995 }],
    sampleTimings: { Fajr: "05:16", Dhuhr: "11:56", Asr: "15:51", Maghrib: "17:15", Isha: "18:33" }
  },
  {
    id: "rangamati",
    divisionBn: "চট্টগ্রাম বিভাগ",
    divisionEn: "Chattogram Division",
    districtBn: "রাঙ্গামাটি",
    districtEn: "Rangamati",
    lat: 22.6574,
    lng: 92.1733,
    upazilas: [{ id: "rangamati-sadar", nameBn: "রাঙ্গামাটি সদর", nameEn: "Rangamati Sadar", lat: 22.6574, lng: 92.1733 }],
    sampleTimings: { Fajr: "05:10", Dhuhr: "11:50", Asr: "15:45", Maghrib: "17:09", Isha: "18:27" }
  },

  // ================= RAJSHAHI DIVISION (8 Districts) =================
  {
    id: "rajshahi",
    divisionBn: "রাজশাহী বিভাগ",
    divisionEn: "Rajshahi Division",
    districtBn: "রাজশাহী",
    districtEn: "Rajshahi",
    lat: 24.3745,
    lng: 88.6042,
    upazilas: [{ id: "rajshahi-sadar", nameBn: "রাজশাহী সদর", nameEn: "Rajshahi Sadar", lat: 24.3745, lng: 88.6042 }],
    sampleTimings: { Fajr: "05:25", Dhuhr: "12:05", Asr: "15:58", Maghrib: "17:23", Isha: "18:42" }
  },
  {
    id: "bogura",
    divisionBn: "রাজশাহী বিভাগ",
    divisionEn: "Rajshahi Division",
    districtBn: "বগুড়া",
    districtEn: "Bogura",
    lat: 24.8465,
    lng: 89.3773,
    upazilas: [{ id: "bogura-sadar", nameBn: "বগুড়া সদর", nameEn: "Bogura Sadar", lat: 24.8465, lng: 89.3773 }],
    sampleTimings: { Fajr: "05:21", Dhuhr: "12:01", Asr: "15:54", Maghrib: "17:18", Isha: "18:37" }
  },
  {
    id: "chapainawabganj",
    divisionBn: "রাজশাহী বিভাগ",
    divisionEn: "Rajshahi Division",
    districtBn: "চাঁপাইনবাবগঞ্জ",
    districtEn: "Chapainawabganj",
    lat: 24.5965,
    lng: 88.2775,
    upazilas: [{ id: "chapainawabganj-sadar", nameBn: "চাঁপাইনবাবগঞ্জ সদর", nameEn: "Chapainawabganj Sadar", lat: 24.5965, lng: 88.2775 }],
    sampleTimings: { Fajr: "05:26", Dhuhr: "12:06", Asr: "15:59", Maghrib: "17:24", Isha: "18:43" }
  },
  {
    id: "joypurhat",
    divisionBn: "রাজশাহী বিভাগ",
    divisionEn: "Rajshahi Division",
    districtBn: "জয়পুরহাট",
    districtEn: "Joypurhat",
    lat: 25.0968,
    lng: 89.0227,
    upazilas: [{ id: "joypurhat-sadar", nameBn: "জয়পুরহাট সদর", nameEn: "Joypurhat Sadar", lat: 25.0968, lng: 89.0227 }],
    sampleTimings: { Fajr: "05:22", Dhuhr: "12:02", Asr: "15:55", Maghrib: "17:
