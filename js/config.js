/* Liza Health Care — Configuration, Bilingual Strings & Data Layer */

window.LizaConfig = {
  DEMO_MODE: true,
  STORAGE_KEY: 'lizaDemo1',
  AUTH_SESSION_KEY: 'lizaAuth',
  MY_BOOKINGS_KEY: 'lizaMine',
  MY_RECEIPTS_KEY: 'lizaMyReceipts1',
  THEME_KEY: 'lizaTheme',
  LANG_KEY: 'lizaLang',

  /* Supabase public client settings (publishable/anon key only — never use service_role here) */
  SUPABASE: {
    enabled: true,
    url: 'https://zhwibejdskhrmjcbrsga.supabase.co',
    anonKey: 'sb_publishable_UujlGtXL-ieaBxAzlz6wmw_RzazYEoT'
  },

  /* UI strings: key: [English, Bengali] */
  T: {
    home: ['Home', 'হোম'],
    about: ['About Us', 'আমাদের সম্পর্কে'],
    docs: ['Our Doctors', 'আমাদের ডাক্তার'],
    serv: ['Services', 'সেবাসমূহ'],
    contact: ['Contact', 'যোগাযোগ'],
    book: ['Book Appointment', 'অ্যাপয়েন্টমেন্ট নিন'],
    why: ['Why Choose Us', 'কেন আমাদের বেছে নেবেন'],
    rev: ['Patient Testimonials (Demo)', 'রোগীদের মতামত (ডেমো নমুনা)'],
    hours: ['Opening Hours', 'খোলা থাকার সময়'],
    loc: ['Location', 'অবস্থান'],
    map: ['Open map', 'মানচিত্র দেখুন'],
    ecall: ['Emergency Call', 'ইমারজেন্সি কল করুন'],
    emg: ['Emergency', 'ইমারজেন্সি'],
    amb: ['Emergency Ambulance', 'জরুরি অ্যাম্বুলেন্স'],
    num: ['Emergency Call', 'জরুরি কল'],
    unset: ['Number not configured', 'নম্বর দেওয়া হয়নি'],
    demo: ['Demo data: ratings, reviews, doctors and numbers are fictional samples.', 'ডেমো ডেটা: ডাক্তার, রেটিং, রিভিউ ও নম্বর সব কাল্পনিক নমুনা।'],
    name: ['Doctor name', 'ডাক্তারের নাম'],
    dept: ['Department', 'বিভাগ'],
    day: ['Available day', 'উপস্থিতির দিন'],
    all: ['All', 'সব'],
    clear: ['Clear filters', 'ফিল্টার মুছুন'],
    none: ['Nothing found. Try clearing the filters.', 'কিছু পাওয়া যায়নি। ফিল্টার মুছে দেখুন।'],
    view: ['View Profile', 'প্রোফাইল দেখুন'],
    fee: ['Visiting fee', 'ভিজিট ফি'],
    days: ['Visiting days', 'ভিজিটের দিন'],
    time: ['Visiting hours', 'ভিজিটের সময়'],
    deg: ['Medical degree', 'মেডিকেল ডিগ্রি'],
    pname: ['Patient name', 'রোগীর নাম'],
    phone: ['Phone number', 'ফোন নম্বর'],
    age: ['Patient age', 'রোগীর বয়স'],
    date: ['Appointment date', 'অ্যাপয়েন্টমেন্টের তারিখ'],
    sess: ['Visiting session', 'ভিজিটিং সেশন'],
    choose: ['Choose', 'বাছাই করুন'],
    confirm: ['Confirm booking', 'বুকিং নিশ্চিত করুন'],
    wait: ['Booking…', 'বুকিং হচ্ছে…'],
    ok: ['Booking successful', 'বুকিং সফল হয়েছে'],
    serial: ['Serial number', 'সিরিয়াল নম্বর'],
    bid: ['Booking ID', 'বুকিং আইডি'],
    doctor: ['Doctor', 'ডাক্তার'],
    done: ['Done', 'ঠিক আছে'],
    e_name: ['Enter the patient name.', 'রোগীর নাম লিখুন।'],
    e_phone: ['Enter an 11-digit mobile number, such as 01700000000.', '১১ সংখ্যার মোবাইল নম্বর লিখুন, যেমন 01700000000।'],
    e_age: ['Enter an age from 0 to 120.', '০ থেকে ১২০-এর মধ্যে বয়স লিখুন।'],
    e_date: ['Choose a date within 60 days on a visiting day.', '৬০ দিনের মধ্যে ডাক্তারের উপস্থিতির দিন বাছুন।'],
    e_sess: ['Choose a session that has not ended.', 'শেষ হয়নি এমন সেশন বাছুন।'],
    e_dup: ['This phone already has a booking with this doctor on this date.', 'এই তারিখে এই ডাক্তারের কাছে এই নম্বরে আগেই বুকিং আছে।'],
    e_store: ['Could not save in this browser. Use a smaller photo or allow storage.', 'এই ব্রাউজারে সংরক্ষণ হয়নি। ছোট ছবি দিন বা স্টোরেজ চালু করুন।'],
    recep: ['Reception sheet', 'রিসেপশন সিরিয়াল শিট'],
    admin: ['Admin', 'অ্যাডমিন'],
    age2: ['Age', 'বয়স'],
    booked: ['Booked at', 'বুকিংয়ের সময়'],
    status: ['Status', 'অবস্থা'],
    search: ['Search name, phone or ID', 'নাম, ফোন বা আইডি খুঁজুন'],
    refresh: ['Refresh', 'রিফ্রেশ'],
    csv: ['Download CSV', 'CSV ডাউনলোড'],
    copy: ['Copy CSV', 'CSV কপি করুন'],
    copied: ['Copied', 'কপি হয়েছে'],
    Pending: ['Pending', 'অপেক্ষমাণ'],
    Confirmed: ['Confirmed', 'নিশ্চিত'],
    Completed: ['Completed', 'সম্পন্ন'],
    Cancelled: ['Cancelled', 'বাতিল'],
    cancel: ['Cancel', 'বাতিল করুন'],
    login: ['Admin login', 'অ্যাডমিন লগইন'],
    demoacc: ['Sign in with your Supabase staff account.', 'আপনার Supabase স্টাফ অ্যাকাউন্ট দিয়ে প্রবেশ করুন।'],
    user: ['Username', 'ইউজারনেম'],
    email_lbl: ['Email', 'ইমেইল'],
    pass: ['Password', 'পাসওয়ার্ড'],
    signin: ['Sign in', 'প্রবেশ করুন'],
    auth_signing_in: ['Signing in…', 'প্রবেশ করা হচ্ছে…'],
    auth_err_inactive: ['This account is not an active staff member.', 'এই অ্যাকাউন্টটি সক্রিয় স্টাফ হিসেবে যুক্ত নয়।'],
    auth_err_role: ['Admin access is required for this section.', 'এই অংশের জন্য অ্যাডমিন অনুমতি প্রয়োজন।'],
    auth_not_ready: ['Supabase Auth is not configured.', 'Supabase Auth কনফিগার করা হয়নি।'],
    view_only: ['View-only mode (Reception)', 'শুধু দেখার মোড (রিসেপশন)'],
    bad: ['Wrong email or password.', 'ইমেইল বা পাসওয়ার্ড ভুল।'],
    logout: ['Log out', 'লগ আউট'],
    over: ['Overview', 'সারসংক্ষেপ'],
    mdocs: ['Doctors', 'ডাক্তার'],
    appts: ['Appointments', 'অ্যাপয়েন্টমেন্ট'],
    site: ['Website settings', 'ওয়েবসাইট সেটিংস'],
    tdoc: ['Total doctors', 'মোট ডাক্তার'],
    tday: ["Today's appointments", 'আজকের অ্যাপয়েন্টমেন্ট'],
    tall: ['Total appointments', 'মোট অ্যাপয়েন্টমেন্ট'],
    add: ['Add doctor', 'ডাক্তার যোগ করুন'],
    edit: ['Edit', 'সম্পাদনা'],
    del: ['Delete', 'মুছুন'],
    sure: ['Press again to delete', 'মুছতে আবার চাপুন'],
    on: ['Active', 'সক্রিয়'],
    off: ['Inactive', 'নিষ্ক্রিয়'],
    act: ['Activate', 'সক্রিয় করুন'],
    deact: ['Deactivate', 'নিষ্ক্রিয় করুন'],
    save: ['Save', 'সংরক্ষণ'],
    saved: ['Saved', 'সংরক্ষিত হয়েছে'],
    photo: ['Photograph', 'ছবি'],
    hint: ['Sessions, comma separated: 10:00-13:00, 17:00-20:00', 'সেশন কমা দিয়ে: 10:00-13:00, 17:00-20:00'],
    req: ['Fill every field and pick at least one day, with valid times.', 'সব ঘর পূরণ করুন, অন্তত একটি দিন ও সঠিক সময় দিন।'],
    reset: ['Reset demo data', 'ডেমো ডেটা রিসেট'],
    again: ['Press again to reset', 'রিসেট করতে আবার চাপুন'],
    mine: ['My receipts', 'আমার রসিদ'],
    nomine: ['No bookings were made from this device.', 'এই ডিভাইস থেকে কোনো বুকিং করা হয়নি।'],
    dwarn: ['upcoming bookings for this doctor will stay in the sheet. Please inform those patients.', 'টি আসন্ন বুকিং এই ডাক্তারের আছে। বুকিংগুলো শিটে থাকবে, রোগীদের জানান।'],
    back: ['Go back', 'ফিরে যান'],
    theme: ['Light or dark theme', 'লাইট বা ডার্ক থিম'],
    nob: ['No bookings yet. New appointments will appear here.', 'এখনও কোনো বুকিং নেই। নতুন অ্যাপয়েন্টমেন্ট এখানে দেখা যাবে।'],
    showp: ['Show password', 'পাসওয়ার্ড দেখুন'],
    e_rev: ['Enter your name and review.', 'আপনার নাম ও রিভিউ লিখুন।'],
    cap: ['Max patients per session', 'প্রতি সেশনে সর্বোচ্চ রোগী'],
    left: ['seats left', 'আসন খালি'],
    full: ['Fully booked', 'পূর্ণ'],
    e_full: ['This session is fully booked.', 'এই সেশন পূর্ণ হয়ে গেছে।'],
    eover: ['Sessions must end after they start and must not overlap.', 'সেশনের শেষ সময় শুরুর পরে হতে হবে এবং সেশন একে অন্যের সাথে মিলবে না।'],
    print: ['Print', 'প্রিন্ট'],
    rlogin: ['Reception login', 'রিসেপশন লগইন'],
    racc: ['Sign in with your Supabase staff account.', 'আপনার Supabase স্টাফ অ্যাকাউন্ট দিয়ে প্রবেশ করুন।'],
    ask: ['Are you sure? This changes the booking.', 'আপনি কি নিশ্চিত? বুকিংটি পরিবর্তন হবে।'],
    yes: ['Yes, continue', 'হ্যাঁ, করুন'],
    no: ['Keep booking', 'বুকিং রাখুন'],
    write: ['Write a review', 'রিভিউ লিখুন'],
    rname: ['Your name (fictional)', 'আপনার নাম (কাল্পনিক)'],
    rtext: ['Review', 'রিভিউ'],
    rate: ['Rating', 'রেটিং'],
    send: ['Submit review', 'রিভিউ জমা দিন'],
    sent: ['Sent for admin approval', 'অ্যাডমিনের অনুমোদনের জন্য পাঠানো হয়েছে'],
    revs: ['Reviews', 'রিভিউ'],
    ap: ['Approve', 'অনুমোদন'],
    nrev: ['reviews', 'টি রিভিউ'],
    fict: ['Demo mode: enter fictional details only. Data stays in this browser.', 'ডেমো মোড: শুধু কাল্পনিক তথ্য দিন। ডেটা এই ব্রাউজারেই থাকে।'],
    loading_docs: ['Loading doctors from database…', 'ডেটাবেজ থেকে ডাক্তারদের তথ্য লোড হচ্ছে…'],
    supa_unconfigured: ['Database key not configured yet — showing local demo doctors.', 'ডেটাবেজ কী এখনো বসানো হয়নি — লোকাল ডেমো ডাক্তার দেখানো হচ্ছে।'],
    supa_err: ['Could not load doctors from database — showing local demo doctors.', 'ডেটাবেজ থেকে ডাক্তার লোড করা যায়নি — লোকাল ডেমো ডাক্তার দেখানো হচ্ছে।'],
    loading_slots: ['Checking available seats…', 'খালি আসন যাচাই করা হচ্ছে…'],
    e_leave: ['The doctor is unavailable on this date.', 'এই তারিখে ডাক্তার ছুটিতে আছেন।'],
    e_closed: ['This session is closed.', 'এই সেশনটি বন্ধ আছে।'],
    e_net: ['Could not complete booking. Please try again.', 'বুকিং সম্পন্ন করা যায়নি। আবার চেষ্টা করুন।'],
    slot_closed: ['Closed', 'বন্ধ'],
    e_doc_appts: ['Cannot delete doctor with existing appointments. Deactivate instead.', 'এই ডাক্তারের নামে অ্যাপয়েন্টমেন্ট থাকায় মুছা যাবে না। বরং নিষ্ক্রিয় করুন।'],
    err_save: ['Could not save changes to database.', 'ডেটাবেজে পরিবর্তন সংরক্ষণ করা যায়নি।']
  },

  /* Editable website content field labels */
  F: {
    cname: ['Clinic name', 'ক্লিনিকের নাম'],
    headline: ['Headline', 'শিরোনাম'],
    intro: ['Introduction', 'ভূমিকা'],
    abouttext: ['About text', 'পরিচিতি'],
    services: ['Services (one per line: title | description)', 'সেবা (প্রতি লাইনে: নাম | বিবরণ)'],
    whys: ['Why choose us (title | description)', 'কেন আমরা (শিরোনাম | বিবরণ)'],
    reviews: ['Reviews (name | review)', 'মতামত (নাম | মন্তব্য)'],
    open: ['Opening hours (one per line)', 'খোলার সময় (প্রতি লাইনে)'],
    address: ['Address', 'ঠিকানা']
  },

  /* Default fictional demo clinic content */
  SITE: {
    cname: ['Liza Health Care', 'লিজা হেলথ কেয়ার'],
    headline: ['Trusted Care for You and Your Family.', 'আপনার ও আপনার পরিবারের বিশ্বস্ত স্বাস্থ্যসেবা।'],
    intro: ['Specialist consultation, careful diagnosis and unhurried attention, all under one roof.', 'বিশেষজ্ঞ পরামর্শ, যত্নশীল রোগনির্ণয় ও আন্তরিক মনোযোগ, সবই এক ছাদের নিচে।'],
    abouttext: ['Liza Health Care is a private clinic built around patients and families. Our doctors explain clearly, listen patiently and follow up with care.', 'লিজা হেলথ কেয়ার রোগী ও পরিবারকেন্দ্রিক একটি বেসরকারি ক্লিনিক। আমাদের ডাক্তাররা সহজভাবে বুঝিয়ে বলেন, ধৈর্য ধরে শোনেন ও যত্নের সঙ্গে ফলোআপ করেন।'],
    services: [
      'Specialist consultation | Experienced doctors in eight departments\nDiagnostic tests | Blood tests, ECG and ultrasound\nMother and child care | Pregnancy and child health\nEmergency support | Ambulance coordination',
      'বিশেষজ্ঞ পরামর্শ | আটটি বিভাগে অভিজ্ঞ ডাক্তার\nডায়াগনস্টিক পরীক্ষা | রক্ত পরীক্ষা, ইসিজি ও আল্ট্রাসাউন্ড\nমা ও শিশু সেবা | গর্ভকালীন ও শিশুস্বাস্থ্য\nজরুরি সহায়তা | অ্যাম্বুলেন্স সমন্বয়'
    ],
    whys: [
      'Easy booking | No account needed\nClear fees | Shown before you book\nOrdered serials | Less waiting at reception',
      'সহজ বুকিং | অ্যাকাউন্ট লাগে না\nস্পষ্ট ফি | বুকিংয়ের আগেই দেখা যায়\nক্রমিক সিরিয়াল | রিসেপশনে কম অপেক্ষা'
    ],
    reviews: [
      'Rahima A. | The doctor listened patiently and explained everything.\nKamal H. | Booking was quick and my serial was called on time.\nNusrat J. | Clean clinic and kind staff.',
      'রহিমা আ. | ডাক্তার ধৈর্য ধরে শুনে সব বুঝিয়ে দিয়েছেন।\nকামাল হ. | দ্রুত বুকিং, সময়মতো সিরিয়াল পেয়েছি।\nনুসরাত জ. | পরিচ্ছন্ন ক্লিনিক, আন্তরিক কর্মী।'
    ],
    open: [
      'Saturday to Thursday: 9 AM to 10 PM\nFriday: 4 PM to 9 PM',
      'শনি থেকে বৃহস্পতি: সকাল ৯টা থেকে রাত ১০টা\nশুক্রবার: বিকেল ৪টা থেকে রাত ৯টা'
    ],
    address: ['Demo Road, Narsingdi, Bangladesh', 'ডেমো রোড, নরসিংদী, বাংলাদেশ'],
    phone: '',
    email: 'hello@example.com',
    amb: '',
    num: '',
    logo: '',
    hero: ''
  },

  STAT: ['Pending', 'Confirmed', 'Completed', 'Cancelled']
};

