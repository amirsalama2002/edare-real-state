
import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

const Preloader = ({ duration = 3500, onFinish }) => {
  const [lang, setLang] = useState(
    () => localStorage.getItem("appLang") || "en"
  );

  const [visible, setVisible] = useState(true);
  const [progress, setProgress] = useState(0);

  const isRtl = lang === "ar";

  const ease = [0.22, 1, 0.36, 1];

  useEffect(() => {
    const updateLang = () => {
      setLang(localStorage.getItem("appLang") || "en");
    };

    window.addEventListener("storage", updateLang);

    const interval = setInterval(updateLang, 500);

    return () => {
      window.removeEventListener("storage", updateLang);
      clearInterval(interval);
    };
  }, []);

  useEffect(() => {
    const previousOverflow = document.body.style.overflow;

    document.body.style.overflow = "hidden";

    const start = Date.now();

    const timer = setInterval(() => {
      const elapsed = Date.now() - start;
      const value = Math.min((elapsed / duration) * 100, 100);

      setProgress(value);

      if (value >= 100) {
        clearInterval(timer);

        setTimeout(() => {
          setVisible(false);
        }, 400);
      }
    }, 30);

    return () => {
      clearInterval(timer);
      document.body.style.overflow = previousOverflow;
    };
  }, [duration]);

  const content = {
    en: {
      location: "AJMAN · UNITED ARAB EMIRATES",
      tagline: "AJMAN REAL ESTATE. AND BEYOND.",
      loading: "LOADING EXPERIENCE",
      footer: "LUXURY LIVING · SMART INVESTMENT",
    },
    ar: {
      location: "عجمان · الإمارات العربية المتحدة",
      tagline: "عالم من العقارات والاستثمار",
      loading: "جاري تحميل التجربة",
      footer: "حياة فاخرة · استثمار ذكي",
    },
  };

  const t = content[isRtl ? "ar" : "en"];

  return (
    <AnimatePresence
      onExitComplete={() => onFinish?.()}
    >
      {visible && (
        <motion.div
          key="edara-preloader"
          dir={isRtl ? "rtl" : "ltr"}
          className="fixed inset-0 z-[99999] overflow-hidden bg-[#080705] text-white"
        >

          {/* BACKGROUND IMAGE */}

          <motion.div
            className="absolute inset-0"
            initial={{ scale: 1.15 }}
            animate={{ scale: 1 }}
            transition={{
              duration: duration / 1000 + 2,
              ease: "linear",
            }}
            exit={{
              scale: 1.12,
              opacity: 0,
              transition: { duration: 0.8 },
            }}
            style={{
              backgroundImage:
                "url('/images/edara-splash.png')",
              backgroundSize: "cover",
              backgroundPosition: "center",
            }}
          />

          {/* DARK OVERLAY */}

          <div
            className="absolute inset-0"
            style={{
              background:
                "linear-gradient(90deg, rgba(0,0,0,.55), rgba(0,0,0,.35), rgba(0,0,0,.55))",
            }}
          />

          <div
            className="absolute inset-0"
            style={{
              background:
                "linear-gradient(0deg, rgba(0,0,0,.65), transparent 45%, rgba(0,0,0,.3))",
            }}
          />

          {/* GOLD LIGHT EFFECT */}

          <motion.div
            className="absolute inset-0 pointer-events-none"
            animate={{
              opacity: [0.15, 0.45, 0.15],
            }}
            transition={{
              duration: 4,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            style={{
              background:
                "radial-gradient(circle at 50% 45%, rgba(212,165,93,.2), transparent 50%)",
            }}
          />

          {/* GOLD LIGHT SWEEP */}

          <motion.div
            className="absolute top-0 bottom-0 w-[20%] pointer-events-none"
            initial={{ x: "-150%", opacity: 0 }}
            animate={{
              x: "600%",
              opacity: [0, 0.35, 0],
            }}
            transition={{
              duration: 3,
              delay: 0.8,
              ease: "easeInOut",
            }}
            style={{
              background:
                "linear-gradient(90deg, transparent, rgba(226,183,112,.12), transparent)",
              transform: "skewX(-20deg)",
            }}
          />

          {/* MAIN CONTENT */}

          <motion.div
            className="absolute inset-0 z-10 flex flex-col items-center justify-center px-5 text-center"
            exit={{
              opacity: 0,
              scale: 0.96,
              transition: { duration: 0.55 },
            }}
          >

            {/* LOCATION */}

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, ease }}
              className="flex items-center gap-4 mb-9"
            >
              <span className="w-10 h-px bg-[#C7A16B]" />

              <span className="text-[9px] sm:text-[11px] tracking-[0.35em] text-[#D5B681]">
                {t.location}
              </span>

              <span className="w-10 h-px bg-[#C7A16B]" />
            </motion.div>

            {/* BRAND ICON */}

            <motion.div
              initial={{ opacity: 0, y: -35, scale: 0.8 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{
                delay: 0.2,
                duration: 1.2,
                ease,
              }}
              className="mb-3"
            >
              <svg
                width="90"
                height="75"
                viewBox="0 0 90 75"
                fill="none"
              >
                <motion.path
                  d="M12 65 V39 L30 22 V65 M30 65 V10 L48 0 V65 M48 65 V29 L65 13 V65 M65 65 V40 L78 28 V65"
                  stroke="#D9B477"
                  strokeWidth="1.5"
                  initial={{ pathLength: 0 }}
                  animate={{ pathLength: 1 }}
                  transition={{
                    duration: 1.8,
                    ease,
                  }}
                />

                <motion.path
                  d="M4 68 H84"
                  stroke="#D9B477"
                  strokeWidth="1"
                  initial={{ pathLength: 0 }}
                  animate={{ pathLength: 1 }}
                  transition={{
                    delay: 0.8,
                    duration: 1,
                  }}
                />
              </svg>
            </motion.div>

            {/* BRAND NAME */}

            <div className="overflow-hidden py-2">
              <motion.h1
                initial={{ opacity: 0, y: 70 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  delay: 0.4,
                  duration: 1.3,
                  ease,
                }}
                className="text-6xl sm:text-8xl md:text-9xl font-serif font-medium tracking-[0.16em] text-[#E8D0A6]"
                style={{
                  textShadow: "0 4px 35px rgba(205,160,91,.25)",
                }}
              >
                {isRtl ? "إدارة" : "EDARA"}
              </motion.h1>
            </div>

            {/* GOLD DIVIDER */}

            <div className="relative w-56 sm:w-80 h-px bg-white/20 mt-7 mb-7 overflow-hidden">
              <motion.div
                className="absolute inset-y-0 left-0 bg-gradient-to-r from-transparent via-[#E7C38A] to-transparent"
                initial={{ width: "0%" }}
                animate={{ width: "100%" }}
                transition={{
                  delay: 0.8,
                  duration: 1.4,
                  ease,
                }}
              />
            </div>

            {/* TAGLINE */}

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                delay: 1,
                duration: 1.2,
                ease,
              }}
              className={`text-[10px] sm:text-sm text-[#E8D5B5]/90 font-light ${
                isRtl
                  ? "tracking-[0.12em]"
                  : "tracking-[0.3em]"
              }`}
            >
              {t.tagline}
            </motion.p>

            {/* LOADING */}

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1.3 }}
              className="w-[230px] sm:w-[320px] mt-16"
            >
              <div className="flex justify-between items-center mb-3">
                <span className="text-[8px] sm:text-[9px] tracking-[0.25em] text-white/60">
                  {t.loading}
                </span>

                <span className="text-[10px] text-[#D9B477] tabular-nums">
                  {Math.round(progress)}%
                </span>
              </div>

              <div className="w-full h-[2px] bg-white/20 overflow-hidden">
                <motion.div
                  className="h-full bg-[#D9B477]"
                  style={{
                    width: `${progress}%`,
                    boxShadow: "0 0 12px #D9B477",
                  }}
                />
              </div>
            </motion.div>

          </motion.div>

          {/* BOTTOM FOOTER */}

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.5 }}
            className="absolute bottom-7 left-0 right-0 z-10 flex justify-center"
          >
            <span className="text-[8px] sm:text-[9px] tracking-[0.3em] text-white/40">
              {t.footer}
            </span>
          </motion.div>

          {/* CINEMATIC EXIT */}

          <motion.div
            className="absolute inset-0 z-20 bg-[#080705] pointer-events-none"
            initial={{ y: "100%" }}
            animate={{ y: "100%" }}
            exit={{
              y: "0%",
              transition: {
                duration: 0.85,
                ease,
              },
            }}
          />

        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default Preloader;
