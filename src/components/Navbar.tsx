import { useState, useEffect } from 'react';
import { Menu, X, Globe, ShoppingBag, QrCode } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { siteConfig } from '../data/siteConfig';

interface NavbarProps {
  selectedItemCount: number;
  onOpenQRWelcome: () => void;
}

export function Navbar({ selectedItemCount, onOpenQRWelcome }: NavbarProps) {
  const { lang, toggleLang, t } = useLanguage();
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 18);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const navLinks = [
    { href: '#hop-qua', label: { vi: 'Hộp quà', en: 'Gift Boxes' } },
    { href: '#tuy-chinh', label: { vi: 'Tùy chỉnh', en: 'Customize' } },
    { href: '#kham-pha', label: { vi: 'Trần Đề', en: 'Tran De' } },
    { href: '#buu-anh-qr', label: { vi: 'Bưu ảnh & QR', en: 'Postcards & QR' } },
    { href: '#du-an', label: { vi: 'Dự án', en: 'Project' } },
    { href: '#khao-sat', label: { vi: 'Khảo sát', en: 'Survey' } },
  ];

  const handleLinkClick = () => setMenuOpen(false);

  return (
    <header
      className={`sticky top-0 z-40 transition-all duration-300 ${
        scrolled
          ? 'bg-cream/95 backdrop-blur-md shadow-sm border-b border-ocean/10'
          : 'bg-cream/90 backdrop-blur-sm border-b border-ocean/5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-18 flex items-center justify-between gap-4">
        {/* Brand Logo */}
        <a
          href="#top"
          className="flex items-center gap-2.5 shrink-0 group focus:outline-none"
          aria-label="VỊ BIỂN Home"
        >
          <img
            src="./images/logo-vi-bien.png"
            alt="Logo VỊ BIỂN"
            className="w-11 h-11 rounded-full object-contain drop-shadow-sm transition-transform duration-300 group-hover:scale-105"
          />
          <div className="leading-tight">
            <div className="font-display font-bold text-lg tracking-wide text-ocean">
              {t(siteConfig.brandName)}
            </div>
            <div className="text-[11px] font-medium text-teal hidden sm:block">
              {t({ vi: 'Đặc sản & Du lịch Trần Đề', en: 'Tran De Gift & Heritage' })}
            </div>
          </div>
        </a>

        {/* Desktop Nav */}
        <nav className="hidden lg:flex items-center gap-6">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-ink/80 hover:text-coral transition-colors whitespace-nowrap"
            >
              {t(link.label)}
            </a>
          ))}
        </nav>

        {/* Actions */}
        <div className="flex items-center gap-2 sm:gap-2.5 shrink-0">
          <button
            type="button"
            onClick={onOpenQRWelcome}
            className="hidden md:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold text-teal bg-teal/10 hover:bg-teal/20 transition-colors cursor-pointer"
            title={t({ vi: 'Mô phỏng mở link từ mã QR trên hộp quà', en: 'Simulate opening link from box QR code' })}
          >
            <QrCode className="w-3.5 h-3.5" />
            <span>{t({ vi: 'Thử QR', en: 'Try QR' })}</span>
          </button>

          <button
            type="button"
            onClick={toggleLang}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-ocean/20 bg-white/80 hover:bg-white text-xs font-bold text-ocean transition-colors cursor-pointer"
            aria-label={t({ vi: 'Chuyển sang tiếng Anh', en: 'Switch to Vietnamese' })}
          >
            <Globe className="w-3.5 h-3.5 text-teal" />
            <span className={lang === 'vi' ? 'text-coral' : 'text-ocean/50'}>VI</span>
            <span className="text-ocean/30">/</span>
            <span className={lang === 'en' ? 'text-coral' : 'text-ocean/50'}>EN</span>
          </button>

          <a
            href="#tuy-chinh"
            className="hidden sm:inline-flex items-center gap-2 px-4 py-2 rounded-full bg-coral hover:bg-coral-dark text-white text-xs sm:text-sm font-semibold shadow-sm hover:shadow transition-all"
          >
            <ShoppingBag className="w-4 h-4" />
            <span>{t({ vi: 'Tùy chỉnh hộp', en: 'Build Box' })}</span>
            {selectedItemCount > 0 && (
              <span className="inline-flex items-center justify-center min-w-5 h-5 px-1 rounded-full bg-white text-coral text-[11px] font-bold">
                {selectedItemCount}
              </span>
            )}
          </a>

          {/* Mobile Menu Toggle */}
          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            className="lg:hidden inline-flex items-center justify-center w-10 h-10 rounded-full border border-ocean/15 bg-white/80 text-ocean hover:bg-white transition-colors cursor-pointer"
            aria-label={t({ vi: 'Mở menu điều hướng', en: 'Toggle navigation menu' })}
            aria-expanded={menuOpen}
          >
            {menuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {menuOpen && (
        <div className="lg:hidden border-t border-ocean/10 bg-cream shadow-lg">
          <div className="px-4 py-4 space-y-1">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={handleLinkClick}
                className="block px-3 py-2.5 rounded-xl text-sm font-medium text-ink hover:bg-cream-dark hover:text-coral transition-colors"
              >
                {t(link.label)}
              </a>
            ))}
            <div className="pt-3 mt-2 border-t border-ocean/10 flex flex-col gap-2">
              <button
                type="button"
                onClick={() => {
                  handleLinkClick();
                  onOpenQRWelcome();
                }}
                className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-full bg-teal/10 text-teal text-sm font-semibold cursor-pointer"
              >
                <QrCode className="w-4 h-4" />
                {t({ vi: 'Trải nghiệm chế độ quét mã QR', en: 'Open QR Welcome Experience' })}
              </button>
              <a
                href="#tuy-chinh"
                onClick={handleLinkClick}
                className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-full bg-coral text-white text-sm font-semibold"
              >
                <ShoppingBag className="w-4 h-4" />
                {t({ vi: 'Tùy chỉnh hộp quà ngay', en: 'Customize Your Gift Box' })}
                {selectedItemCount > 0 && ` (${selectedItemCount})`}
              </a>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