const makeSeedDoctor = (i, en, bn, deg, de, db, fee, days, h) => ({
  id: 'd' + i,
  name: [en, bn],
  deg,
  dept: [de, db],
  fee,
  days,
  hours: h,
  photo: '',
  active: true
});

window.LizaConfig.SEED = [
  makeSeedDoctor(1, 'Dr. Ayesha Rahman', 'ডা. আয়েশা রহমান', 'MBBS, FCPS', 'Gynaecology', 'গাইনি', 900, [6, 1, 3], '16:00-20:00'),
  makeSeedDoctor(2, 'Dr. Tanvir Hasan', 'ডা. তানভীর হাসান', 'MBBS, MD', 'Cardiology', 'হৃদরোগ', 1200, [0, 2, 4], '17:00-21:00'),
  makeSeedDoctor(3, 'Dr. Nabila Karim', 'ডা. নাবিলা করিম', 'MBBS, DCH', 'Paediatrics', 'শিশুরোগ', 800, [6, 0, 2, 4], '10:00-13:00, 17:00-19:00'),
  makeSeedDoctor(4, 'Dr. Farhan Ahmed', 'ডা. ফারহান আহমেদ', 'MBBS, MS', 'Orthopaedics', 'অর্থোপেডিক', 1000, [1, 3, 5], '18:00-21:00'),
  makeSeedDoctor(5, 'Dr. Sadia Islam', 'ডা. সাদিয়া ইসলাম', 'MBBS, DDV', 'Dermatology', 'চর্মরোগ', 700, [0, 1, 4], '15:00-18:00'),
  makeSeedDoctor(6, 'Dr. Mahmud Alam', 'ডা. মাহমুদ আলম', 'MBBS, FCPS', 'Medicine', 'মেডিসিন', 800, [6, 0, 1, 2, 3, 4], '09:00-12:00'),
  makeSeedDoctor(7, 'Dr. Imran Chowdhury', 'ডা. ইমরান চৌধুরী', 'MBBS, MD', 'Neurology', 'নিউরোলজি', 1200, [2, 4, 5], '16:00-19:00'),
  makeSeedDoctor(8, 'Dr. Farzana Haque', 'ডা. ফারজানা হক', 'MBBS, DLO', 'ENT', 'নাক, কান ও গলা', 700, [6, 1, 3], '11:00-14:00')
];

