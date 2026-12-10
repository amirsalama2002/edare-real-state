import React, { useState, useEffect, useRef } from "react";
import { useTranslation } from "react-i18next";
import { Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import toast from "react-hot-toast";
import { X, ChevronDown, Search, Check } from "lucide-react";

const COUNTRIES = [
  { iso: "AE", nameEn: "United Arab Emirates", nameAr: "الإمارات العربية المتحدة", code: "+971" },
  { iso: "SA", nameEn: "Saudi Arabia", nameAr: "المملكة العربية السعودية", code: "+966" },
  { iso: "EG", nameEn: "Egypt", nameAr: "مصر", code: "+20" },
  { iso: "QA", nameEn: "Qatar", nameAr: "قطر", code: "+974" },
  { iso: "KW", nameEn: "Kuwait", nameAr: "الكويت", code: "+965" },
  { iso: "BH", nameEn: "Bahrain", nameAr: "البحرين", code: "+973" },
  { iso: "OM", nameEn: "Oman", nameAr: "عُمان", code: "+968" },
  { iso: "JO", nameEn: "Jordan", nameAr: "الأردن", code: "+962" },
  { iso: "LB", nameEn: "Lebanon", nameAr: "لبنان", code: "+961" },
  { iso: "GB", nameEn: "United Kingdom", nameAr: "المملكة المتحدة", code: "+44" },
  { iso: "US", nameEn: "United States", nameAr: "الولايات المتحدة", code: "+1" },
  { iso: "CA", nameEn: "Canada", nameAr: "كندا", code: "+1" },
  { iso: "DE", nameEn: "Germany", nameAr: "ألمانيا", code: "+49" },
  { iso: "FR", nameEn: "France", nameAr: "فرنسا", code: "+33" },
  { iso: "IN", nameEn: "India", nameAr: "الهند", code: "+91" },
  { iso: "PK", nameEn: "Pakistan", nameAr: "باكستان", code: "+92" },
];

export default function RegisterModal({ isOpen, onClose }) {
  const { t, i18n } = useTranslation();
  const isRTL = i18n.language === "ar";

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    countryCode: "+971",
    countryIso: "AE",
    keepUpdated: false,
  });
  const [loading, setLoading] = useState(false);
  const [submittedName, setSubmittedName] = useState(null);
  const [pickerOpen, setPickerOpen] = useState(false);
  const [countrySearch, setCountrySearch] = useState("");
  const pickerRef = useRef(null);

  const handleCloseModal = () => {
    setPickerOpen(false);
    setCountrySearch("");
    setSubmittedName(null);
    onClose();
  };

  useEffect(() => {
    if (!isOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (e) => {
      if (e.key === "Escape") {
        if (pickerOpen) setPickerOpen(false);
        else handleCloseModal();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, pickerOpen]);

  useEffect(() => {
    if (!pickerOpen) return;
    const handleClickOutside = (e) => {
      if (pickerRef.current && !pickerRef.current.contains(e.target)) {
        setPickerOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [pickerOpen]);

  const filteredCountries = COUNTRIES.filter((c) => {
    const q = countrySearch.trim().toLowerCase();
    if (!q) return true;
    return (
      c.nameEn.toLowerCase().includes(q) ||
      c.nameAr.toLowerCase().includes(q) ||
      c.iso.toLowerCase().includes(q) ||
      c.code.toLowerCase().includes(q)
    );
  });

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  const handleSelectCountry = (country) => {
    setFormData((prev) => ({
      ...prev,
      countryCode: country.code,
      countryIso: country.iso,
    }));
    setPickerOpen(false);
    setCountrySearch("");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const cleanedName = formData.name.trim();
      const payload = {
        name: cleanedName,
        email: formData.email,
        phone: `${formData.countryCode} ${formData.phone}`,
        keepUpdated: formData.keepUpdated ? "Yes" : "No",
        subject: `New Interest - ${t("company")}`,
        access_key: "427a63d8-28bd-422e-a814-7323aa64496a",
      };

      const res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      }).then((r) => r.json());

      if (res.success) {
        toast.success(t("success"));
        setSubmittedName(cleanedName);
        setFormData({
          name: "",
          email: "",
          phone: "",
          countryCode: "+971",
          countryIso: "AE",
          keepUpdated: false,
        });
      } else {
        throw new Error();
      }
    } catch {
      toast.error(t("error"));
    } finally {
      setLoading(false);
    }
  };

  const nextSteps = isRTL
    ? [
        { num: "01", text: "يتواصل معك مستشار عقاري متخصص خلال يوم عمل واحد." },
        { num: "02", text: "جلسة استشارية خاصة لتحديد أهدافك وميزانيتك والترشيحات المناسبة في عجمان." },
        { num: "03", text: "معاينة العقارات واختيار الوحدة المناسبة حضورياً أو عن بُعد." },
      ]
    : [
        { num: "01", text: "A property specialist contacts you within one working day." },
        { num: "02", text: "A private consultation: your goals, budget and shortlist." },
        { num: "03", text: "Viewings and unit selection, in person or remotely." },
      ];

  return (
    <AnimatePresence>
      {isOpen && (
        <div
          className="fixed inset-0 z-[999] flex items-center justify-center p-4 sm:p-6 overflow-y-auto"
          role="dialog"
          aria-modal="true"
        >
          {/* Overlay */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={handleCloseModal}
            className="fixed inset-0 bg-black/85 backdrop-blur-md"
          />

          {/* Modal Card */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 18 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 18 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            dir={isRTL ? "rtl" : "ltr"}
            className={`relative w-full max-w-[520px] max-h-[90vh] overflow-y-auto bg-[#0c0c0c] text-white p-7 sm:p-10 border border-white/15 ring-1 ring-amber-500/20 rounded-sm shadow-2xl my-auto ${
              isRTL ? "text-right" : "text-left"
            }`}
          >
            {submittedName !== null ? (
              /* Confirmation / Thank You State */
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3 }}
                className="space-y-6"
              >
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full border border-amber-500/45 bg-amber-500/10 text-amber-400 flex items-center justify-center shrink-0">
                    <Check size={22} />
                  </div>
                  <h2 className="text-2xl sm:text-3xl font-serif font-semibold text-white tracking-tight">
                    {isRTL
                      ? `شكراً لك، ${submittedName}.`
                      : `Thank you, ${submittedName}.`}
                  </h2>
                </div>

                <p className="text-gray-300 text-sm sm:text-base font-light leading-relaxed">
                  {isRTL
                    ? "تم استلام استفسارك بنجاح. إليك الخطوات التالية:"
                    : "Your enquiry has been received. Here is what happens next:"}
                </p>

                <div className="space-y-4 pt-1">
                  {nextSteps.map((step) => (
                    <div
                      key={step.num}
                      className="flex items-start gap-4 text-sm text-gray-200 font-light leading-relaxed"
                    >
                      <span
                        dir="ltr"
                        className="font-mono text-xs font-bold text-amber-400 mt-0.5 shrink-0"
                      >
                        {step.num}
                      </span>
                      <span>{step.text}</span>
                    </div>
                  ))}
                </div>

                <div className="pt-4">
                  <button
                    type="button"
                    onClick={handleCloseModal}
                    className={`w-full bg-amber-500 hover:bg-amber-400 text-black py-4 rounded-sm text-xs font-black uppercase transition-all duration-300 cursor-pointer shadow-lg ${
                      isRTL ? "tracking-[0.14em]" : "tracking-[0.28em]"
                    }`}
                  >
                    {isRTL ? "تم" : "DONE"}
                  </button>
                </div>
              </motion.div>
            ) : (
              /* Form State */
              <>
                {/* Header */}
                <div className="flex items-start justify-between gap-4 pb-6 mb-7 border-b border-white/10">
                  <div>
                    <h2 className="text-2xl sm:text-3xl font-serif font-semibold text-white tracking-tight">
                      {isRTL ? "تواصل معنا" : "Get in touch"}
                    </h2>
                    <p className="text-gray-300 text-sm font-light mt-1.5">
                      {isRTL
                        ? "أخبرنا بكيفية التواصل معك بخصوص عقارات عجمان."
                        : "Tell us how to reach you."}
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={handleCloseModal}
                    aria-label={isRTL ? "إغلاق النافذة" : "Close modal"}
                    className="w-10 h-10 rounded-full border border-white/15 bg-white/[0.03] hover:border-amber-400 hover:text-amber-400 text-gray-300 flex items-center justify-center transition-all duration-300 shrink-0 cursor-pointer"
                  >
                    <X size={18} />
                  </button>
                </div>

                <form onSubmit={handleSubmit} className="space-y-5">
                  {/* Full Name */}
                  <div>
                    <label
                      htmlFor="modal-name"
                      className={`block text-[10px] font-bold uppercase text-gray-200 mb-2 ${
                        isRTL ? "tracking-[0.1em]" : "tracking-[0.22em]"
                      }`}
                    >
                      {t("fullName")}
                    </label>
                    <input
                      id="modal-name"
                      name="name"
                      type="text"
                      required
                      value={formData.name}
                      onChange={handleChange}
                      placeholder={isRTL ? "الاسم الكامل" : "Your full name"}
                      className="w-full bg-[#121212] border border-white/15 focus:border-amber-400 rounded-sm px-4 py-3 text-white text-sm outline-none transition-colors duration-200 placeholder:text-gray-400"
                    />
                  </div>

                  {/* Email Address */}
                  <div>
                    <label
                      htmlFor="modal-email"
                      className={`block text-[10px] font-bold uppercase text-gray-200 mb-2 ${
                        isRTL ? "tracking-[0.1em]" : "tracking-[0.22em]"
                      }`}
                    >
                      {isRTL ? "البريد الإلكتروني" : t("email")}
                    </label>
                    <input
                      id="modal-email"
                      name="email"
                      type="email"
                      required
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="name@example.com"
                      className="w-full bg-[#121212] border border-white/15 focus:border-amber-400 rounded-sm px-4 py-3 text-white text-sm outline-none transition-colors duration-200 placeholder:text-gray-400"
                    />
                  </div>

                  {/* Phone Number + Searchable Scrollable Country Code Picker */}
                  <div>
                    <label
                      htmlFor="modal-phone"
                      className={`block text-[10px] font-bold uppercase text-gray-200 mb-2 ${
                        isRTL ? "tracking-[0.1em]" : "tracking-[0.22em]"
                      }`}
                    >
                      {isRTL ? "رقم الهاتف" : t("phone")}
                    </label>

                    <div className="relative flex gap-3" dir="ltr" ref={pickerRef}>
                      <button
                        type="button"
                        onClick={() => setPickerOpen((prev) => !prev)}
                        aria-expanded={pickerOpen}
                        aria-label={isRTL ? "اختيار كود الدولة" : "Select country code"}
                        className={`w-[122px] bg-[#121212] border rounded-sm px-3 py-3 text-white text-sm flex items-center justify-between gap-2 transition-colors duration-200 shrink-0 cursor-pointer ${
                          pickerOpen
                            ? "border-amber-400 ring-1 ring-amber-400/40"
                            : "border-white/15 hover:border-white/30"
                        }`}
                      >
                        <span className="font-mono text-xs sm:text-sm truncate">
                          {formData.countryIso} {formData.countryCode}
                        </span>
                        <ChevronDown
                          size={15}
                          className={`text-amber-400 transition-transform duration-200 shrink-0 ${
                            pickerOpen ? "rotate-180" : ""
                          }`}
                        />
                      </button>

                      <input
                        id="modal-phone"
                        name="phone"
                        type="tel"
                        required
                        value={formData.phone}
                        onChange={handleChange}
                        placeholder="50 123 4567"
                        className="flex-1 min-w-0 bg-[#121212] border border-white/15 focus:border-amber-400 rounded-sm px-4 py-3 text-white text-sm outline-none transition-colors duration-200 placeholder:text-gray-400"
                      />

                      {/* Searchable Scrollable Dropdown */}
                      <AnimatePresence>
                        {pickerOpen && (
                          <motion.div
                            initial={{ opacity: 0, y: 6 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: 6 }}
                            transition={{ duration: 0.18 }}
                            className="absolute left-0 top-full mt-2 w-full sm:w-[320px] bg-[#101010] border border-amber-500/35 rounded-sm shadow-2xl z-50 overflow-hidden"
                          >
                            {/* Search Input */}
                            <div className="p-2.5 border-b border-white/10 bg-[#141414] flex items-center gap-2">
                              <Search size={15} className="text-amber-400 shrink-0" />
                              <input
                                type="text"
                                autoFocus
                                value={countrySearch}
                                onChange={(e) => setCountrySearch(e.target.value)}
                                placeholder={
                                  isRTL ? "ابحث عن دولة أو كود..." : "Country or code"
                                }
                                className="w-full bg-transparent text-xs sm:text-sm text-white placeholder:text-gray-400 outline-none"
                              />
                            </div>

                            {/* Scrollable Country List */}
                            <div className="max-h-56 overflow-y-auto divide-y divide-white/[0.06]">
                              {filteredCountries.length > 0 ? (
                                filteredCountries.map((country) => {
                                  const isSelected =
                                    country.iso === formData.countryIso &&
                                    country.code === formData.countryCode;
                                  return (
                                    <button
                                      key={`${country.iso}-${country.code}`}
                                      type="button"
                                      onClick={() => handleSelectCountry(country)}
                                      className={`w-full px-3.5 py-2.5 text-left flex items-center justify-between gap-3 text-xs sm:text-sm transition-colors cursor-pointer ${
                                        isSelected
                                          ? "bg-amber-500/15 text-amber-300 font-semibold"
                                          : "text-gray-200 hover:bg-white/[0.06]"
                                      }`}
                                    >
                                      <span className="flex items-center gap-2.5 min-w-0">
                                        <span className="font-mono text-[11px] font-bold text-amber-400 w-6 shrink-0">
                                          {country.iso}
                                        </span>
                                        <span className="truncate">
                                          {isRTL ? country.nameAr : country.nameEn}
                                        </span>
                                      </span>
                                      <span
                                        dir="ltr"
                                        className="font-mono text-xs text-gray-300 shrink-0"
                                      >
                                        {country.code}
                                      </span>
                                    </button>
                                  );
                                })
                              ) : (
                                <p className="px-4 py-6 text-center text-xs text-gray-400">
                                  {isRTL ? "لا توجد نتائج مطابقة" : "No matching country"}
                                </p>
                              )}
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  </div>

                  {/* Keep Me Updated Checkbox */}
                  <label className="flex items-start gap-3 pt-1 cursor-pointer select-none">
                    <input
                      type="checkbox"
                      name="keepUpdated"
                      checked={formData.keepUpdated}
                      onChange={handleChange}
                      className="mt-0.5 w-4 h-4 rounded-sm accent-amber-500 bg-[#121212] border-white/20 cursor-pointer shrink-0"
                    />
                    <span className="text-xs sm:text-sm text-gray-300 font-light leading-snug">
                      {isRTL
                        ? "أبقني على اطلاع بأحدث المشاريع والعروض في عجمان."
                        : "Keep me updated on launches and news."}
                    </span>
                  </label>

                  {/* Privacy Policy Note */}
                  <p className="text-xs text-gray-400 font-light leading-relaxed">
                    {isRTL ? (
                      <>
                        بالضغط على إرسال، أنت توافق على{" "}
                        <Link
                          to="/privacy-policy"
                          onClick={handleCloseModal}
                          className="text-amber-400 underline underline-offset-4 hover:text-amber-300"
                        >
                          سياسة الخصوصية
                        </Link>{" "}
                        الخاصة بنا.
                      </>
                    ) : (
                      <>
                        By submitting, you agree to our{" "}
                        <Link
                          to="/privacy-policy"
                          onClick={handleCloseModal}
                          className="text-amber-400 underline underline-offset-4 hover:text-amber-300"
                        >
                          privacy policy
                        </Link>
                        .
                      </>
                    )}
                  </p>

                  {/* Submit Button */}
                  <div className="pt-2">
                    <button
                      type="submit"
                      disabled={loading}
                      className={`w-full bg-amber-500 hover:bg-amber-400 disabled:opacity-60 text-black py-4 rounded-sm text-xs font-black uppercase transition-all duration-300 cursor-pointer shadow-lg ${
                        isRTL ? "tracking-[0.14em]" : "tracking-[0.28em]"
                      }`}
                    >
                      {loading ? t("sending") : t("submit")}
                    </button>
                  </div>
                </form>
              </>
            )}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}