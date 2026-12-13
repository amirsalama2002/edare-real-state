import React, { useState, useEffect, useRef, lazy, Suspense } from "react";
import {
  MessageCircle,
  Phone,
  Mail,
  FileText,
  ArrowUpRight,
  ChevronDown,
  MoveUpRight
} from "lucide-react";

import { motion, useReducedMotion } from "framer-motion";
import en from "../i18n/en.json";
import ar from "../i18n/ar.json";
import { Link } from "react-router-dom";

const RegisterModal = lazy(() => import("../components/RegisterModal"));

const Hero = () => {
  const [lang, setLang] = useState(
    () => localStorage.getItem("appLang") || "en"
  );

  const [isModalOpen, setIsModalOpen] = useState(false);
  const videoRef = useRef(null);
  const shouldReduceMotion = useReducedMotion();

  const isRtl = lang === "ar";

  const contactInfo = {
    phone: "971503214077",
    email: "hamirsalama@gmail.com",
    whatsapp: "971503214077",
    brochureUrl:
      "https://www.canva.com/design/DAHDPab7z54/pYlLaPiz83tdI7Nd0asQFQ/view?utm_content=DAHDPab7z54&utm_campaign=designshare&utm_medium=link2&utm_source=uniquelinks&utlId=hc090355155#9"
  };

  const t = lang === "en" ? en : ar;

  useEffect(() => {
    const updateLang = () => {
      const currentLang = localStorage.getItem("appLang") || "en";
      setLang((prev) => (prev !== currentLang ? currentLang : prev));
    };

    window.addEventListener("storage", updateLang);

    const interval = setInterval(updateLang, 500);

    if (videoRef.current) {
      videoRef.current.play().catch(() => {});
    }

    return () => {
      window.removeEventListener("storage", updateLang);
      clearInterval(interval);
    };
  }, []);

  const ease = [0.22, 1, 0.36, 1];

  const fadeUp = {
    hidden: { opacity: 0, y: 28 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 1.0, ease }
    }
  };

  const scrollDown = () => {
    window.scrollTo({
      top: window.innerHeight,
      behavior: "smooth"
    });
  };

  return (
    <section
      dir={isRtl ? "rtl" : "ltr"}
      aria-label={isRtl ? "القسم الرئيسي" : "Hero Section"}
      className="relative w-full min-h-[100svh] flex items-center overflow-hidden bg-[#080908] text-white"
    >
      {/* ================= BACKGROUND VIDEO ================= */}
      <div aria-hidden="true" className="absolute inset-0 overflow-hidden">
        <motion.video
          ref={videoRef}
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
          initial={{ scale: shouldReduceMotion ? 1 : 1.1 }}
          animate={{ scale: 1 }}
          transition={{
            duration: 8,
            ease: "easeOut"
          }}
          className="absolute inset-0 w-full h-full object-cover"
        >
          <source src="/hero-video.mp4" type="video/mp4" />
        </motion.video>

        {/* Cinematic dark overlay */}
        <div className="absolute inset-0 bg-black/40 sm:bg-black/35" />

        <div
          className="absolute inset-0"
          style={{
            background: isRtl
              ? "linear-gradient(270deg, rgba(0,0,0,.86) 0%, rgba(0,0,0,.55) 52%, rgba(0,0,0,.18) 100%)"
              : "linear-gradient(90deg, rgba(0,0,0,.86) 0%, rgba(0,0,0,.55) 52%, rgba(0,0,0,.18) 100%)"
          }}
        />

        <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-black/45" />

        {/* Golden ambient lighting */}
        <motion.div
          animate={
            shouldReduceMotion
              ? {}
              : { opacity: [0.12, 0.28, 0.12] }
          }
          transition={{
            duration: 6,
            repeat: Infinity,
            ease: "easeInOut"
          }}
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              "radial-gradient(ellipse at 65% 45%, rgba(191,155,104,.18), transparent 55%)"
          }}
        />
      </div>

      {/* ================= ARCHITECTURAL DETAILS ================= */}
      <div aria-hidden="true" className="absolute inset-0 pointer-events-none z-[1]">
        <div className="hidden sm:block absolute top-0 bottom-0 left-[8%] border-l border-white/[0.07]" />
        <div className="hidden sm:block absolute top-0 bottom-0 right-[8%] border-l border-white/[0.07]" />
        <div className="hidden sm:block absolute top-[15%] left-[8%] right-[8%] h-px bg-white/[0.06]" />
        <div className="hidden sm:block absolute bottom-[14%] left-[8%] right-[8%] h-px bg-white/[0.06]" />
      </div>

      {/* ================= HERO CONTENT ================= */}
      <div
        className={`relative z-10 w-full max-w-[1600px] mx-auto pt-24 pb-24 sm:py-28 px-5 sm:px-12 lg:px-24 ${
          isRtl ? "text-right" : "text-left"
        }`}
      >
        {/* Eyebrow */}
        <motion.div
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          className="flex items-center gap-3 sm:gap-4 mb-4 sm:mb-7 md:mb-9"
        >
          <span aria-hidden="true" className="w-7 sm:w-10 md:w-16 h-px bg-[#C9A878]" />

          <span
            className={`text-[#D5BB94] text-[9px] sm:text-[10px] md:text-[11px] font-semibold uppercase ${
              isRtl ? "tracking-[0.14em]" : "tracking-[0.26em] sm:tracking-[0.32em]"
            }`}
          >
            {t.heroSubtitle}
          </span>
        </motion.div>

        {/* Main heading */}
        <div className="overflow-hidden">
          <motion.h1
            initial={{ y: shouldReduceMotion ? 0 : 65 }}
            animate={{ y: 0 }}
            transition={{
              duration: 1.2,
              delay: 0.15,
              ease
            }}
            className={`font-serif font-normal text-[clamp(2.35rem,7.8vw,8.5rem)] max-w-[1000px] mb-5 sm:mb-8 md:mb-10 ${
              isRtl
                ? "leading-[1.12] tracking-[-0.015em]"
                : "leading-[0.98] sm:leading-[0.92] tracking-[-0.03em] sm:tracking-[-0.055em]"
            }`}
          >
            <span className="block text-[#F5F1E9]">
              {t.heroTitlePart1}
            </span>

            <span className="block italic font-light text-[#C9B69B] mt-1 sm:mt-2">
              {t.heroTitlePart2}
            </span>
          </motion.h1>
        </div>

        {/* Description */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            delay: 0.45,
            duration: 0.95,
            ease
          }}
          className="flex items-start sm:items-center gap-3 sm:gap-4 mb-6 sm:mb-10"
        >
          <div aria-hidden="true" className="w-0.5 sm:w-1 h-9 sm:h-10 bg-[#C9A878] shrink-0 mt-0.5 sm:mt-0" />

          <p className="text-white/75 text-xs sm:text-sm font-light tracking-normal max-w-md leading-6 sm:leading-7">
            {isRtl
              ? "اكتشف فرصاً عقارية استثنائية تجمع بين الفخامة والقيمة الاستثمارية."
              : "Discover exceptional properties and investment opportunities designed around your future."}
          </p>
        </motion.div>

        {/* CTA BUTTONS */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            delay: 0.65,
            duration: 0.95,
            ease
          }}
          className="flex flex-col sm:flex-row gap-3 sm:gap-4 max-w-sm sm:max-w-none"
        >
          <Link
            to="/properties/ajman"
            className="group relative min-h-[50px] sm:min-h-[58px] px-6 sm:px-9 flex items-center justify-between sm:justify-center gap-6 sm:gap-8 bg-[#C4A477] text-[#11100D] overflow-hidden transition-all duration-500 hover:bg-[#E0C59C] no-underline"
          >
            <span
              className={`relative z-10 text-[10px] sm:text-[9px] font-bold uppercase ${
                isRtl ? "tracking-[0.08em]" : "tracking-[0.2em] sm:tracking-[0.22em]"
              }`}
            >
              {t.exploreBtn}
            </span>

            <ArrowUpRight
              size={17}
              aria-hidden="true"
              className={`relative z-10 transition-transform duration-500 group-hover:-translate-y-1 ${
                isRtl ? "rotate-180" : ""
              }`}
            />
          </Link>

          <button
            type="button"
            onClick={() => setIsModalOpen(true)}
            className="group min-h-[50px] sm:min-h-[58px] px-6 sm:px-9 flex items-center justify-between sm:justify-center gap-6 sm:gap-8 border border-white/30 bg-white/[0.06] backdrop-blur-md text-white transition-all duration-500 hover:bg-white hover:text-black cursor-pointer"
          >
            <span
              className={`text-[10px] sm:text-[9px] font-bold uppercase ${
                isRtl ? "tracking-[0.08em]" : "tracking-[0.2em] sm:tracking-[0.22em]"
              }`}
            >
              {t.contactBtn}
            </span>

            <MoveUpRight
              size={16}
              aria-hidden="true"
              className={`transition-transform duration-500 group-hover:translate-x-1 group-hover:-translate-y-1 ${
                isRtl ? "rotate-180" : ""
              }`}
            />
          </button>
        </motion.div>
      </div>

      {/* ================= SIDE CONTACT BUTTONS ================= */}
      <aside
        aria-label={isRtl ? "التواصل السريع" : "Quick Contact"}
        className={`hidden md:flex fixed top-1/2 -translate-y-1/2 z-40 flex-col gap-3 ${
          isRtl ? "left-7" : "right-7"
        }`}
      >
        <FloatingButton
          icon={<Phone size={17} aria-hidden="true" />}
          label={t.callUs}
          href={`tel:+${contactInfo.phone}`}
        />

        <FloatingButton
          icon={<MessageCircle size={19} aria-hidden="true" />}
          label={t.whatsapp}
          href={`https://wa.me/${contactInfo.whatsapp}`}
          external
        />

        <FloatingButton
          icon={<Mail size={17} aria-hidden="true" />}
          label={t.emailUs}
          href={`mailto:${contactInfo.email}`}
        />

        <FloatingButton
          icon={<FileText size={17} aria-hidden="true" />}
          label={t.brochure}
          href={contactInfo.brochureUrl}
          external
        />
      </aside>

      {/* ================= MOBILE CONTACT BAR ================= */}
      <div
        aria-label={isRtl ? "التواصل السريع" : "Quick Contact"}
        className="md:hidden absolute bottom-5 left-1/2 -translate-x-1/2 z-40 flex items-center gap-3"
      >
        <MobileButton
          icon={<Phone size={17} aria-hidden="true" />}
          href={`tel:+${contactInfo.phone}`}
          label={t.callUs || "Call"}
        />

        <MobileButton
          icon={<MessageCircle size={18} aria-hidden="true" />}
          href={`https://wa.me/${contactInfo.whatsapp}`}
          label={t.whatsapp || "WhatsApp"}
          external
        />

        <MobileButton
          icon={<Mail size={17} aria-hidden="true" />}
          href={`mailto:${contactInfo.email}`}
          label={t.emailUs || "Email"}
        />
      </div>

      {/* ================= BOTTOM INFORMATION ================= */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.3, duration: 1 }}
        className="absolute bottom-9 left-0 right-0 px-8 md:px-24 z-10 hidden md:flex justify-between items-end pointer-events-none"
      >
        <div className="flex flex-col gap-2">
          <span className="text-[8px] tracking-[0.35em] text-white/40 uppercase">
            {isRtl ? "الموقع" : "LOCATION"}
          </span>

          <span className="text-[10px] tracking-[0.2em] text-white/80">
            AJMAN, UNITED ARAB EMIRATES
          </span>
        </div>

        <button
          type="button"
          onClick={scrollDown}
          aria-label={isRtl ? "اكتشف المزيد" : "Scroll to discover"}
          className="pointer-events-auto flex flex-col items-center gap-3 text-white/60 hover:text-[#D5B681] transition-colors cursor-pointer"
        >
          <span className="text-[8px] tracking-[0.3em] uppercase">
            {isRtl ? "اكتشف المزيد" : "SCROLL TO DISCOVER"}
          </span>

          <motion.div
            animate={
              shouldReduceMotion ? {} : { y: [0, 8, 0] }
            }
            transition={{
              duration: 2,
              repeat: Infinity
            }}
          >
            <ChevronDown size={19} strokeWidth={1} aria-hidden="true" />
          </motion.div>
        </button>

        <div className="flex flex-col gap-2 text-right">
          <span className="text-[8px] tracking-[0.35em] text-white/40 uppercase">
            ESTATE & INVESTMENT
          </span>

          <span className="text-[10px] tracking-[0.2em] text-white/80">
            EDARA REAL ESTATE
          </span>
        </div>
      </motion.div>

      {/* ================= MODAL ================= */}
      {isModalOpen && (
        <Suspense fallback={null}>
          <RegisterModal
            isOpen={isModalOpen}
            onClose={() => setIsModalOpen(false)}
          />
        </Suspense>
      )}
    </section>
  );
};

