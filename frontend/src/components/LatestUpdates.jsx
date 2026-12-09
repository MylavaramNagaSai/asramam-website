import React, { useState, useEffect, useCallback } from 'react';
import { createPortal } from 'react-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Bell,
  X,
  Calendar,
  MapPin,
  Train,
  IndianRupee,
  Phone,
  MessageCircle,
  Clock,
  Sparkles,
  BookOpen,
  FileDown,
  Eye,
  AlertCircle,
} from 'lucide-react';

// Auto-opens once on fresh website load/refresh without re-opening on internal route switches
let hasAutoOpenedBhagavatam = false;

export default function LatestUpdates() {
  const [currentTime, setCurrentTime] = useState(new Date());
  const [isBhagavatamOpen, setIsBhagavatamOpen] = useState(false);

  // Program start date in IST: February 17, 2027 (Wednesday)
  // Popup auto-shows and Flash News stays active until this timestamp
  const programStartDate = new Date('2027-02-17T00:00:00+05:30');
  const isBeforeProgramStart = currentTime < programStartDate;

  // Update clock every 30 seconds for accurate countdown & automatic cutoff on Feb 17, 2027
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date());
    }, 30000);
    return () => clearInterval(timer);
  }, []);

  // Auto-open ONLY the Bhagavatam 2027 popup on site load until Feb 17, 2027
  useEffect(() => {
    if (hasAutoOpenedBhagavatam) return;
    if (new Date() < new Date('2027-02-17T00:00:00+05:30')) {
      setIsBhagavatamOpen(true);
      hasAutoOpenedBhagavatam = true;
    }
  }, []);

  const closeModal = useCallback(() => {
    setIsBhagavatamOpen(false);
  }, []);

  // Lock page scroll & allow Escape key to close popup
  useEffect(() => {
    if (!isBhagavatamOpen) return;
    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') closeModal();
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = originalOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isBhagavatamOpen, closeModal]);

  // Days remaining until Feb 17, 2027
  const daysUntilStart = Math.max(
    0,
    Math.ceil((programStartDate - currentTime) / (1000 * 60 * 60 * 24))
  );

  // Pre-filled WhatsApp enquiry message
  const whatsappMessage = encodeURIComponent(
    'నమస్కారం! 17-2-2027 నుండి 25-2-2027 వరకు కాశీలో జరిగే శ్రీభాగవత సప్తాహము మరియు 9 రాత్రులు కాశీవాసము కార్యక్రమం గురించి వివరాలు తెలుసుకోవాలనుకుంటున్నాను.'
  );

  // Corrected contacts from Bhagavatam 2027 (1).pdf
  const contacts = [
    {
      name: 'శ్రీరామకృష్ణ పరమహంస',
      place: 'హైదరాబాద్',
      phone: '9441400994',
    },
    {
      name: 'శ్రీపరమేశ్వరి మాతాజీ',
      place: '',
      phone: '9492933430',
    },
    {
      name: 'శ్రీగుఱ్ఱం విశ్వనాథం',
      place: 'ముంబయి',
      phone: '9820287896',
    },
    {
      name: 'శ్రీచిలుక జ్ఞానేశ్వర్',
      place: '',
      phone: '9346906086',
    },
    {
      name: 'పోలిశెట్టి నాగేశ్వరరావు',
      place: 'కార్యదర్శి (Secretary)',
      phone: '9866905041',
      isSecretary: true,
    },
  ];

  // Flash News Ticker (active until Feb 17, 2027; switches automatically after start date)
  const flashNews = isBeforeProgramStart
    ? [
        'శ్రీభాగవత సప్తాహము మరియు 9 రాత్రులు కాశీ పుణ్యక్షేత్రములో నివాసము — 17-2-2027 బుధవారము నుండి 25-2-2027 వరకు (కాశీ; గౌడీయమఠము, సోనాపూర్, వారణాసి). పూర్తి వివరాలకు ఇక్కడ క్లిక్ చేయండి!',
        'ముఖ్య గమనిక (రైలు రిజర్వేషన్): 15-2-2027 గంగాకావేరి ప్రయాణానికి 17-12-2026న, తిరుగు ప్రయాణం (రైలు నం. 06054) కు 26-12-2026న 60 రోజుల ముందు టికెట్లు రిజర్వ్ చేసుకొనవలెను.',
        'Sri Bhagavata Saptaham & 9 Nights Kashi Vasam (Feb 17–25, 2027) at Gaudiya Matham, Sonapur, Varanasi. Contribution: ₹8,000/- per person (9 days stay & food). Click for full details.',
      ]
    : [
        'Stay tuned for upcoming news.',
        'Stay tuned for upcoming news.',
        'Stay tuned for upcoming news.',
      ];

  const tickerText = flashNews.join(' ❖ ');

  // Past news cards (static informational cards — no popups)
  const pastUpdates = [
    {
      id: 4,
      image: '/karthika-somavaram.jpeg',
      date: 'December 7, 2026',
      title: 'కార్తీక చివరి సోమవారం - ప్రత్యేక పూజలు',
      excerpt:
        'కార్తీక చివరి సోమవారం సందర్భంగా శ్రీ సత్యానంద ఆశ్రమంలో శ్రీ జగదంబా తారకేశ్వర మహాదేవులకు రుద్రాభిషేకము, అర్చన, సేవా, ఆరతి మరియు భక్తులకు అన్న మహాప్రసాదం నిర్వహించబడినది.',
    },
    {
      id: 1,
      image: '/satsang-500.jpg',
      date: 'June 5–7, 2026',
      title: '500th Sanchara Satsang Mahotsavam',
      excerpt:
        'Historic 500th Sanchara Satsang Mahotsavam held on June 5, 6 & 7, 2026, at Kaveri Gardens, Korutla with devotees participating in this divine milestone.',
    },
    {
      id: 2,
      image:
        'https://images.unsplash.com/photo-1541963463532-d68292c34b19?q=80&w=400&auto=format&fit=crop',
      date: 'May 30, 2026',
      title: 'Historic Digitization of Asramam Books',
      excerpt:
        'Over 600 editions of the Sri Viswa Mimamsa Monthly magazine, dating back to 1947, are now beautifully archived and available online.',
    },
    {
      id: 3,
      image: '/portal.png',
      date: 'April 28, 2026',
      title: 'New Digital Platform Launched',
      excerpt:
        'Sri Satyanandasramam proudly launched its official digital portal, connecting devotees worldwide with sevas, donations, and spiritual literature online.',
    },
  ];

  // Single Dedicated Popup Modal (Sri Bhagavata Saptaham 2027)
  const modalContent = (
    <AnimatePresence>
      {isBhagavatamOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          onClick={closeModal}
          className="fixed inset-0 z-[9999] bg-black/75 backdrop-blur-sm flex items-center justify-center p-2.5 sm:p-5"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.94, y: 16 }}
            transition={{ duration: 0.25 }}
            onClick={(e) => e.stopPropagation()}
            className="relative bg-white rounded-2xl shadow-2xl border-2 border-orange-300 max-w-3xl w-full max-h-[92vh] flex flex-col overflow-hidden"
          >
            {/* TOP DEVOTIONAL HEADER */}
            <div className="bg-gradient-to-r from-orange-700 via-orange-600 to-amber-500 text-white px-4 sm:px-6 py-4 flex items-start justify-between gap-3 flex-shrink-0">
              <div className="space-y-1.5">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="inline-flex items-center gap-1.5 bg-white text-orange-800 text-[11px] font-extrabold uppercase tracking-wider px-3 py-0.5 rounded-full shadow-sm">
                    <Sparkles size={12} />
                    {isBeforeProgramStart ? 'Upcoming Special Program' : 'Program Notice'}
                  </span>
                  {isBeforeProgramStart && (
                    <span className="inline-flex items-center gap-1 bg-orange-950/35 border border-white/25 text-orange-50 text-[11px] font-bold px-2.5 py-0.5 rounded-full">
                      <Clock size={12} />
                      {daysUntilStart} {daysUntilStart === 1 ? 'Day' : 'Days'} Left
                    </span>
                  )}
                </div>

                <h2 className="text-lg sm:text-2xl font-extrabold leading-snug drop-shadow-sm">
                  ॐ శ్రీభాగవత సప్తాహము మరియు 9 రాత్రులు కాశీ పుణ్యక్షేత్రములో నివాసము ॐ
                </h2>
                <p className="text-xs sm:text-sm text-orange-100 font-medium">
                  Sri Bhagavata Saptaham &amp; 9 Nights Stay at Kashi Punyakshetram
                </p>
              </div>

              <button
                type="button"
                onClick={closeModal}
                aria-label="Close popup"
                className="p-2 rounded-full bg-white/20 hover:bg-white hover:text-orange-700 text-white transition-colors flex-shrink-0 cursor-pointer"
              >
                <X size={20} />
              </button>
            </div>

            {/* SCROLLABLE FULL DETAILS BODY */}
            <div className="overflow-y-auto p-4 sm:p-6 space-y-5 bg-gradient-to-b from-orange-50/40 via-white to-orange-50/30">
              {/* KEY DATE & VENUE BAR */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="bg-orange-50 border border-orange-200 rounded-xl p-3.5 flex items-start gap-3">
                  <div className="p-2 rounded-lg bg-orange-600 text-white flex-shrink-0">
                    <Calendar size={18} />
                  </div>
                  <div>
                    <p className="text-[11px] font-extrabold uppercase tracking-wider text-orange-600">
                      తేదీలు (Program Dates)
                    </p>
                    <p className="text-sm sm:text-base font-bold text-orange-950 mt-0.5">
                      17-2-2027 బుధవారము నుండి 25-2-2027 వరకు
                    </p>
                    <p className="text-xs text-orange-800/80 mt-0.5">
                      9 రాత్రులు కాశీవాసము • 25వ తేదీతో భాగవత సప్తాహము పూర్తి
                    </p>
                  </div>
                </div>

                <div className="bg-amber-50 border border-amber-200 rounded-xl p-3.5 flex items-start gap-3">
                  <div className="p-2 rounded-lg bg-amber-600 text-white flex-shrink-0">
                    <MapPin size={18} />
                  </div>
                  <div>
                    <p className="text-[11px] font-extrabold uppercase tracking-wider text-amber-700">
                      స్థలము (Venue)
                    </p>
                    <p className="text-sm sm:text-base font-bold text-orange-950 mt-0.5">
                      కాశీ; గౌడీయమఠము, సోనాపూర్, వారణాసి
                    </p>
                    <p className="text-xs text-orange-800/80 mt-0.5">
                      Gaudiya Matham, Sonapur, Varanasi (Kashi)
                    </p>
                  </div>
                </div>
              </div>

              {/* SPIRITUAL SIGNIFICANCE & SCHEDULE (EXACT TELUGU TEXT) */}
              <div className="bg-white border border-orange-200/80 rounded-xl p-4 sm:p-5 shadow-sm space-y-3">
                <div className="flex items-center gap-2 text-orange-700 font-extrabold text-sm">
                  <BookOpen size={17} />
                  <span>భక్తులారా! — కార్యక్రమ వివరములు</span>
                </div>

                <p className="text-gray-800 text-sm sm:text-[15px] leading-relaxed">
                  పుణ్యప్రదక్షేత్రమైన కాశీవాసము అందరికి దొరకడం దుర్లభము. గర్భవాసము తొమ్మిది నెలలు.
                  తొమ్మిది నెలలు కాశీవాసము చేసినయెడల మరల తల్లిగర్భవాసము చేయవలసిన అవసరము లేదని మనకు
                  శాస్త్రములు, పెద్దలు చెప్పుచున్నారు. అయితే సాధు మహాత్ములు కనీసము 9 రాత్రులు కాశీవాసము
                  చేసినను మరల గర్భనరకము అనుభవింపవలసిన అవసరము రాదని నుడివియున్నారు. అందువలన 9 రోజులు
                  కాశీవాసముతో పాటు భాగవతసప్తాహము కూడ ఏర్పాటు గావింపబడుచున్నది. ఈ సదవకాశమును అందరూ
                  వినియోగించుకొనవలసినదిగా కోరడమైనది.
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 pt-1">
                  <div className="bg-orange-50/80 border border-orange-100 rounded-lg p-3">
                    <p className="text-xs font-extrabold text-orange-700">17, 18 ఫిబ్రవరి 2027</p>
                    <p className="text-xs text-gray-700 mt-1">
                      రెండు దినములు చుట్టు ప్రక్కల వున్న పుణ్యస్థలములను దర్శింపవచ్చును.
                    </p>
                  </div>
                  <div className="bg-orange-50/80 border border-orange-100 rounded-lg p-3">
                    <p className="text-xs font-extrabold text-orange-700">17 నుండి 25 రాత్రి వరకు</p>
                    <p className="text-xs text-gray-700 mt-1">
                      17వ తేది మొదలుకొని 25వ తేది రాత్రితో తొమ్మిది రాత్రులు అగును.
                    </p>
                  </div>
                  <div className="bg-orange-50/80 border border-orange-100 rounded-lg p-3">
                    <p className="text-xs font-extrabold text-orange-700">25 ఫిబ్రవరి 2027</p>
                    <p className="text-xs text-gray-700 mt-1">
                      25వ తేదీతో భాగవతసప్తాహము పూర్తియగును.
                    </p>
                  </div>
                </div>
              </div>

              {/* URGENT TRAIN RESERVATION SCHEDULE */}
              <div className="bg-red-50/80 border-2 border-red-200 rounded-xl p-4 sm:p-5 space-y-3">
                <div className="flex items-center gap-2 text-red-800 font-extrabold text-sm sm:text-base">
                  <Train size={18} className="text-red-600 flex-shrink-0" />
                  <span>ముఖ్యమైన రైలు రిజర్వేషన్ తేదీలు (“60 రోజుల ముందు”)</span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div className="bg-white border border-red-200 rounded-lg p-3.5 shadow-sm">
                    <span className="inline-block text-[10px] font-extrabold uppercase tracking-wider bg-red-100 text-red-700 px-2.5 py-0.5 rounded-full mb-1.5">
                      వెళ్ళు ప్రయాణము (Onward)
                    </span>
                    <p className="text-sm font-extrabold text-red-900">
                      రిజర్వేషన్ తేదీ: 17 డిశంబరు 2026
                    </p>
                    <p className="text-xs sm:text-sm text-gray-700 mt-1 leading-relaxed">
                      <strong>15-2-2027 సాయంకాలము</strong> చెన్నై లేదా గూడూరు నుండి{' '}
                      <strong>గంగాకావేరిలో</strong> బయలుదేరుటకు 60 రోజుల ముందు రిజర్వేషను
                      చేసికొనవలసి యుండును.
                    </p>
                  </div>

                  <div className="bg-white border border-red-200 rounded-lg p-3.5 shadow-sm">
                    <span className="inline-block text-[10px] font-extrabold uppercase tracking-wider bg-red-100 text-red-700 px-2.5 py-0.5 rounded-full mb-1.5">
                      తిరుగు ప్రయాణము (Return)
                    </span>
                    <p className="text-sm font-extrabold text-red-900">
                      రిజర్వేషన్ తేదీ: 26-12-2026
                    </p>
                    <p className="text-xs sm:text-sm text-gray-700 mt-1 leading-relaxed">
                      తిరుగు ప్రయాణమునకు <strong>25-2-27</strong> కాశీనుండి బయలుదేరుటకు{' '}
                      <strong>రైలు నం. 06054</strong> నకు రిజర్వేషను చేయించుకొనవలెను.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-2 text-xs sm:text-sm text-red-950 bg-white/80 rounded-lg p-3 border border-red-100">
                  <AlertCircle size={16} className="text-red-600 flex-shrink-0 mt-0.5" />
                  <p className="leading-relaxed">
                    వేరు వేరు ప్రాంతములనుండి వచ్చువారు మీ మీ అనుకూలమును బట్టి 60 రోజుల ముందు టికట్స్
                    తీసుకొనగలరు. కాశీ వెళ్ళుటకు తిరిగి వచ్చుటకు{' '}
                    <strong>
                      రైలు టికెట్టు గాని, విమాన టికెట్టు గాని రిజర్వేషను ఎవరికివారే చేయించుకొని
                      తెలియజేయగలరు.
                    </strong>
                  </p>
                </div>
              </div>

              {/* CONTRIBUTION & ARRANGEMENTS */}
              <div className="bg-emerald-50/70 border border-emerald-200 rounded-xl p-4 sm:p-5">
                <div className="flex flex-wrap items-center justify-between gap-2 mb-2.5">
                  <div className="flex items-center gap-2 text-emerald-900 font-extrabold text-sm sm:text-base">
                    <IndianRupee size={18} className="text-emerald-700" />
                    <span>వసతి &amp; భోజన ఏర్పాట్లు (Contribution)</span>
                  </div>
                  <span className="bg-emerald-700 text-white font-black text-sm sm:text-base px-3.5 py-1 rounded-full shadow-sm">
                    ₹8,000/- ప్రతి ఒక్కరు
                  </span>
                </div>
                <p className="text-xs sm:text-sm text-gray-800 leading-relaxed">
                  భక్తులకు వసతి, భోజనము, భాగవత ప్రవచనముకొఱకు హాలు, వంటశాల, వంటవారు, పాత్రలు మరియు
                  గదులు శుభ్రము చేయుటకు మొదలగు ఏర్పాట్లకుగాను ప్రతి ఒక్కరు{' '}
                  <strong>8000/- (ఎనిమిదివేల రూపాయలు)</strong> చెల్లించవలసియుండును.{' '}
                  <strong>9 రోజులు వసతి, భోజనము</strong> ఏర్పాటు చేయబడును.
                </p>
              </div>

              {/* CONTACTS DIRECTORY WITH CALL NOW & CONTACT ON WHATSAPP BUTTONS */}
              <div className="bg-white border border-orange-200 rounded-xl p-4 sm:p-5 shadow-sm">
                <div className="flex items-center gap-2 text-orange-900 font-extrabold text-sm sm:text-base mb-3.5">
                  <Phone size={17} className="text-orange-600" />
                  <span>సంప్రదించవలసిన వివరాలు (For Registration &amp; Enquiries)</span>
                </div>

                <div className="space-y-2.5">
                  {contacts.map((person, idx) => (
                    <div
                      key={idx}
                      className={`flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 p-3.5 rounded-xl border transition-all ${
                        person.isSecretary
                          ? 'bg-orange-50 border-orange-300 shadow-xs'
                          : 'bg-orange-50/40 border-orange-100 hover:border-orange-200'
                      }`}
                    >
                      {/* Name, Place/Role & Phone Number */}
                      <div>
                        <div className="flex flex-wrap items-center gap-2">
                          <p className="text-sm sm:text-[15px] font-extrabold text-orange-950">
                            {person.name}
                          </p>
                          {person.place && (
                            <span className="text-[11px] font-bold text-orange-800 bg-orange-100/90 border border-orange-200 px-2 py-0.5 rounded-full">
                              {person.place}
                            </span>
                          )}
                        </div>
                        <p className="font-mono text-sm font-bold text-orange-700 mt-1">
                          +91 {person.phone}
                        </p>
                      </div>

                      {/* Action Buttons: Call Now + Contact on WhatsApp */}
                      <div className="flex flex-wrap items-center gap-2 flex-shrink-0">
                        <a
                          href={`tel:+91${person.phone}`}
                          className="flex-1 sm:flex-none inline-flex items-center justify-center gap-1.5 px-3.5 py-2 rounded-lg bg-orange-600 hover:bg-orange-700 text-white font-bold text-xs sm:text-sm shadow-sm transition-colors"
                        >
                          <Phone size={14} />
                          <span>Call Now</span>
                        </a>

                        <a
                          href={`https://wa.me/91${person.phone}?text=${whatsappMessage}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex-1 sm:flex-none inline-flex items-center justify-center gap-1.5 px-3.5 py-2 rounded-lg bg-green-600 hover:bg-green-700 text-white font-bold text-xs sm:text-sm shadow-sm transition-colors"
                        >
                          <MessageCircle size={15} />
                          <span>Contact on WhatsApp</span>
                        </a>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* FOOTER BAR */}
            <div className="flex flex-wrap items-center justify-between gap-2 px-4 sm:px-6 py-3 bg-orange-50 border-t border-orange-200 flex-shrink-0">
              <span className="text-xs font-semibold text-orange-800">
                మూలం: జనవరి 2027 శ్రీవిశ్వమీమాంస (పేజీ 24)
              </span>

              <div className="flex items-center gap-2 ml-auto">
                <a
                  href="/bhagavatam-2027.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-white border border-orange-300 text-orange-800 hover:bg-orange-100 font-bold text-xs sm:text-sm transition-colors shadow-sm"
                >
                  <FileDown size={15} />
                  <span>PDF Notice</span>
                </a>
                <button
                  type="button"
                  onClick={closeModal}
                  className="px-5 py-2 rounded-xl bg-orange-600 hover:bg-orange-700 text-white font-bold text-xs sm:text-sm transition-colors shadow-sm cursor-pointer"
                >
                  Close
                </button>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );

  return (
    <div className="max-w-7xl mx-auto px-4 py-8 mb-12">
      {/* SECTION 1: Scrolling Flash News Ticker */}
      <div
        onClick={() => {
          if (isBeforeProgramStart) setIsBhagavatamOpen(true);
        }}
        className={`flex items-center h-10 md:h-12 bg-white border border-orange-200 rounded-lg shadow-sm overflow-hidden mb-8 md:mb-10 ${
          isBeforeProgramStart
            ? 'cursor-pointer hover:border-orange-400 transition-colors'
            : ''
        }`}
        title={
          isBeforeProgramStart
            ? 'Click to view Sri Bhagavata Saptaham 2027 details'
            : undefined
        }
      >
        <div className="bg-orange-600 text-white px-3 md:px-4 h-full flex items-center justify-center gap-1.5 md:gap-2 font-bold z-10 shadow-md whitespace-nowrap relative text-xs md:text-base">
          <Bell size={16} className="animate-pulse md:w-5 md:h-5" />
          <span>Flash News</span>
        </div>
        <div className="flex-grow overflow-hidden relative flex items-center bg-orange-50 h-full">
          <motion.div
            key={isBeforeProgramStart ? 'bhagavatam-2027' : 'stay-tuned'}
            className="flex w-max whitespace-nowrap text-orange-900 font-medium text-xs md:text-base"
            animate={{ x: ['0%', '-50%'] }}
            transition={{
              ease: 'linear',
              duration: isBeforeProgramStart ? 50 : 25,
              repeat: Infinity,
            }}
          >
            <span className="px-4">{tickerText} ✦</span>
            <span className="px-4">{tickerText} ✦</span>
          </motion.div>
        </div>
      </div>

      {/* SECTION TITLE */}
      <div className="text-center mb-8">
        <h2 className="text-3xl font-bold text-orange-950 flex items-center justify-center gap-3">
          <span className="text-orange-400">❖</span> Latest Updates &amp; Announcements{' '}
          <span className="text-orange-400">❖</span>
        </h2>
        <div className="w-24 h-1 bg-orange-500 mx-auto mt-4 rounded-full"></div>
      </div>

      {/* FEATURED UPCOMING PROGRAM CARD (CLICKABLE — OPENS THE SINGLE POPUP) */}
      <div
        onClick={() => setIsBhagavatamOpen(true)}
        role="button"
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            setIsBhagavatamOpen(true);
          }
        }}
        className="mb-8 bg-white rounded-2xl shadow-lg border-2 border-orange-300 overflow-hidden hover:shadow-xl hover:border-orange-500 transition-all duration-300 group cursor-pointer"
      >
        <div className="grid grid-cols-1 lg:grid-cols-3">
          {/* Left Devotional Highlight Panel */}
          <div className="bg-gradient-to-br from-orange-700 via-orange-600 to-amber-500 text-white p-6 flex flex-col justify-between relative overflow-hidden">
            <div>
              <div className="flex flex-wrap items-center gap-2 mb-3">
                <span className="inline-flex items-center gap-1 bg-white text-orange-700 text-[11px] font-extrabold uppercase tracking-wider px-3 py-1 rounded-full shadow-sm">
                  <Sparkles size={12} />
                  {isBeforeProgramStart ? 'Upcoming Program' : 'Special Program'}
                </span>
                {isBeforeProgramStart && (
                  <span className="text-xs font-bold bg-orange-950/35 px-2.5 py-1 rounded-full border border-white/25">
                    {daysUntilStart} Days Left
                  </span>
                )}
              </div>

              <h3 className="text-xl sm:text-2xl font-extrabold leading-snug mb-2">
                శ్రీభాగవత సప్తాహము &amp; 9 రాత్రులు కాశీవాసము
              </h3>
              <p className="text-xs sm:text-sm text-orange-100 font-medium">
                17-2-2027 బుధవారము నుండి 25-2-2027 వరకు
              </p>
            </div>

            <div className="mt-5 pt-4 border-t border-white/25 space-y-1.5 text-xs sm:text-sm text-orange-50">
              <p className="flex items-center gap-2 font-semibold">
                <MapPin size={15} className="flex-shrink-0" />
                కాశీ; గౌడీయమఠము, సోనాపూర్, వారణాసి
              </p>
              <p className="flex items-center gap-2 font-semibold">
                <IndianRupee size={15} className="flex-shrink-0" />
                8000/- (9 రోజులు వసతి &amp; భోజనము)
              </p>
            </div>
          </div>

          {/* Right Summary & CTA */}
          <div className="lg:col-span-2 p-6 flex flex-col justify-between bg-gradient-to-r from-orange-50/40 to-white">
            <div>
              <p className="text-gray-700 text-sm sm:text-[15px] leading-relaxed mb-4">
                9 రోజులు కాశీవాసముతో పాటు భాగవతసప్తాహము కూడ ఏర్పాటు గావింపబడుచున్నది. 17, 18
                తేదీలలో రెండు దినములు చుట్టు ప్రక్కల వున్న పుణ్యస్థలములను దర్శింపవచ్చును. 25వ
                తేదీతో భాగవతసప్తాహము పూర్తియగును.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-4">
                <div className="bg-red-50 border border-red-200 rounded-xl px-3.5 py-2.5 text-xs sm:text-sm text-red-950">
                  <span className="font-extrabold text-red-700 block">
                    వెళ్ళు రైలు రిజర్వేషన్: 17-12-2026
                  </span>
                  15-2-2027 గంగాకావేరి (చెన్నై / గూడూరు నుండి)
                </div>
                <div className="bg-red-50 border border-red-200 rounded-xl px-3.5 py-2.5 text-xs sm:text-sm text-red-950">
                  <span className="font-extrabold text-red-700 block">
                    తిరుగు రైలు రిజర్వేషన్: 26-12-2026
                  </span>
                  25-2-27 కాశీ నుండి (రైలు నం. 06054)
                </div>
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-orange-100">
              <span className="text-xs font-semibold text-orange-800">
                కార్యదర్శి, పోలిశెట్టి నాగేశ్వరరావు — 9866905041
              </span>
              <span className="inline-flex items-center gap-1.5 bg-orange-600 group-hover:bg-orange-700 text-white font-bold text-xs sm:text-sm px-4 py-2 rounded-xl shadow-sm transition-colors">
                <Eye size={15} />
                పూర్తి వివరాలు చూడండి (View Full Details)
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* SECTION 2: Past News Cards Grid (Static — No Popups) */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {pastUpdates.map((update) => (
          <div
            key={update.id}
            className="bg-white rounded-xl shadow-md overflow-hidden border border-orange-100 hover:shadow-lg transition-shadow duration-300 flex flex-col"
          >
            {/* Card Image */}
            <div className="h-48 overflow-hidden relative bg-orange-50">
              <img
                src={update.image}
                alt={update.title}
                className="w-full h-full object-cover object-center"
              />
              <div className="absolute top-3 left-3 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-md text-xs font-bold text-orange-800 shadow-sm border border-orange-200">
                {update.date}
              </div>
            </div>

            {/* Card Content */}
            <div className="p-5 flex flex-col flex-grow">
              <h3 className="text-lg font-bold text-orange-950 mb-2">
                {update.title}
              </h3>
              <p className="text-gray-600 text-sm leading-relaxed flex-grow">
                {update.excerpt}
              </p>
            </div>
          </div>
        ))}
      </div>

      {/* SINGLE DEDICATED POPUP PORTAL */}
      {typeof document !== 'undefined' && createPortal(modalContent, document.body)}
    </div>
  );
}