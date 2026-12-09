import React, { useState, useMemo, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Download, Calendar, BookOpen, FileText, ChevronDown, Filter, Eye, Search, Lock, Timer, Library } from 'lucide-react';
import magazineData from '../data/magazineData.json'; 

export default function ViswaMimamsaMagazine() {
  const startYear = 1947;
  const endYear = 2027;
  const years = Array.from({ length: endYear - startYear + 1 }, (_, i) => (endYear - i).toString());

  const [selectedYear, setSelectedYear] = useState('2027'); 
  const [searchQuery, setSearchQuery] = useState('');
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  
  // LIVE TIMER ENGINE: Tracks current time
  const [currentTime, setCurrentTime] = useState(new Date());
  const dropdownRef = useRef(null);
  
  const baseUrl = import.meta.env.BASE_URL;

  // Key Dates - UPDATED FOR JANUARY 2027
  const january2027UnlockDate = new Date('2027-01-01T00:00:00+05:30');
  const pubStartDate = useMemo(() => new Date('1947-11-01T00:00:00+05:30'), []); // Publication Start

  const monthOrder = {
    "January": 1, "February": 2, "March": 3, "April": 4,
    "May": 5, "June": 6, "July": 7, "August": 8,
    "September": 9, "October": 10, "November": 11, "December": 12
  };

  // Ticks every second for both the countdown and the elapsed publication timer
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date());
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  // Close dropdown if user clicks outside of it
  useEffect(() => {
    function handleClickOutside(event) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsDropdownOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  // Calculate Exact Elapsed Time since 1947
  const elapsedTime = useMemo(() => {
    let years = currentTime.getFullYear() - pubStartDate.getFullYear();
    let months = currentTime.getMonth() - pubStartDate.getMonth();
    let days = currentTime.getDate() - pubStartDate.getDate();
    let hours = currentTime.getHours() - pubStartDate.getHours();
    let minutes = currentTime.getMinutes() - pubStartDate.getMinutes();
    let seconds = currentTime.getSeconds() - pubStartDate.getSeconds();

    if (seconds < 0) { minutes -= 1; seconds += 60; }
    if (minutes < 0) { hours -= 1; minutes += 60; }
    if (hours < 0) { days -= 1; hours += 24; }
    if (days < 0) {
        months -= 1;
        const prevMonth = new Date(currentTime.getFullYear(), currentTime.getMonth(), 0);
        days += prevMonth.getDate();
    }
    if (months < 0) {
        years -= 1;
        months += 12;
    }
    return { years, months, days, hours, minutes, seconds };
  }, [currentTime, pubStartDate]);

  // DYNAMIC TOTAL PUBLICATIONS CALCULATION (Nov 1947 to Current Month)
  const expectedTotalEditions = useMemo(() => {
    const currentYear = currentTime.getFullYear();
    const currentMonth = currentTime.getMonth(); 
    const startYearPub = 1947;
    const startMonthPub = 10; 
    
    // Calculate total months inclusive of the current month
    const totalMonths = (currentYear - startYearPub) * 12 + (currentMonth - startMonthPub) + 1;
    return totalMonths > 0 ? totalMonths : 0;
  }, [currentTime]);

  // Format the time difference for the future unlock
  const formatTimeLeft = (targetDate, current) => {
    const difference = +targetDate - +current;
    if (difference <= 0) return null;

    const d = Math.floor(difference / (1000 * 60 * 60 * 24));
    const h = Math.floor((difference / (1000 * 60 * 60)) % 24);
    const m = Math.floor((difference / 1000 / 60) % 60);
    const s = Math.floor((difference / 1000) % 60);

    return `${d}d ${h}h ${m}m ${s}s`;
  };

  // Supercharged efficient filtering engine
  const filteredMagazines = useMemo(() => {
    // Exclude the 2026 Special Issue
    let baseData = magazineData.filter(mag => !(mag.year === '2026' && mag.monthDisplay === 'Special Issue'));

    // FAIL-SAFE: Inject January 2027 so the tile always shows and locks correctly
    const hasJanuary2027 = baseData.some(mag => mag.year === '2027' && mag.monthDisplay === 'January');
    if (!hasJanuary2027) {
      baseData.push({
        year: '2027',
        monthDisplay: 'January',
        fileName: '2027/2027 Jan.pdf'
      });
    }

    if (searchQuery.trim() !== '') {
      const query = searchQuery.toLowerCase();
      return baseData
        .filter(mag => 
          mag.year.toLowerCase().includes(query) ||
          mag.monthDisplay.toLowerCase().includes(query) ||
          mag.fileName.toLowerCase().includes(query)
        )
        .sort((a, b) => b.year.localeCompare(a.year));
    }

    // Default: Selected year sorted chronologically by month
    return baseData
      .filter(mag => mag.year === selectedYear)
      .sort((a, b) => {
        const firstMonthA = a.monthDisplay.split('-')[0];
        const firstMonthB = b.monthDisplay.split('-')[0];
        return (monthOrder[firstMonthA] || 99) - (monthOrder[firstMonthB] || 99);
      });
  }, [selectedYear, searchQuery]);

  return (
    <div className="max-w-7xl mx-auto px-4 py-12 min-h-screen">
      
      {/* Title Area */}
      <h1 className="text-3xl md:text-5xl font-extrabold text-orange-950 flex items-center justify-center gap-3 md:gap-4 mb-6 glow-text text-center">
        <span className="text-orange-600 text-4xl md:text-5xl">ॐ</span>
        Sri Viswa Mimamsa Monthly
        <span className="text-orange-600 text-4xl md:text-5xl">ॐ</span>
      </h1>

      {/* PUBLICATION STATS & TIMER BANNER */}
      <div className="bg-gradient-to-r from-orange-50 via-white to-orange-50 border-y-2 border-orange-200 py-6 mb-10 max-w-4xl mx-auto shadow-[0_0_15px_rgba(251,146,60,0.1)] flex flex-col md:flex-row items-center justify-center gap-8 md:gap-12 text-center rounded-3xl">
        
        {/* Total Count */}
        <div className="flex flex-col items-center">
          <div className="flex items-center gap-2 text-orange-600 mb-1">
            <Library size={18} />
            <span className="text-xs font-bold uppercase tracking-widest text-orange-800">Total Editions Published</span>
          </div>
          <p className="text-4xl font-black text-orange-950 drop-shadow-sm leading-none">
            {expectedTotalEditions}
          </p>
          <p className="text-[10px] font-bold uppercase tracking-widest text-orange-500 mt-2 bg-orange-100/50 px-3 py-1 rounded-full border border-orange-200/50">
            Digitally Archived: {magazineData.length}
          </p>
        </div>

        {/* Divider */}
        <div className="hidden md:block w-px h-16 bg-gradient-to-b from-transparent via-orange-300 to-transparent"></div>

        {/* Live Journey Timer */}
        <div className="flex flex-col items-center">
          <div className="flex items-center gap-2 text-orange-600 mb-2">
            <Timer size={18} />
            <span className="text-xs font-bold uppercase tracking-widest text-orange-800">Publishing Journey Since Nov 1947</span>
          </div>
          <div className="flex gap-2 text-center font-mono text-orange-950 font-bold bg-white px-4 py-2 rounded-xl border border-orange-100 shadow-inner">
            <div className="flex flex-col"><span className="text-lg leading-none">{elapsedTime.years}</span><span className="text-[9px] text-orange-500">YRS</span></div><span className="text-orange-300">:</span>
            <div className="flex flex-col"><span className="text-lg leading-none">{elapsedTime.months}</span><span className="text-[9px] text-orange-500">MOS</span></div><span className="text-orange-300">:</span>
            <div className="flex flex-col"><span className="text-lg leading-none">{elapsedTime.days}</span><span className="text-[9px] text-orange-500">DYS</span></div><span className="text-orange-300">:</span>
            <div className="flex flex-col"><span className="text-lg leading-none">{elapsedTime.hours}</span><span className="text-[9px] text-orange-500">HRS</span></div><span className="text-orange-300">:</span>
            <div className="flex flex-col"><span className="text-lg leading-none">{elapsedTime.minutes}</span><span className="text-[9px] text-orange-500">MIN</span></div><span className="text-orange-300">:</span>
            <div className="flex flex-col"><span className="text-lg leading-none text-orange-600">{elapsedTime.seconds}</span><span className="text-[9px] text-orange-500">SEC</span></div>
          </div>
        </div>

      </div>

      {/* LUXURY CONTROL PANEL */}
      <div className="bg-white rounded-3xl p-5 md:p-6 shadow-xl border border-orange-100 mb-8 max-w-5xl mx-auto flex flex-col md:flex-row gap-4 items-center relative z-20">
        
        {/* Global Smart Search */}
        <div className="relative w-full flex-1">
          <Search className="absolute left-4 top-3.5 text-orange-600/50" size={20} />
          <input 
            type="text"
            placeholder="Search across 80 years (e.g., 'January 2027')..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-12 pr-4 py-3 bg-orange-50/50 border border-orange-100 rounded-2xl text-orange-950 placeholder-orange-900/40 focus:outline-none focus:ring-2 focus:ring-orange-400 focus:bg-white transition-all text-sm md:text-base font-medium shadow-inner"
          />
        </div>

        {/* Animated Dropdown Panel */}
        <div className="relative w-full md:w-64" ref={dropdownRef}>
          <button
            onClick={() => setIsDropdownOpen(!isDropdownOpen)}
            className="w-full flex items-center justify-between bg-orange-50 border-2 border-orange-200 text-orange-950 rounded-2xl px-6 py-3 font-black text-lg focus:outline-none focus:border-orange-500 focus:ring-4 focus:ring-orange-200/50 transition-all shadow-inner"
          >
            <span className="flex items-center gap-2">
              <Calendar size={18} className="text-orange-600" />
              {selectedYear}
            </span>
            <ChevronDown className={`text-orange-600 transition-transform duration-300 ${isDropdownOpen ? 'rotate-180' : ''}`} size={20} />
          </button>

          <AnimatePresence>
            {isDropdownOpen && (
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.2 }}
                className="absolute left-0 right-0 top-full mt-2 bg-white border border-orange-200 rounded-2xl shadow-2xl overflow-hidden z-30"
              >
                <div className="max-h-80 overflow-y-auto p-3 grid grid-cols-3 gap-2 bg-gradient-to-b from-white to-orange-50/30 custom-scrollbar">
                  {years.map(y => {
                    const hasData = magazineData.some(m => m.year === y && !(m.year === '2026' && m.monthDisplay === 'Special Issue'));
                    // Ensure 2027 and 2026 always show as available
                    const isAvailable = (y === '2027' || y === '2026') ? true : hasData;
                    return (
                      <button
                        key={y}
                        onClick={() => {
                          setSelectedYear(y);
                          setSearchQuery(''); 
                          setIsDropdownOpen(false);
                        }}
                        className={`py-3 rounded-xl text-sm font-black transition-all duration-200 ${
                          selectedYear === y && !searchQuery
                            ? 'bg-gradient-to-br from-orange-500 to-amber-600 text-white shadow-md scale-105' 
                            : isAvailable 
                              ? 'text-orange-900 bg-orange-50/50 hover:bg-orange-100 hover:text-orange-950 hover:scale-105 border border-orange-100'
                              : 'text-gray-400 bg-gray-50 border border-gray-100 cursor-not-allowed'
                        }`}
                      >
                        {y}
                      </button>
                    )
                  })}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>

      {/* Dynamic Results Header */}
      <div className="flex items-center justify-center mb-8 relative z-10">
        <div className="bg-orange-100/80 text-orange-950 font-bold px-6 py-2.5 rounded-full text-sm border border-orange-200 shadow-sm">
          {searchQuery 
            ? `Searching all archives: Found ${filteredMagazines.length} matches` 
            : `Publications from ${selectedYear}: ${filteredMagazines.length} ${filteredMagazines.length === 1 ? 'Edition' : 'Editions'}`
          }
        </div>
      </div>

      {/* Magazine Grid Canvas */}
      <motion.div 
        layout
        className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 relative z-10"
      >
        <AnimatePresence mode='popLayout'>
          {filteredMagazines.length > 0 ? (
            filteredMagazines.map((mag, index) => {
              const cleanFileName = mag.fileName.split('/').pop();
              
              // NEW LOCK LOGIC FOR JANUARY 2027
              const isJanuary2027 = mag.year === '2027' && mag.monthDisplay === 'January';
              const isLocked = isJanuary2027 && (currentTime < january2027UnlockDate);
              const timeLeft = isLocked ? formatTimeLeft(january2027UnlockDate, currentTime) : null;
              
              return (
                <motion.div
                  layout
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.3 }}
                  key={`${mag.fileName}-${index}`}
                  className={`bg-white rounded-2xl border shadow-md p-5 flex flex-col justify-between group transition-all duration-300 ${
                    isLocked ? 'border-orange-200 bg-orange-50/20' : 'border-orange-100 hover:shadow-xl hover:border-orange-400'
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between mb-4 border-b border-orange-50 pb-3">
                      <div className={`p-3 rounded-xl shadow-inner transition-transform duration-300 ${
                        isLocked ? 'bg-orange-100 text-orange-400' : 'bg-gradient-to-br from-orange-100 to-amber-50 text-orange-600 group-hover:scale-110'
                      }`}>
                        {isLocked ? <Lock size={24} /> : <BookOpen size={24} />}
                      </div>
                      <span className={`text-xs font-extrabold tracking-widest px-3 py-1 rounded-full uppercase border ${
                        isLocked ? 'bg-orange-50 text-orange-500 border-orange-200' : 'bg-orange-50 text-orange-800 border-orange-200'
                      }`}>
                        {mag.year}
                      </span>
                    </div>

                    <h3 className={`text-xl font-bold mb-2 leading-snug transition-colors ${
                      isLocked ? 'text-orange-800' : 'text-orange-950 group-hover:text-orange-600'
                    }`}>
                      {mag.monthDisplay} Magazine
                    </h3>
                    
                    <p className="text-xs font-mono text-gray-400 truncate mb-6" title={cleanFileName}>
                      <FileText size={12} className="inline mr-1 -mt-0.5" />
                      {cleanFileName}
                    </p>
                  </div>

                  {/* DYNAMIC BUTTON AREA */}
                  {isLocked ? (
                    <div className="mt-auto pt-2">
                      <div className="w-full bg-white border-2 border-orange-200 border-dashed text-orange-900 font-bold text-sm py-2 px-2 rounded-xl flex flex-col items-center justify-center shadow-sm">
                        <span className="flex items-center gap-1 text-[10px] uppercase tracking-widest text-orange-500 mb-1">
                          <Timer size={14} /> Unlocks In
                        </span>
                        <span className="text-lg tracking-wider text-orange-600 font-mono">
                          {timeLeft}
                        </span>
                      </div>
                    </div>
                  ) : (
                    <div className="mt-auto pt-2 flex items-center gap-2">
                      <a 
                        href={`${baseUrl}VM_Books/${mag.fileName}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex-1 bg-white border-2 border-orange-200 text-orange-600 font-bold text-xs sm:text-sm py-2.5 px-2 rounded-xl flex items-center justify-center gap-1.5 hover:bg-orange-50 hover:border-orange-400 active:scale-[0.98] transition-all shadow-sm"
                      >
                        <Eye size={16} />
                        Preview
                      </a>
                      
                      <a 
                        href={`${baseUrl}VM_Books/${mag.fileName}`}
                        download={cleanFileName}
                        className="flex-1 bg-gradient-to-br from-orange-500 to-amber-500 text-white font-bold text-xs sm:text-sm py-2.5 px-2 rounded-xl flex items-center justify-center gap-1.5 hover:shadow-lg active:scale-[0.98] transition-all shadow-md border-2 border-transparent"
                      >
                        <Download size={16} />
                        Download
                      </a>
                    </div>
                  )}
                </motion.div>
              );
            })
          ) : (
             <motion.div 
               initial={{ opacity: 0 }}
               animate={{ opacity: 1 }}
               className="col-span-full text-center py-16 bg-orange-50/40 rounded-3xl border-2 border-dashed border-orange-200/60 max-w-md mx-auto"
             >
               <Filter size={40} className="mx-auto text-orange-300 mb-3" />
               <p className="text-orange-950 font-bold text-lg">Archive Pending</p>
               <p className="text-gray-500 text-sm mt-1 px-4">The digital archive for this query is currently being digitized and is not yet available.</p>
             </motion.div>
          )}
        </AnimatePresence>
      </motion.div>

    </div>
  );
}