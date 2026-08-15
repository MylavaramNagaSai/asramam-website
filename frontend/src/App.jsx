import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { AlertTriangle, Phone, User } from 'lucide-react'; // Added icons for the warning screen

// Global Components (These show on EVERY page)
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import FloatingOms from './components/FloatingOms';
import VisitorCounter from './components/VisitorCounter';

// Pages
import Home from './pages/Home';
import GenericPage from './pages/GenericPage';
import AsramamHistory from './pages/AsramamHistory'; 
import FounderProfile from './pages/FounderProfile';
import DailySchedule from './pages/DailySchedule';
import DevoteeAccommodation from './pages/DevoteeAccommodation'; 
import Goshala from './pages/Goshala';
import JagadambaMahadevi from './pages/JagadambaMahadevi';
import MuraliKrishna from './pages/MuraliKrishna';
import BhagavanDattatreya from './pages/BhagavanDattatreya';
import BhagavanSatyanarayanaSwami from './pages/BhagavanSatyanarayanaSwami';
import HanumatSametaSitaRamaLakshman from './pages/HanumatSametaSitaRamaLakshman';
import SriLakshmiGanapathiSwami from './pages/SriLakshmiGanapathiSwami';
import SriGowriShankarMandir from './pages/SriGowriShankarMandir'; 
import DhyanaMandir from './pages/DhyanaMandir';
import VenkaMambaSamadhi from './pages/VenkaMambaSamadhi'; 
import AdhistanaMandiram from './pages/AdhistanaMandiram';
import DarshanTimings from './pages/DarshanTimings';
import SpiritualBooks from './pages/SpiritualBooks'; 
import AudioArchives from './pages/AudioArchives'; 
import ViswaMimamsaMagazine from './pages/ViswaMimamsaMagazine';
import Committees from './pages/Committees';
import RouteMap from './pages/RouteMap';
import AllAsramamImages from './pages/AllAsramamImages';
import MaharshiAnnaprasadam from './pages/MaharshiAnnaprasadam';
import SriTarakeswara from './pages/SriTarakeswara';
import UpcomingFestivals from './pages/UpcomingFestivals';
import EHundi from './pages/EHundi';
import AnnadanamTrust from './pages/AnnadanamTrust';
import GosalaTrust from './pages/GosalaTrust';
import ContactUs from './pages/ContactUs';
import Lineage from './pages/Lineage';
import Philosophy from './pages/Philosophy';
import VideoDiscourses from './pages/VideoDiscourses';
import SatsangPopup from './components/SatsangPopup';

