import React, { useState, useEffect, lazy, Suspense } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  Facebook,
  Instagram,
  Twitter,
  Linkedin,
  ArrowUpRight,
  Mail,
  MapPin,
  Phone,
} from 'lucide-react';
import en from '../i18n/en.json';
import ar from '../i18n/ar.json';

const RegisterModal = lazy(() => import('./RegisterModal'));

const WEB3FORMS_ACCESS_KEY = '427a63d8-28bd-422e-a814-7323aa64496a';
const CONTACT_EMAIL = 'info@edara.com';

const Footer = () => {
  const [lang, setLang] = useState(() => localStorage.getItem('appLang') || 'en');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [email, setEmail] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [statusMessage, setStatusMessage] = useState(null); // { type: 'success' | 'error', text: string }

  useEffect(() => {
    const updateLang = () => {
      const currentLang = localStorage.getItem('appLang') || 'en';
      setLang((prev) => (prev !== currentLang ? currentLang : prev));
    };

    window.addEventListener('storage', updateLang);
    const interval = setInterval(updateLang, 500);

    return () => {
      clearInterval(interval);
      window.removeEventListener('storage', updateLang);
    };
  }, []);

  const t = lang === 'en' ? en : ar;
  const isRtl = lang === 'ar';

  const handleSubscribe = async (e) => {
    e.preventDefault();
    const trimmedEmail = email.trim();
    if (!trimmedEmail || submitting) return;

    setSubmitting(true);
    setStatusMessage(null);

    try {
      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          access_key: WEB3FORMS_ACCESS_KEY,
          subject: `New Newsletter Subscriber - ${t.company}`,
          from_name: t.company,
          email: trimmedEmail,
          message: `Newsletter subscription request from: ${trimmedEmail}`,
        }),
      });

      const data = await response.json();

      if (data.success) {
        setStatusMessage({
          type: 'success',
          text: isRtl
            ? 'تم تسجيل بريدك الإلكتروني بنجاح في النشرة الإخبارية.'
            : 'Thank you for subscribing to our newsletter.',
        });
        setEmail('');
      } else {
        throw new Error(data.message || 'Subscription failed');
      }
    } catch {
      setStatusMessage({
        type: 'error',
        text: isRtl
          ? 'تعذر إرسال البريد الإلكتروني حالياً، يرجى المحاولة مرة أخرى.'
          : 'Unable to subscribe right now. Please try again.',
      });
    } finally {
      setSubmitting(false);
    }
  };

  const socialLinks = [
    {
      name: 'Facebook',
      href: 'https://www.facebook.com/profile.php?id=100048830977348',
      icon: <Facebook size={17} aria-hidden="true" />,
    },
    {
      name: 'Instagram',
      href: 'https://www.instagram.com/amir_salama_hassan?igsh=enNyNGR5a3llenU1',
      icon: <Instagram size={17} aria-hidden="true" />,
    },
    {
      name: 'Twitter',
      href: 'https://x.com/amirsalama85567?s=11',
      icon: <Twitter size={17} aria-hidden="true" />,
    },
    {
      name: 'LinkedIn',
      href: 'https://www.linkedin.com/in/amir-hassan-2b5084324/',
      icon: <Linkedin size={17} aria-hidden="true" />,
    },
  ];

  const discoverLinks = [
    { name: t.home, path: '/' },
    { name: isRtl ? 'من نحن' : 'About Us', path: '/about-edara' },
    { name: isRtl ? 'خدماتنا' : 'Services', path: '/services-edara' },
  ];

  return (
    <footer
      className="bg-[#070707] text-white pt-20 pb-12 border-t border-white/10"
      dir={isRtl ? 'rtl' : 'ltr'}
    >
      <div className="max-w-[1600px] mx-auto px-6 md:px-16">
        {/* الجزء العلوي: دعوة للعمل (CTA) */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center pb-16 mb-16 border-b border-white/10 gap-8">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 'some' }}
            transition={{ duration: 0.7 }}
            className="text-4xl sm:text-6xl md:text-7xl font-serif leading-tight"
          >
            {isRtl ? 'لنصنع مستقبلك' : 'Let’s Build'} <br />
            <span className="text-amber-400 italic">
              {isRtl ? 'معاً' : 'Your Legacy'}
            </span>
          </motion.h2>

          <motion.button
            type="button"
            onClick={() => setIsModalOpen(true)}
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 'some' }}
            transition={{ duration: 0.6 }}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className={`group relative overflow-hidden bg-amber-500 text-black hover:bg-amber-400 px-8 py-4 rounded-sm transition-all duration-300 cursor-pointer shrink-0 ${
              isRtl ? 'tracking-[0.12em]' : 'tracking-[0.28em]'
            }`}
          >
            <div className="relative z-10 flex items-center justify-center gap-2.5">
              <span className="text-[10px] font-black uppercase">
                {t.register}
              </span>
              <ArrowUpRight
                size={15}
                aria-hidden="true"
                className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              />
            </div>
          </motion.button>
        </div>

        {/* الأعمدة الأربعة */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-14 mb-16">
          {/* نبذة وسوشيال ميديا */}
          <div className={isRtl ? 'text-right' : 'text-left'}>
            <h3 className="text-2xl font-serif text-white mb-4">{t.company}</h3>
            <p className="text-gray-300 text-sm leading-relaxed font-light">
              {isRtl
                ? 'الريادة في خلق مجتمعات سكنية وتجارية تتجاوز التوقعات في عجمان، حيث تجتمع الفخامة بالاستثمار المدروس.'
                : 'Leaders in creating residential and commercial communities in Ajman that exceed expectations, where luxury meets smart investment.'}
            </p>

            <div className="flex items-center gap-3 mt-7">
              {socialLinks.map((social) => (
                <a
                  key={social.name}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.name}
                  className="w-9 h-9 rounded-sm border border-white/10 bg-[#0d0d0d] hover:border-amber-500/45 hover:text-amber-400 text-gray-300 flex items-center justify-center transition-colors duration-300"
                >
                  {social.icon}
                </a>
              ))}
            </div>
          </div>

          {/* روابط التنقل */}
          <nav
            aria-label={isRtl ? 'روابط سريعة' : 'Discover Links'}
            className={isRtl ? 'text-right' : 'text-left'}
          >
            <h3
              className={`text-[10px] uppercase text-amber-400 mb-6 font-bold ${
                isRtl ? 'tracking-[0.14em]' : 'tracking-[0.32em]'
              }`}
            >
              {isRtl ? 'اكتشف' : 'Discover'}
            </h3>
            <ul className="space-y-3.5">
              {discoverLinks.map((item, i) => (
                <li key={i}>
                  <Link
                    to={item.path}
                    className={`text-gray-300 hover:text-amber-400 text-sm transition-all duration-300 inline-flex items-center gap-2 group ${
                      isRtl ? 'hover:translate-x-[-4px]' : 'hover:translate-x-[4px]'
                    }`}
                  >
                    <span
                      aria-hidden="true"
                      className="h-[1px] w-0 bg-amber-400 group-hover:w-4 transition-all duration-300 shrink-0"
                    />
                    <span className="text-sm font-light">{item.name}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* معلومات التواصل */}
          <div className={isRtl ? 'text-right' : 'text-left'}>
            <h3
              className={`text-[10px] uppercase text-amber-400 mb-6 font-bold ${
                isRtl ? 'tracking-[0.14em]' : 'tracking-[0.32em]'
              }`}
            >
              {isRtl ? 'اتصل بنا' : 'Contact'}
            </h3>
            <address className="not-italic">
              <ul className="space-y-4">
                <li className="flex items-center gap-3.5 text-gray-300 text-sm">
                  <MapPin size={16} aria-hidden="true" className="text-amber-400 shrink-0" />
                  <span>
                    {isRtl
                      ? 'عجمان، الإمارات العربية المتحدة'
                      : 'Ajman, United Arab Emirates'}
                  </span>
                </li>

                <li
                  className="flex items-center gap-3.5 text-gray-300 text-sm"
                  style={{ flexDirection: 'row' }}
                >
                  <Phone size={16} aria-hidden="true" className="text-amber-400 shrink-0" />
                  <a
                    href="tel:+97555888192"
                    dir="ltr"
                    className="hover:text-amber-400 transition-colors tracking-wider"
                  >
                    +971 55 588 9192
                  </a>
                </li>

                <li className="flex items-center gap-3.5 text-gray-300 text-sm">
                  <Mail size={16} aria-hidden="true" className="text-amber-400 shrink-0" />
                  <a
                    href={`mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(
                      isRtl ? 'استفسار عقاري - إدارا' : 'Real Estate Inquiry - EDARA'
                    )}`}
                    className="hover:text-amber-400 transition-colors"
                  >
                    {CONTACT_EMAIL}
                  </a>
                </li>
              </ul>
            </address>
          </div>

          {/* النشرة الإخبارية */}
          <div className={isRtl ? 'text-right' : 'text-left'}>
            <h3
              className={`text-[10px] uppercase text-amber-400 mb-6 font-bold ${
                isRtl ? 'tracking-[0.14em]' : 'tracking-[0.32em]'
              }`}
            >
              {isRtl ? 'النشرة الإخبارية' : 'Newsletter'}
            </h3>

            <form
              onSubmit={handleSubscribe}
              className="relative border-b border-white/20 focus-within:border-amber-400 pb-2.5 transition-colors"
            >
              <input
                type="email"
                required
                disabled={submitting}
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  if (statusMessage) setStatusMessage(null);
                }}
                aria-label={isRtl ? 'البريد الإلكتروني' : 'Your Email'}
                placeholder={isRtl ? 'البريد الإلكتروني' : 'Your Email'}
                className="bg-transparent w-full text-sm focus:outline-none text-white placeholder:text-gray-400 pe-8 disabled:opacity-60"
              />
              <button
                type="submit"
                disabled={submitting}
                aria-label={isRtl ? 'اشتراك في النشرة الإخبارية' : 'Subscribe to newsletter'}
                className={`absolute ${
                  isRtl ? 'left-0' : 'right-0'
                } top-0 text-amber-400 hover:text-white transition-colors cursor-pointer disabled:opacity-50`}
              >
                <ArrowUpRight size={18} aria-hidden="true" />
              </button>
            </form>

            {statusMessage && (
              <p
                role="status"
                className={`text-xs mt-3 ${
                  statusMessage.type === 'success' ? 'text-amber-400' : 'text-red-400'
                }`}
              >
                {statusMessage.text}
              </p>
            )}
          </div>
        </div>

        {/* الحقوق والروابط القانونية */}
        <div className="pt-8 border-t border-white/10 flex flex-col sm:flex-row justify-between items-center gap-4">
          <p className="text-xs text-gray-400">
            © 2026 {t.company}.{' '}
            {isRtl ? 'جميع الحقوق محفوظة.' : 'All Rights Reserved.'}
          </p>

          <div className="flex items-center gap-6">
            <Link
              to="/privacy-policy"
              className="text-xs text-gray-300 hover:text-amber-400 transition-colors"
            >
              {isRtl ? 'سياسة الخصوصية' : 'Privacy Policy'}
            </Link>
            <Link
              to="/terms"
              className="text-xs text-gray-300 hover:text-amber-400 transition-colors"
            >
              {isRtl ? 'الشروط والأحكام' : 'Terms & Conditions'}
            </Link>
          </div>
        </div>

        {/* العلامة الخلفية */}
        <div aria-hidden="true" className="mt-14 overflow-hidden pointer-events-none select-none">
          <span className="block text-[12vw] lg:text-[10vw] font-serif leading-none text-white/[0.03] text-center whitespace-nowrap uppercase">
            {isRtl ? t.company : 'EDARA PROPERTIES'}
          </span>
        </div>
      </div>

      {isModalOpen && (
        <Suspense fallback={null}>
          <RegisterModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
        </Suspense>
      )}
    </footer>
  );
};

export default Footer;