/* ================= FLOATING BUTTON ================= */

const FloatingButton = ({ icon, label, href, external }) => (
  <a
    href={href}
    target={external ? "_blank" : undefined}
    rel={external ? "noopener noreferrer" : undefined}
    aria-label={label}
    className="group relative flex items-center justify-center no-underline"
  >
    <span className="absolute right-[75px] px-4 py-2 bg-[#C4A477] text-[#111] text-[9px] font-bold uppercase tracking-widest whitespace-nowrap opacity-0 translate-x-3 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300 pointer-events-none">
      {label}
    </span>

    <div className="w-[52px] h-[52px] rounded-full border border-white/20 bg-black/30 backdrop-blur-xl flex items-center justify-center text-white/80 transition-all duration-500 group-hover:bg-[#C4A477] group-hover:text-black group-hover:border-[#C4A477] group-hover:scale-110">
      {icon}
    </div>
  </a>
);

/* ================= MOBILE BUTTON ================= */

const MobileButton = ({ icon, href, label, external }) => (
  <a
    href={href}
    target={external ? "_blank" : undefined}
    rel={external ? "noopener noreferrer" : undefined}
    aria-label={label}
    className="w-11 h-11 rounded-full flex items-center justify-center bg-black/65 backdrop-blur-xl border border-amber-500/30 text-white active:scale-95 transition-transform"
  >
    {icon}
  </a>
);

export default Hero;