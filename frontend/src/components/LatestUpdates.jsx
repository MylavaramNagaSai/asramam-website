import React, { useState, useEffect, useCallback, useMemo } from 'react';
import { createPortal } from 'react-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Bell,
  X,
  ChevronLeft,
  ChevronRight,
  Calendar,
  MapPin,
  Sparkles,
  Eye,
} from 'lucide-react';

// Opens automatically on fresh site load/refresh without re-opening on route switches
let hasAutoOpenedUpcoming = false;

export default function LatestUpdates() {
  const [currentTime, setCurrentTime] = useState(new Date());
  const [activeIndex, setActiveIndex] = useState(null);

  // Re-check every 30 seconds so flash news & event status update automatically at midnight
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date());
    }, 30000);
    return () => clearInterval(timer);
  }, []);

  // Karthika Chivari Somavaram schedule (IST)
  const eventDayStart = new Date('2026-12-07T00:00:00+05:30');
  const eventEndMidnight = new Date('2026-12-08T00:00:00+05:30');

  const isEventOver = currentTime >= eventEndMidnight;
  const isEventToday = currentTime >= eventDayStart && !isEventOver;
  const dayPrefix = isEventToday ? 'ఈరోజు' : 'రేపు';

  const karthikaTeluguText = `${dayPrefix} కార్తీక చివరి సోమవారం. శ్రీ సత్యానంద ఆశ్రమంలో శ్రీ జగదంబా తారకేశ్వర మహాదేవులకు రుద్రాభిషేకము అర్చన సేవా ఆరతి మొదలగునవి జరుగును. భక్తులకు అన్న మహాప్రసాదం నిర్వహింపబడును అందరూ విచ్చేయవలసిందిగా కోరడమైనది`;

  const flashNews = isEventOver
    ? [
        'Stay tuned for upcoming news.',
        'Stay tuned for upcoming news.',
        'Stay tuned for upcoming news.',
      ]
    : [
        karthikaTeluguText,
        'Karthika Chivari Somavaram (Dec 7, 2026): Rudrabhishekam, Archana, Seva, Aarati & Anna Mahaprasadam at Sri Satyanandasramam. All devotees are cordially invited!',
      ];

  const tickerText = flashNews.join(' ❖ ');

  // All events & updates (newest / upcoming first)
  const updates = useMemo(
    () => [
      {
        id: 4,
        image: '/karthika-somavaram.jpeg',
        date: 'December 7, 2026',
        endDate: '2026-12-08T00:00:00+05:30',
        location: 'Sri Satyanandasramam',
        title: 'కార్తీక చివరి సోమవారం - ప్రత్యేక పూజలు',
        subtitle: 'Karthika Chivari Somavaram — Special Poojas & Anna Mahaprasadam',
        excerpt: karthikaTeluguText,
        fullDetails: [
          karthikaTeluguText,
          'On the auspicious occasion of Karthika Chivari Somavaram (Monday, December 7, 2026), sacred Rudrabhishekam, Archana, Seva, and Aarati will be performed to Sri Jagadamba Tarakeswara Mahadeva at Sri Satyanandasramam.',
          'Anna Mahaprasadam will be served to all devotees. Everyone is cordially invited to attend with family and receive divine blessings.',
        ],
        highlights: [
          'రుద్రాభిషేకము (Rudrabhishekam)',
          'అర్చన & సేవ (Archana & Seva)',
          'ఆరతి (Maha Aarati)',
          'అన్న మహాప్రసాదం (Anna Mahaprasadam)',
        ],
      },
      {
        id: 1,
        image: '/satsang-500.jpg',
        date: 'June 5–7, 2026',
        endDate: '2026-06-08T00:00:00+05:30',
        location: 'Kaveri Gardens, Korutla',
        title: '500th Sanchara Satsang Mahotsavam',
        subtitle: 'Historic Spiritual Milestone Celebration',
        excerpt:
          'Join us for the historic 500th Sanchara Satsang Mahotsavam on June 5, 6 & 7, 2026, at Kaveri Gardens, Korutla. All devotees are cordially invited to participate in this divine milestone.',
        fullDetails: [
          'భగవాన్ శ్రీశ్రీశ్రీ సత్యానంద మహర్షి వారి 500వ సంచార సత్సంగ మహోత్సవం (జూన్ 5, 6, 7 - 2026) కావేరీ గార్డెన్స్, కోరుట్ల యందు ఘనంగా నిర్వహించబడింది.',
          'Devotees from across the region gathered at Kaveri Gardens, Korutla for three days of spiritual discourses, bhajans, and satsang celebrating the 500th Sanchara Satsang Mahotsavam.',
        ],
        highlights: ['3-Day Mahotsavam', 'Spiritual Discourses & Satsang', 'Kaveri Gardens, Korutla'],
      },
      {
        id: 2,
        image:
          'https://images.unsplash.com/photo-1541963463532-d68292c34b19?q=80&w=400&auto=format&fit=crop',
        date: 'May 30, 2026',
        endDate: '2026-05-31T00:00:00+05:30',
        location: 'Online Digital Archive',
        title: 'Historic Digitization of Asramam Books',
        subtitle: 'Sri Viswa Mimamsa Monthly Archives (1947–2026)',
        excerpt:
          'We are thrilled to announce the completion of a massive digitization project. Over 600 editions of the Sri Viswa Mimamsa Monthly magazine, dating back to 1947, are now beautifully archived and available online.',
        fullDetails: [
          'Nearly eight decades of spiritual wisdom from Sri Viswa Mimamsa Monthly, beginning from November 1947, have been carefully digitized and indexed for devotees and researchers worldwide.',
          'Visitors can search across years, preview editions directly in the browser, and download PDF copies anytime from the Monthly Magazine section.',
        ],
        highlights: ['600+ Digitized Editions', 'Archives Since Nov 1947', 'Instant Preview & PDF Download'],
      },
      {
        id: 3,
        image: '/portal.png',
        date: 'April 28, 2026',
        endDate: '2026-04-29T00:00:00+05:30',
        location: 'Official Website',
        title: 'New Digital Platform Launched',
        subtitle: 'Sri Satyanandasramam Official Web Portal',
        excerpt:
          'Sri Sathyanandha Asramam proudly launches its new digital portal, allowing devotees worldwide to book sevas, donate, and access spiritual literature online.',
        fullDetails: [
          'The official digital portal of Sri Satyanandasramam connects devotees worldwide with daily updates, temple amenities, library archives, and event announcements.',
          'Designed for effortless browsing on both mobile and desktop devices so devotees stay connected with Asramam activities wherever they are.',
        ],
        highlights: ['Seva & Donation Info', 'Spiritual Library Access', 'Mobile-Friendly Portal'],
      },
    ],
    [karthikaTeluguText]
  );

  // Auto-open the upcoming event popup when the website loads
  useEffect(() => {
    if (hasAutoOpenedUpcoming) return;
    const now = new Date();
    const upcomingIndex = updates.findIndex(
      (item) => item.endDate && now < new Date(item.endDate)
    );
    if (upcomingIndex !== -1) {
      setActiveIndex(upcomingIndex);
      hasAutoOpenedUpcoming = true;
    }
  }, [updates]);

  const closeModal = useCallback(() => {
    setActiveIndex(null);
  }, []);

  const showPrevEvent = useCallback(() => {
    setActiveIndex((prev) =>
      prev === null ? 0 : (prev - 1 + updates.length) % updates.length
    );
  }, [updates.length]);

  const showNextEvent = useCallback(() => {
    setActiveIndex((prev) =>
      prev === null ? 0 : (prev + 1) % updates.length
    );
  }, [updates.length]);

  // Keyboard navigation (Escape, Left Arrow, Right Arrow) & body scroll lock
  useEffect(() => {
    if (activeIndex === null) return;

    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') closeModal();
      if (e.key === 'ArrowLeft') showPrevEvent();
      if (e.key === 'ArrowRight') showNextEvent();
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = originalOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [activeIndex, closeModal, showPrevEvent, showNextEvent]);

  const activeUpdate = activeIndex !== null ? updates[activeIndex] : null;
  const isActiveUpcoming =
    activeUpdate?.endDate && currentTime < new Date(activeUpdate.endDate);

  const upcomingEventIndex = updates.findIndex(
    (item) => item.endDate && currentTime < new Date(item.endDate)
  );

  const modalContent = (
    <AnimatePresence>
      {activeUpdate && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          onClick={closeModal}
          className="fixed inset-0 z-[9999] bg-black/75 backdrop-blur-sm flex items-center justify-center p-3 sm:p-6"
        >
          {/* Desktop Left Arrow */}
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              showPrevEvent();
            }}
            aria-label="Previous event"
            className="hidden md:flex items-center justify-center w-12 h-12 rounded-full bg-white/95 hover:bg-orange-600 text-orange-900 hover:text-white shadow-xl border border-orange-200 transition-all mr-4 flex-shrink-0 cursor-pointer"
          >
            <ChevronLeft size={26} />
          </button>

          {/* Modal Card */}
          <motion.div
            key={activeUpdate.id}
            initial={{ opacity: 0, scale: 0.94, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.94, y: 12 }}
            transition={{ duration: 0.22 }}
            onClick={(e) => e.stopPropagation()}
            className="relative bg-white rounded-2xl shadow-2xl border-2 border-orange-200 max-w-4xl w-full max-h-[90vh] flex flex-col overflow-hidden"
          >
            {/* Top Header Bar with Status Badge & Close Button */}
            <div className="flex items-center justify-between px-4 sm:px-6 py-3.5 bg-gradient-to-r from-orange-600 to-amber-500 text-white flex-shrink-0">
              <div className="flex items-center gap-2.5 flex-wrap">
                <span
                  className={`inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wider px-3 py-1 rounded-full ${
                    isActiveUpcoming
                      ? 'bg-white text-orange-700 shadow-sm'
                      : 'bg-orange-950/30 text-orange-50 border border-white/25'
                  }`}
                >
                  <Sparkles size={13} />
                  {isActiveUpcoming ? 'Upcoming Event' : 'Past Event'}
                </span>
                <span className="text-xs font-semibold text-orange-50">
                  Event {activeIndex + 1} of {updates.length}
                </span>
              </div>

              <button
                type="button"
                onClick={closeModal}
                aria-label="Close popup"
                className="p-1.5 rounded-full bg-white/20 hover:bg-white hover:text-orange-700 text-white transition-colors cursor-pointer"
              >
                <X size={20} />
              </button>
            </div>

            {/* Scrollable Body: Full Image + Detailed Info */}
            <div className="overflow-y-auto grid grid-cols-1 md:grid-cols-2 flex-grow">
              {/* Left: Full Uncropped Image */}
              <div className="bg-orange-950/95 flex items-center justify-center p-3 sm:p-4 min-h-[260px] md:min-h-[400px]">
                <img
                  src={activeUpdate.image}
                  alt={activeUpdate.title}
                  className="max-h-[45vh] md:max-h-[64vh] w-auto max-w-full object-contain rounded-lg shadow-lg"
                />
              </div>

              {/* Right: Detailed Information */}
              <div className="p-5 sm:p-6 flex flex-col justify-between bg-gradient-to-b from-orange-50/40 to-white">
                <div>
                  <div className="flex flex-wrap items-center gap-3 text-xs font-bold text-orange-700 mb-3">
                    <span className="inline-flex items-center gap-1.5 bg-orange-100 px-3 py-1 rounded-full">
                      <Calendar size={14} />
                      {activeUpdate.date}
                    </span>
                    {activeUpdate.location && (
                      <span className="inline-flex items-center gap-1.5 bg-amber-50 border border-orange-200 px-3 py-1 rounded-full text-orange-900">
                        <MapPin size={14} className="text-orange-600" />
                        {activeUpdate.location}
                      </span>
                    )}
                  </div>

                  <h3 className="text-xl sm:text-2xl font-extrabold text-orange-950 leading-snug mb-1.5">
                    {activeUpdate.title}
                  </h3>

                  {activeUpdate.subtitle && (
                    <p className="text-xs sm:text-sm font-semibold text-orange-600 mb-4">
                      {activeUpdate.subtitle}
                    </p>
                  )}

                  <div className="space-y-3 text-gray-700 text-sm sm:text-[15px] leading-relaxed mb-5">
                    {activeUpdate.fullDetails.map((paragraph, idx) => (
                      <p key={idx}>{paragraph}</p>
                    ))}
                  </div>

                  {activeUpdate.highlights && activeUpdate.highlights.length > 0 && (
                    <div className="bg-orange-50 border border-orange-200/80 rounded-xl p-4">
                      <p className="text-xs font-extrabold uppercase tracking-wider text-orange-800 mb-2">
                        Program Highlights
                      </p>
                      <ul className="space-y-1.5 text-sm text-orange-950 font-medium">
                        {activeUpdate.highlights.map((item, idx) => (
                          <li key={idx} className="flex items-start gap-2">
                            <span className="text-orange-500 mt-0.5">❖</span>
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>
              </div>
            </div>

            {/* Bottom Navigation Bar */}
            <div className="flex items-center justify-between gap-2 px-4 sm:px-6 py-3 bg-orange-50 border-t border-orange-200 flex-shrink-0">
              <button
                type="button"
                onClick={showPrevEvent}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-white border border-orange-200 text-orange-900 font-bold text-xs sm:text-sm hover:bg-orange-600 hover:text-white hover:border-orange-600 transition-colors shadow-sm cursor-pointer"
              >
                <ChevronLeft size={16} />
                <span>Previous</span>
              </button>

              <button
                type="button"
                onClick={closeModal}
                className="px-4 py-2 rounded-xl bg-orange-950/10 hover:bg-orange-950/20 text-orange-950 font-bold text-xs sm:text-sm transition-colors cursor-pointer"
              >
                Close
              </button>

              <button
                type="button"
                onClick={showNextEvent}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-white border border-orange-200 text-orange-900 font-bold text-xs sm:text-sm hover:bg-orange-600 hover:text-white hover:border-orange-600 transition-colors shadow-sm cursor-pointer"
              >
                <span>Next</span>
                <ChevronRight size={16} />
              </button>
            </div>
          </motion.div>

          {/* Desktop Right Arrow */}
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              showNextEvent();
            }}
            aria-label="Next event"
            className="hidden md:flex items-center justify-center w-12 h-12 rounded-full bg-white/95 hover:bg-orange-600 text-orange-900 hover:text-white shadow-xl border border-orange-200 transition-all ml-4 flex-shrink-0 cursor-pointer"
          >
            <ChevronRight size={26} />
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );

  return (
    <div className="max-w-7xl mx-auto px-4 py-8 mb-12">
      {/* SECTION 1: The Scrolling Flash News Ticker */}
      <div
        onClick={() => {
          if (upcomingEventIndex !== -1) setActiveIndex(upcomingEventIndex);
        }}
        className={`flex items-center h-10 md:h-12 bg-white border border-orange-200 rounded-lg shadow-sm overflow-hidden mb-8 md:mb-10 ${
          upcomingEventIndex !== -1
            ? 'cursor-pointer hover:border-orange-400 transition-colors'
            : ''
        }`}
        title={
          upcomingEventIndex !== -1
            ? 'Click to view upcoming event details'
            : undefined
        }
      >
        <div className="bg-orange-600 text-white px-3 md:px-4 h-full flex items-center justify-center gap-1.5 md:gap-2 font-bold z-10 shadow-md whitespace-nowrap relative text-xs md:text-base">
          <Bell size={16} className="animate-pulse md:w-5 md:h-5" />
          <span>Flash News</span>
        </div>
        <div className="flex-grow overflow-hidden relative flex items-center bg-orange-50 h-full">
          <motion.div
            key={isEventOver ? 'upcoming' : 'karthika-event'}
            className="flex w-max whitespace-nowrap text-orange-900 font-medium text-xs md:text-base"
            animate={{ x: ['0%', '-50%'] }}
            transition={{
              ease: 'linear',
              duration: isEventOver ? 25 : 35,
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
          <span className="text-orange-400">❖</span> Latest Updates & Announcements{' '}
          <span className="text-orange-400">❖</span>
        </h2>
        <div className="w-24 h-1 bg-orange-500 mx-auto mt-4 rounded-full"></div>
      </div>

      {/* SECTION 2: The News Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {updates.map((update, index) => {
          const isUpcoming =
            update.endDate && currentTime < new Date(update.endDate);

          return (
            <div
              key={update.id}
              onClick={() => setActiveIndex(index)}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  setActiveIndex(index);
                }
              }}
              className="bg-white rounded-xl shadow-md overflow-hidden border border-orange-100 hover:shadow-xl hover:border-orange-300 transition-all duration-300 group cursor-pointer flex flex-col text-left"
            >
              {/* Card Image */}
              <div className="h-52 overflow-hidden relative bg-orange-50">
                <img
                  src={update.image}
                  alt={update.title}
                  className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute top-3 left-3 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-md text-xs font-bold text-orange-800 shadow-sm border border-orange-200">
                  {update.date}
                </div>
                <div
                  className={`absolute top-3 right-3 px-2.5 py-1 rounded-full text-[10px] font-extrabold uppercase tracking-wider shadow-sm ${
                    isUpcoming
                      ? 'bg-orange-600 text-white animate-pulse'
                      : 'bg-orange-950/75 text-orange-100 backdrop-blur-sm'
                  }`}
                >
                  {isUpcoming ? 'Upcoming' : 'Past Event'}
                </div>
              </div>

              {/* Card Content */}
              <div className="p-5 flex flex-col flex-grow">
                <h3 className="text-lg font-bold text-orange-950 mb-2 group-hover:text-orange-600 transition-colors">
                  {update.title}
                </h3>
                <p className="text-gray-600 text-sm mb-4 leading-relaxed flex-grow line-clamp-4">
                  {update.excerpt}
                </p>
                <div className="pt-3 border-t border-orange-50 flex items-center justify-between text-xs font-bold text-orange-600 group-hover:text-orange-700">
                  <span className="flex items-center gap-1.5">
                    <Eye size={14} /> View Full Details
                  </span>
                  <ChevronRight
                    size={16}
                    className="group-hover:translate-x-1 transition-transform"
                  />
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* SECTION 3: Portal Modal */}
      {typeof document !== 'undefined' && createPortal(modalContent, document.body)}
    </div>
  );
}