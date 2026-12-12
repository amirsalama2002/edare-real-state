import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Menu, X, Phone, MessageCircle, ArrowUpLeft, ArrowUpRight } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import en from '../i18n/en.json';
import ar from '../i18n/ar.json';
import RegisterModal from '../components/RegisterModal';

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const [lang, setLang] = useState(() => localStorage.getItem('appLang') || 'en');

  const t = lang === 'en' ? en : ar;
  const isRtl = lang === 'ar';

  const phoneNumber = "971503214077";

  useEffect(() => {
    localStorage.setItem('appLang', lang);
    document.documentElement.dir = isRtl ? 'rtl' : 'ltr';
    document.documentElement.lang = lang;
  }, [lang, isRtl]);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = isMobileMenuOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [isMobileMenuOpen]);

  const toggleLanguage = () => {
    setLang((prev) => (prev === 'en' ? 'ar' : 'en'));
    setIsMobileMenuOpen(false);
  };

  const navLinks = [
    { name: t.home, path: "/" },
    { name: t.about, path: "/about-edara" },
    { name: t.launches, path: "/services-edara" },
  ];

  return (
    <>
      <nav
        dir={isRtl ? 'rtl' : 'ltr'}
        className={`fixed top-0 left-0 w-full z-[100] transition-all duration-500 ease-out px-5 sm:px-8 md:px-16 ${
          isScrolled
            ? 'bg-[#050505]/95 backdrop-blur-md py-4 border-b border-white/10 shadow-lg'
            : 'bg-transparent py-6 md:py-8'
        }`}
      >
        <div className="max-w-[1800px] mx-auto flex justify-between items-center">
          {/* --- اللوجو --- */}
          <Link
            to="/"
            onClick={() => setIsMobileMenuOpen(false)}
            className="flex items-center gap-4 no-underline"
          >
            <div className="text-white cursor-pointer group text-center">
              <h1 className="text-xl sm:text-2xl font-serif font-bold tracking-[-0.03em] leading-none mb-1 uppercase group-hover:text-amber-400 transition-colors">
                {t.company}
              </h1>
              <p
                className={`text-[8px] font-light text-amber-400/90 uppercase ${
                  isRtl ? 'tracking-[0.14em]' : 'tracking-[0.42em]'
                }`}
              >
                {t.cuntrue}
              </p>
            </div>
          </Link>

          {/* --- روابط الديسكتوب --- */}
          <div className="hidden lg:flex items-center gap-10 text-[11px] font-bold uppercase tracking-[0.25em] text-white/80">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className="hover:text-amber-400 transition-all duration-300 relative group no-underline"
              >
                {link.name}
                <span className="absolute -bottom-1 left-0 w-0 h-[1px] bg-amber-400 transition-all duration-300 group-hover:w-full" />
              </Link>
            ))}
          </div>

          {/* --- الأدوات والزر --- */}
          <div className="flex items-center gap-3 sm:gap-4 md:gap-8">
            <div className="hidden xl:flex items-center gap-8 text-white uppercase font-bold tracking-[0.15em] text-[10px]">
              <button
                type="button"
                onClick={toggleLanguage}
                className="text-[10px] font-bold border border-amber-500/45 text-amber-400 px-3.5 py-2 rounded-full uppercase tracking-widest bg-amber-500/5 hover:bg-amber-500/15 transition-colors cursor-pointer"
              >
                {t.langName}
              </button>

              <div
                className={`flex items-center gap-8 border-white/20 ${
                  isRtl ? 'border-r pr-8' : 'border-l pl-8'
                }`}
              >
                <a
                  href={`tel:+${phoneNumber}`}
                  className="hover:text-amber-400 transition-colors flex items-center gap-2 no-underline"
                >
                  <Phone size={14} /> {t.callUs}
                </a>
                <a
                  href={`https://wa.me/${phoneNumber}`}
                  target="_blank"
                  rel="noreferrer"
                  className="hover:text-amber-400 transition-colors flex items-center gap-2 no-underline"
                >
                  <MessageCircle size={14} /> {t.whatsapp}
                </a>
              </div>
            </div>

            <button
              type="button"
              onClick={() => setIsModalOpen(true)}
              className="hidden sm:block relative overflow-hidden group border border-amber-500/45 px-7 py-3 text-[10px] font-bold uppercase tracking-widest text-white transition-all duration-500 hover:border-amber-400 cursor-pointer"
            >
              <span className="relative z-10 group-hover:text-black transition-colors duration-500">
                {t.register}
              </span>
              <span className="absolute inset-0 bg-amber-400 translate-y-full group-hover:translate-y-0 transition-transform duration-500 ease-out" />
            </button>

            <button
              type="button"
              aria-label={isMobileMenuOpen ? 'Close menu' : 'Open menu'}
              className="lg:hidden text-white hover:text-amber-400 transition-colors p-1.5 rounded-sm border border-white/10 bg-white/[0.03] cursor-pointer"
              onClick={() => setIsMobileMenuOpen((prev) => !prev)}
            >
              {isMobileMenuOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>
      </nav>

      {/* --- منيو الموبايل بأسلوب Drawer نظيف ومتوازن --- */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <div
            dir={isRtl ? 'rtl' : 'ltr'}
            className="lg:hidden fixed inset-0 z-[120] flex justify-end"
          >
            {/* طبقة تعتيم خلفية قابلة للضغط للإغلاق */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.25 }}
              onClick={() => setIsMobileMenuOpen(false)}
              className="fixed inset-0 bg-black/75 backdrop-blur-sm"
            />

            {/* لوحة المنيو الجانبية */}
            <motion.aside
              initial={{ x: isRtl ? '-100%' : '100%' }}
              animate={{ x: 0 }}
              exit={{ x: isRtl ? '-100%' : '100%' }}
              transition={{ type: 'tween', duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              className="relative z-10 w-[86%] max-w-[360px] h-[100svh] bg-[#080808] border-s border-amber-500/20 flex flex-col justify-between p-6 overflow-y-auto shadow-2xl"
            >
              <div>
                {/* رأس المنيو */}
                <div className="flex items-center justify-between pb-5 border-b border-white/10">
                  <div>
                    <p className="text-lg font-serif font-bold text-white leading-none">
                      {t.company}
                    </p>
                    <p className="text-[9px] text-amber-400/90 uppercase tracking-widest mt-1">
                      {t.cuntrue}
                    </p>
                  </div>

                  <button
                    type="button"
                    aria-label="Close menu"
                    onClick={() => setIsMobileMenuOpen(false)}
                    className="w-9 h-9 rounded-full border border-white/15 bg-white/[0.04] hover:border-amber-400/50 hover:text-amber-400 flex items-center justify-center text-white transition-colors cursor-pointer"
                  >
                    <X size={18} />
                  </button>
                </div>

                {/* روابط التنقل */}
                <div className="mt-6 flex flex-col gap-2">
                  {navLinks.map((link) => (
                    <Link
                      key={link.path}
                      to={link.path}
                      onClick={() => setIsMobileMenuOpen(false)}
                      className="flex items-center justify-between py-3.5 px-3 rounded-sm text-white/90 hover:text-amber-400 hover:bg-white/[0.03] border-b border-white/[0.06] transition-all no-underline"
                    >
                      <span className="text-base font-medium">
                        {link.name}
                      </span>
                      {isRtl ? (
                        <ArrowUpLeft size={16} className="text-amber-400/75" />
                      ) : (
                        <ArrowUpRight size={16} className="text-amber-400/75" />
                      )}
                    </Link>
                  ))}
                </div>
              </div>

              {/* الجزء السفلي: تسجيل الاهتمام + اللغة + التواصل */}
              <div className="pt-6 space-y-4">
                <button
                  type="button"
                  onClick={() => {
                    setIsModalOpen(true);
                    setIsMobileMenuOpen(false);
                  }}
                  className="w-full bg-[#C4A477] hover:bg-[#E0C59C] text-[#11100D] py-3.5 px-4 text-[10px] font-bold uppercase tracking-[0.2em] rounded-sm shadow-lg transition-colors cursor-pointer"
                >
                  {t.register}
                </button>

                <div className="flex items-center justify-between gap-2.5 pt-1">
                  <button
                    type="button"
                    onClick={toggleLanguage}
                    className="flex-1 text-[10px] font-bold border border-amber-500/40 text-amber-400 px-3.5 py-2.5 rounded-full uppercase tracking-widest bg-amber-500/10 hover:bg-amber-500/20 transition-colors cursor-pointer"
                  >
                    {t.langName}
                  </button>

                  <a
                    href={`tel:+${phoneNumber}`}
                    aria-label={t.callUs || "Call"}
                    className="w-10 h-10 rounded-full border border-white/15 bg-white/[0.04] hover:border-amber-400/50 hover:text-amber-400 flex items-center justify-center text-white transition-colors shrink-0"
                  >
                    <Phone size={16} />
                  </a>

                  <a
                    href={`https://wa.me/${phoneNumber}`}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={t.whatsapp || "WhatsApp"}
                    className="w-10 h-10 rounded-full border border-white/15 bg-white/[0.04] hover:border-amber-400/50 hover:text-amber-400 flex items-center justify-center text-white transition-colors shrink-0"
                  >
                    <MessageCircle size={17} />
                  </a>
                </div>
              </div>
            </motion.aside>
          </div>
        )}
      </AnimatePresence>

      <RegisterModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
      />
    </>
  );
};

export default Navbar;