/*
 * Data access layer.
 * In demo mode, reads and writes to localStorage.
 * In the next step, these methods will be swapped to call Supabase tables/RPCs.
 */
window.LizaStore = {
  fresh() {
    return JSON.parse(JSON.stringify({
      site: window.LizaConfig.SITE,
      doctors: window.LizaConfig.SEED,
      bookings: [],
      reviews: [],
      seq: {}
    }));
  },

  load(currentDb) {
    let parsed = null;
    try {
      parsed = JSON.parse(localStorage.getItem(window.LizaConfig.STORAGE_KEY));
    } catch (e) {
      parsed = null;
    }
    const db = parsed || currentDb || this.fresh();
    db.reviews = db.reviews || [];
    db.seq = db.seq || {};
    return db;
  },

  save(db, onError) {
    try {
      localStorage.setItem(window.LizaConfig.STORAGE_KEY, JSON.stringify(db));
      return true;
    } catch (e) {
      if (typeof onError === 'function') onError();
      return false;
    }
  },

  getMyBookingIds() {
    try {
      return JSON.parse(localStorage.getItem(window.LizaConfig.MY_BOOKINGS_KEY)) || [];
    } catch (e) {
      return [];
    }
  },

  addMyBookingId(id) {
    try {
      const list = this.getMyBookingIds();
      list.push(id);
      localStorage.setItem(window.LizaConfig.MY_BOOKINGS_KEY, JSON.stringify(list));
    } catch (e) {}
  },

  getMyReceipts() {
    try {
      const arr = JSON.parse(localStorage.getItem(window.LizaConfig.MY_RECEIPTS_KEY));
      return Array.isArray(arr) ? arr : [];
    } catch (e) {
      return [];
    }
  },

  addMyReceipt(receipt) {
    if (!receipt || !receipt.id) return;
    try {
      const list = this.getMyReceipts().filter(r => r.id !== receipt.id);
      list.push(receipt);
      localStorage.setItem(window.LizaConfig.MY_RECEIPTS_KEY, JSON.stringify(list));
    } catch (e) {}
  }
};

