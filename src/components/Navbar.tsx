import { Link, useLocation } from "react-router-dom";
import { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";
import { useTranslation } from "react-i18next";

const navItems = [
  { label: "nav.home", path: "/" },
  { label: "nav.properties", path: "/properties" },
  { label: "nav.services", path: "/services" },
  { label: "nav.about", path: "/about" },
  { label: "nav.contact", path: "/contact" },
];

const languages = [
  { code: 'id', name: 'Indonesia', flag: '/flags/indonesia.png' },
  { code: 'en', name: 'English', flag: '/flags/ingrris.png' },
  { code: 'ru', name: 'Russia', flag: '/flags/russia.png' },
];

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [currentLang, setCurrentLang] = useState('id');
  const [langDropdownOpen, setLangDropdownOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();
  const { t, i18n } = useTranslation();

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    setCurrentLang(i18n.language);
  }, [i18n.language]);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (langDropdownOpen && !(event.target as Element).closest('.language-dropdown')) {
        setLangDropdownOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [langDropdownOpen]);

  const changeLanguage = (lng: string) => {
    i18n.changeLanguage(lng);
  };

  return (
    <nav className="fixed left-0 right-0 top-4 z-50 px-4 sm:px-6">
      <div
        className={`max-w-6xl mx-auto rounded-2xl border transition-all duration-500 ${
          scrolled
            ? "bg-regen-st-blue-700 backdrop-blur-xs border-white/10 shadow-xl shadow-black/15"
            : "bg-transparent backdrop-blur-xs border-white/10 shadow-lg shadow-black/10"
        }`}
      >
        <div className="px-4 sm:px-5 lg:px-6">
          <div className="flex items-center h-16 gap-4">
            <div className="flex flex-1 items-center">
              <Link to="/" className="flex items-center gap-2">
                <span className="text-2xl font-extrabold text-white drop-shadow-sm">
                  RealEstate
                </span>
              </Link>
            </div>

            <div className="hidden lg:flex items-center justify-center gap-9">
              {navItems.map((item) => {
                const isActive =
                  item.path === "/"
                    ? location.pathname === "/"
                    : location.pathname.startsWith(item.path);

                return (
                  <Link
                    key={item.path}
                    to={item.path}
                    aria-current={isActive ? "page" : undefined}
                    className="relative text-sm font-bold transition-colors drop-shadow-sm text-white hover:text-white/90 after:content-[''] after:absolute after:left-0 after:-bottom-1 after:h-[2px] after:w-0 after:bg-ripe-lemon-400 after:transition-all after:duration-300 hover:after:w-full"
                  >
                    {t(item.label)}
                  </Link>
                );
              })}
            </div>

            <div className="hidden lg:flex flex-1 items-center justify-end gap-4">
              <div className="relative language-dropdown">
                <button
                  onClick={() => setLangDropdownOpen(!langDropdownOpen)}
                  className={`flex items-center gap-2 px-3 py-2 rounded-xl transition-colors border ${
                    scrolled
                      ? "bg-white/10 hover:bg-white/[0.14] border-white/10 text-white"
                      : "bg-white/5 hover:bg-white/10 border-white/10 text-white"
                  }`}
                >
                  <img
                    src={languages.find((lang) => lang.code === currentLang)?.flag}
                    alt={languages.find((lang) => lang.code === currentLang)?.name}
                    className="w-5 h-5 rounded-sm"
                  />
                  <span className="text-sm font-semibold">{currentLang.toUpperCase()}</span>
                  <svg
                    className={`w-4 h-4 transition-transform ${langDropdownOpen ? 'rotate-180' : ''}`}
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                  </svg>
                </button>
                {langDropdownOpen && (
                  <div className="absolute right-0 mt-2 w-44 bg-white/95 backdrop-blur-md rounded-2xl shadow-xl shadow-black/10 border border-white/40 py-2 z-50 animate-in fade-in slide-in-from-top-2">
                    {languages.map((lang) => (
                      <button
                        key={lang.code}
                        onClick={() => {
                          changeLanguage(lang.code);
                          setLangDropdownOpen(false);
                        }}
                        className={`w-full flex items-center gap-3 px-4 py-2 text-sm hover:bg-gray-50 transition-colors ${
                          currentLang === lang.code ? 'bg-anakiwa-50 text-regen-st-blue-500 font-bold' : 'text-gray-700'
                        }`}
                      >
                        <img
                          src={lang.flag}
                          alt={lang.name}
                          className="w-4 h-4 rounded-sm"
                        />
                        {lang.name}
                      </button>
                    ))}
                  </div>
                )}
              </div>
              <Link to="/contact">
                <button className="relative overflow-hidden bg-transparent text-white font-bold px-3 py-2 rounded-xl border-2 border-white transition-all duration-300 ease-out active:scale-95 shadow-lg shadow-black/10 cursor-pointer hover:-translate-y-0.5 hover:shadow-xl hover:border-white hover:text-ripe-lemon-300 before:content-[''] before:absolute before:inset-0 before:-translate-x-full before:bg-white/10 before:transition-transform before:duration-500 before:ease-out hover:before:translate-x-0 before:z-0">
                  <span className="relative z-10">{t("nav.contactUs")}</span>
                </button>
              </Link>
            </div>

            <button
              className={`lg:hidden text-white rounded-xl p-2 transition-colors border ${
                scrolled
                  ? "bg-white/10 hover:bg-white/[0.14] border-white/10"
                  : "bg-white/5 hover:bg-white/10 border-white/10"
              }`}
              onClick={() => setIsOpen(!isOpen)}
            >
              {isOpen ? <X className="h-7 w-7" /> : <Menu className="h-7 w-7" />}
            </button>
          </div>

          {isOpen && (
            <div className="lg:hidden pb-8 mt-4 animate-in slide-in-from-top-4 duration-300">
              <div className="bg-white rounded-2xl shadow-2xl p-6 space-y-2 border border-gray-100">
                {navItems.map((item) => (
                  <Link
                    key={item.path}
                    to={item.path}
                    onClick={() => setIsOpen(false)}
                    className={`block py-3 px-4 text-base font-bold rounded-xl transition-all ${
                      location.pathname === item.path
                        ? "bg-anakiwa-50 text-anakiwa-800"
                        : "text-gray-700 hover:bg-gray-50"
                    }`}
                  >
                    {t(item.label)}
                  </Link>
                ))}

                <div className="pt-4 mt-4 border-t border-gray-100">
                  <div className="grid grid-cols-3 gap-3 mb-6">
                    {languages.map((lang) => (
                      <button
                        key={lang.code}
                        onClick={() => {
                          changeLanguage(lang.code);
                          setIsOpen(false);
                        }}
                        className={`flex flex-col items-center gap-2 p-3 rounded-xl border transition-all ${
                          currentLang === lang.code
                            ? "bg-anakiwa-50 border-anakiwa-200 text-anakiwa-700 font-bold"
                            : "border-gray-100 text-gray-500"
                        }`}
                      >
                        <img src={lang.flag} className="w-6 h-6 rounded-sm shadow-sm" alt={lang.name} />
                        <span className="text-xs">{lang.code.toUpperCase()}</span>
                      </button>
                    ))}
                  </div>

                  <Link to="/contact" onClick={() => setIsOpen(false)}>
                    <button className="w-full bg-ripe-lemon-400 hover:bg-ripe-lemon-500 border-white text-anakiwa-950 font-bold py-4 rounded-xl shadow-lg shadow-black/10 cursor-pointer">
                      {t("nav.contactUs")}
                    </button>
                  </Link>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