function App() {
  
  // ==========================================
  // 🔴 MASTER KILL SWITCH 🔴
  // Set to 'true' to show the Server Expired screen.
  // Set to 'false' to bring the website back online.
  // ==========================================
  const isServerExpired = false; 

  if (isServerExpired) {
    return (
      <div className="min-h-screen bg-gray-100 flex flex-col items-center justify-center p-4 font-sans">
        <div className="bg-white p-8 md:p-12 rounded-2xl shadow-2xl border-t-4 border-red-600 max-w-lg w-full text-center relative overflow-hidden">
          
          {/* Warning Icon */}
          <div className="w-20 h-20 bg-red-50 text-red-600 rounded-full flex items-center justify-center mx-auto mb-6 shadow-sm border border-red-100">
            <AlertTriangle size={40} />
          </div>
          
          {/* Main Message */}
          <h1 className="text-2xl md:text-3xl font-black text-gray-900 mb-4 tracking-tight">
            Server Expired
          </h1>
          <div className="w-16 h-1 bg-red-500 mx-auto rounded-full mb-6"></div>
          <p className="text-gray-600 mb-8 text-base md:text-lg leading-relaxed">
            The server hosting this website has expired. Please renew the server subscription to restore access or contact the website developer.
          </p>
          
          {/* Contact Details Box */}
          <div className="bg-gray-50 rounded-xl p-6 text-left border border-gray-200 shadow-inner">
            <h2 className="text-xs font-bold text-gray-500 uppercase tracking-widest mb-4 border-b border-gray-200 pb-2">
              Developer Contact Information
            </h2>
            
            <div className="flex items-center gap-4 mb-4">
              <div className="bg-white p-2 rounded-lg shadow-sm border border-gray-200 text-gray-500">
                <User size={20} />
              </div>
              <span className="text-gray-900 font-bold text-lg">Mylavaram Naga Sai</span>
            </div>
            
            <div className="flex items-center gap-4">
              <div className="bg-white p-2 rounded-lg shadow-sm border border-gray-200 text-green-600">
                <Phone size={20} />
              </div>
              <a href="tel:+918897988001" className="text-gray-900 font-bold text-lg hover:text-green-600 transition-colors">
                +91-8897988001
              </a>
            </div>
          </div>
          
        </div>
      </div>
    );
  }

  // ==========================================
  // NORMAL WEBSITE CODE (Runs only if switch is 'false')
  // ==========================================
  return (
    <Router>
      <div className="min-h-screen relative font-sans flex flex-col">
        
        {/* Global Background Elements & Header */}
        <FloatingOms /> 
        <Navbar />
        
        {/* Main Content Area */}
        <div className="flex-grow">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/asramam-history" element={<AsramamHistory />} />
            <Route path="/founder-profile" element={<FounderProfile />} />
            <Route path="/daily-schedule" element={<DailySchedule />} />
            <Route path="/devotee-accommodation" element={<DevoteeAccommodation />} />
            <Route path="/goshala-(cow-shelter)" element={<Goshala />} />
            <Route path="/jagadamba-mahadevi" element={<JagadambaMahadevi />} />
            <Route path="/bhagavan-murali-krishna" element={<MuraliKrishna />} />
            <Route path="/bhagavan-dattatreya" element={<BhagavanDattatreya />} />
            <Route path="/bhagavan-satyanarayana-swami" element={<BhagavanSatyanarayanaSwami />} />
            <Route path="/hanumat-sameta-sita-rama-lakshman" element={<HanumatSametaSitaRamaLakshman />} />
            <Route path="/sri-lakshmi-ganapathi-swami" element={<SriLakshmiGanapathiSwami />} />
            <Route path="/sri-gowri-shankar-mandir" element={<SriGowriShankarMandir />} />
            <Route path="/dhyana-mandir" element={<DhyanaMandir />} />
            <Route path="/venka-mamba-samadhi-(bhakthuralu)" element={<VenkaMambaSamadhi />} />
            <Route path="/about-the-mandiram" element={<AdhistanaMandiram />} />
            <Route path="/darshan-timings" element={<DarshanTimings />} />
            <Route path="/spiritual-books" element={<SpiritualBooks />} />
            <Route path="/audio-archives" element={<AudioArchives />} />
            <Route path="/sri-viswa-mimamsa-monthly-(magazine)" element={<ViswaMimamsaMagazine />} />
            <Route path="/committees" element={<Committees />} />
            <Route path="/route-map" element={<RouteMap />} />
            <Route path="/all-asramam-images" element={<AllAsramamImages />} />
            <Route path="/:pageName" element={<GenericPage />} />
            <Route path="/maharshi-annaprasadam" element={<MaharshiAnnaprasadam />} />
            <Route path="/sri-tarakeswara-swami" element={<SriTarakeswara />} />
            <Route path="/upcoming-festivals" element={<UpcomingFestivals />} />
            <Route path="/e-hundi" element={<EHundi />} />
            <Route path="/annadanam-trust" element={<AnnadanamTrust />} />
            <Route path="/gosala-trust" element={<GosalaTrust />} />
            <Route path="/contact-us" element={<ContactUs />} />
            <Route path="/lineage-(peethadhipatulu)" element={<Lineage />} />
            <Route path="/philosophy" element={<Philosophy />} />
            <Route path="/video-discourses" element={<VideoDiscourses />} />
            <Route path="/satsang-popup" element={<SatsangPopup />} />
          </Routes>
        </div>

        {/* Global Footer Components */}
        <VisitorCounter />
        <Footer />
        
      </div>
    </Router>
  );
}

export default App;