/*
 * Read-only Supabase client helper for Step 03 integration (departments & doctors only).
 * Falls back safely to local demo data when the publishable key is not yet configured.
 */
window.LizaSupabase = (() => {
  let client = null;

  function isConfigured() {
    const cfg = window.LizaConfig?.SUPABASE;
    return Boolean(
      cfg &&
      cfg.enabled &&
      cfg.url &&
      cfg.anonKey &&
      cfg.anonKey !== 'YOUR_SUPABASE_PUBLISHABLE_KEY' &&
      window.supabase?.createClient
    );
  }

  function getClient() {
    if (!isConfigured()) return null;
    if (!client) {
      const { url, anonKey } = window.LizaConfig.SUPABASE;
      client = window.supabase.createClient(url, anonKey);
    }
    return client;
  }

  function formatHours(schedules) {
    const active = (schedules || []).filter(s => s.is_active !== false);
    const seen = new Set();
    const slots = [];
    for (const s of active) {
      const st = String(s.start_time || '').slice(0, 5);
      const et = String(s.end_time || '').slice(0, 5);
      if (!st || !et) continue;
      const slot = `${st}-${et}`;
      if (!seen.has(slot)) {
        seen.add(slot);
        slots.push(slot);
      }
    }
    return slots.sort().join(', ') || '16:00-20:00';
  }

  async function fetchDoctorsAndDepartments(includeInactive = false) {
    const sb = getClient();
    if (!sb) {
      throw new Error('SUPABASE_NOT_CONFIGURED');
    }

    let deptQuery = sb
      .from('departments')
      .select('id, slug, name_en, name_bn, sort_order, is_active')
      .order('sort_order', { ascending: true });
    if (!includeInactive) deptQuery = deptQuery.eq('is_active', true);

    let docQuery = sb
      .from('doctors')
      .select(
        'id, legacy_code, department_id, name_en, name_bn, degree, visiting_fee, default_capacity, photo_url, is_active, departments(id, slug, name_en, name_bn), doctor_schedules(day_of_week, start_time, end_time, max_capacity, is_active)'
      )
      .order('name_en', { ascending: true });
    if (!includeInactive) docQuery = docQuery.eq('is_active', true);

    const [deptRes, docRes] = await Promise.all([deptQuery, docQuery]);

    if (deptRes.error) throw deptRes.error;
    if (docRes.error) throw docRes.error;

    const deptMap = new Map((deptRes.data || []).map(d => [d.id, d]));

    const doctors = (docRes.data || []).map(row => {
      const dept = row.departments || deptMap.get(row.department_id) || {
        name_en: 'General',
        name_bn: 'সাধারণ'
      };
      const activeSchedules = (row.doctor_schedules || []).filter(s => s.is_active !== false);
      const days = [...new Set(activeSchedules.map(s => Number(s.day_of_week)))];
      return {
        id: row.legacy_code || row.id,
        dbId: row.id,
        departmentId: row.department_id,
        name: [row.name_en, row.name_bn],
        deg: row.degree,
        dept: [dept.name_en, dept.name_bn],
        fee: row.visiting_fee,
        cap: row.default_capacity || 20,
        days,
        hours: formatHours(activeSchedules),
        photo: row.photo_url || '',
        active: row.is_active
      };
    });

    return {
      departments: deptRes.data || [],
      doctors
    };
  }

  async function fetchClinicSettings() {
    const sb = getClient();
    if (!sb) throw new Error('SUPABASE_NOT_CONFIGURED');
    const { data, error } = await sb
      .from('clinic_settings')
      .select('*')
      .eq('setting_key', 'default')
      .maybeSingle();
    if (error) throw error;
    if (!data) return null;
    return {
      cname: [data.clinic_name_en, data.clinic_name_bn],
      headline: [data.headline_en, data.headline_bn],
      intro: [data.intro_en, data.intro_bn],
      abouttext: [data.about_en, data.about_bn],
      services: [data.services_en, data.services_bn],
      whys: [data.whys_en, data.whys_bn],
      reviews: [data.sample_reviews_en || '', data.sample_reviews_bn || ''],
      open: [data.opening_hours_en, data.opening_hours_bn],
      address: [data.address_en, data.address_bn],
      phone: data.phone || '',
      email: data.email || '',
      amb: data.ambulance_phone || '',
      num: data.emergency_phone || '',
      logo: data.logo_url || '',
      hero: data.hero_url || ''
    };
  }

  async function saveClinicSettings(site) {
    const sb = getClient();
    if (!sb) throw new Error('SUPABASE_NOT_CONFIGURED');
    const payload = {
      clinic_name_en: site.cname[0],
      clinic_name_bn: site.cname[1],
      headline_en: site.headline[0],
      headline_bn: site.headline[1],
      intro_en: site.intro[0],
      intro_bn: site.intro[1],
      about_en: site.abouttext[0],
      about_bn: site.abouttext[1],
      services_en: site.services[0],
      services_bn: site.services[1],
      whys_en: site.whys[0],
      whys_bn: site.whys[1],
      sample_reviews_en: site.reviews[0],
      sample_reviews_bn: site.reviews[1],
      opening_hours_en: site.open[0],
      opening_hours_bn: site.open[1],
      address_en: site.address[0],
      address_bn: site.address[1],
      phone: site.phone || '',
      email: site.email || '',
      ambulance_phone: site.amb || '',
      emergency_phone: site.num || '',
      logo_url: site.l
