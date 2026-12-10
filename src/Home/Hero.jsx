
import React, { useState, useEffect, useRef } from "react";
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
import RegisterModal from "../components/RegisterModal";
import { Link } from "react-router-dom";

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
      setLang(localStorage.getItem("appLang") || "en");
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
    hidden: { opacity: 0, y: 35 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 1.1, ease }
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
      className="relative w-full h-[100svh] min-h-[650px] overflow-hidden bg-[#080908] text-white"
    >

      {/* ================= BACKGROUND VIDEO ================= */}

      <div className="absolute inset-0 overflow-hidden">

        <motion.video
          ref={videoRef}
          autoPlay
          muted
          loop
          playsInline
          initial={{ scale: shouldReduceMotion ? 1 : 1.12 }}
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

        <div className="absolute inset-0 bg-black/35" />

        <div
          className="absolute inset-0"
          style={{
            background: isRtl
              ? "linear-gradient(270deg, rgba(0,0,0,.82) 0%, rgba(0,0,0,.48) 45%, rgba(0,0,0,.12) 100%)"
              : "linear-gradient(90deg, rgba(0,0,0,.82) 0%, rgba(0,0,0,.48) 45%, rgba(0,0,0,.12) 100%)"
          }}
        />

        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-black/40" />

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

      <div className="absolute inset-0 pointer-events-none z-[1]">

        <div className="absolute top-0 bottom-0 left-[8%] border-l border-white/[0.07]" />

        <div className="absolute top-0 bottom-0 right-[8%] border-l border-white/[0.07]" />

        <div className="absolute top-[15%] left-[8%] right-[8%] h-px bg-white/[0.06]" />

        <div className="absolute bottom-[14%] left-[8%] right-[8%] h-px bg-white/[0.06]" />

      </div>

      {/* ================= HERO CONTENT ================= */}

      <div
        className={`absolute z-10 top-1/2 -translate-y-1/2 w-full max-w-[1600px] px-7 sm:px-12 lg:px-24 ${
          isRtl ? "right-0 text-right" : "left-0 text-left"
        }`}
      >

        {/* Eyebrow */}

        <motion.div
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          className="flex items-center gap-4 mb-7 md:mb-9"
        >

          <span className="w-10 md:w-16 h-px bg-[#C9A878]" />

          <span className="text-[#D5BB94] text-[9px] md:text-[11px] font-semibold tracking-[0.32em] uppercase">
            {t.heroSubtitle}
          </span>

        </motion.div>

        {/* Main heading */}

        <div className="overflow-hidden">

          <motion.h1
            initial={{ opacity: 0, y: 90 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 1.3,
              delay: 0.15,
              ease
            }}
            className="font-serif font-normal text-[clamp(3.5rem,8.5vw,8.5rem)] leading-[0.91] tracking-[-0.055em] max-w-[1000px] mb-8 md:mb-10"
          >

            <span className="block text-[#F5F1E9]">
              {t.heroTitlePart1}
            </span>

            <span className="block italic font-light text-[#C9B69B] mt-2">
              {t.heroTitlePart2}
            </span>

          </motion.h1>

        </div>

        {/* Description */}

        <motion.div
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            delay: 0.55,
            duration: 1,
            ease
          }}
          className={`flex items-center gap-4 mb-10 ${
            isRtl ? "justify-start" : "justify-start"
          }`}
        >

          <div className="w-1 h-10 bg-[#C9A878]" />

          <p className="text-white/65 text-xs md:text-sm font-light tracking-wide max-w-md leading-7">
            {isRtl
              ? "اكتشف فرصاً عقارية استثنائية تجمع بين الفخامة والقيمة الاستثمارية."
              : "Discover exceptional properties and investment opportunities designed around your future."}
          </p>

        </motion.div>

        {/* CTA BUTTONS */}

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            delay: 0.75,
            duration: 1,
            ease
          }}
          className="flex flex-col sm:flex-row gap-4"
        >

          <Link
            to="/properties/ajman"
            className="group relative min-h-[58px] px-9 flex items-center justify-center gap-8 bg-[#C4A477] text-[#11100D] overflow-hidden transition-all duration-500 hover:bg-[#E0C59C] no-underline"
          >

            <span className="relative z-10 text-[9px] font-bold tracking-[0.22em] uppercase">
              {t.exploreBtn}
            </span>

            <ArrowUpRight
              size={17}
              className={`relative z-10 transition-transform duration-500 group-hover:-translate-y-1 ${
                isRtl ? "rotate-180" : ""
              }`}
            />

          </Link>

          <button
            onClick={() => setIsModalOpen(true)}
            className="group min-h-[58px] px-9 flex items-center justify-center gap-8 border border-white/30 bg-white/[0.04] backdrop-blur-md text-white transition-all duration-500 hover:bg-white hover:text-black"
          >

            <span className="text-[9px] font-bold tracking-[0.22em] uppercase">
              {t.contactBtn}
            </span>

            <MoveUpRight
              size={16}
              className={`transition-transform duration-500 group-hover:translate-x-1 group-hover:-translate-y-1 ${
                isRtl ? "rotate-180" : ""
              }`}
            />

          </button>

        </motion.div>

      </div>

      {/* ================= SIDE CONTACT BUTTONS ================= */}

      <div
        className={`hidden md:flex fixed top-1/2 -translate-y-1/2 z-40 flex-col gap-3 ${
          isRtl ? "left-7" : "right-7"
        }`}
      >

        <FloatingButton
          icon={<Phone size={17} />}
          label={t.callUs}
          href={`tel:+${contactInfo.phone}`}
        />

        <FloatingButton
          icon={<MessageCircle size={19} />}
          label={t.whatsapp}
          href={`https://wa.me/${contactInfo.whatsapp}`}
          external
        />

        <FloatingButton
          icon={<Mail size={17} />}
          label={t.emailUs}
          href={`mailto:${contactInfo.email}`}
        />

        <FloatingButton
          icon={<FileText size={17} />}
          label={t.brochure}
          href={contactInfo.brochureUrl}
          external
        />

      </div>

      {/* ================= MOBILE CONTACT BAR ================= */}

      <div className="md:hidden absolute bottom-7 left-1/2 -translate-x-1/2 z-40 flex gap-3">

        <MobileButton
          icon={<Phone size={19} />}
          href={`tel:+${contactInfo.phone}`}
        />

        <MobileButton
          icon={<MessageCircle size={20} />}
          href={`https://wa.me/${contactInfo.whatsapp}`}
        />

        <MobileButton
          icon={<Mail size={19} />}
          href={`mailto:${contactInfo.email}`}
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
          onClick={scrollDown}
          className="pointer-events-auto flex flex-col items-center gap-3 text-white/60 hover:text-[#D5B681] transition-colors"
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
            <ChevronDown size={19} strokeWidth={1} />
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

      <RegisterModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
      />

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

const MobileButton = ({ icon, href }) => (
  <a
    href={href}
    className="w-12 h-12 rounded-full flex items-center justify-center bg-black/50 backdrop-blur-xl border border-white/20 text-white"
  >
    {icon}
  </a>
);

export default Hero;
