import { ArrowRight, Compass, Gift, Image, QrCode, ShieldCheck, Sparkles, Tag } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

interface HeroSectionProps {
  onOpenQRWelcome: () => void;
}

export function HeroSection({ onOpenQRWelcome }: HeroSectionProps) {
  const { t } = useLanguage();

  const insideItems = [
    {
      icon: Gift,
      title: { vi: 'Hải sản khô tùy chỉnh', en: 'Custom Dried Seafood' },
      desc: {
        vi: 'Tự chọn chủng loại, số lượng và khối lượng theo ngân sách 199K / 299K / 399K.',
        en: 'Pick varieties and quantities to fit your 199K / 299K / 399K budget.',
      },
      accent: 'bg-coral/12 text-coral',
    },
    {
      icon: Image,
      title: { vi: '02 Bưu ảnh ngẫu nhiên', en: '02 Surprise Postcards' },
      desc: {
        vi: 'Chọn ngẫu nhiên từ kho ảnh Trần Đề tạo cảm giác bất ngờ và giá trị lưu niệm.',
        en: 'Randomly drawn coastal scenes bringing surprise and lasting memory.',
      },
      accent: 'bg-sand/20 text-ocean',
    },
    {
      icon: Sparkles,
      title: { vi: '01 Quà lưu niệm Trần Đề', en: '01 Local Keepsake' },
      desc: {
        vi: 'Món quà nhỏ mang dấu ấn văn hóa vùng biển, gói ghém tinh thần quê hương.',
        en: 'Handcrafted coastal souvenir carrying the spirit of Tran De.',
      },
      accent: 'bg-teal/15 text-teal',
    },
    {
      icon: QrCode,
      title: { vi: 'Mã QR số & Tem nhận diện', en: 'Digital QR & Brand Seal' },
      desc: {
        vi: 'Quét mã khám phá đặc sản, cảnh quan, văn hóa, làng nghề & con người Trần Đề.',
        en: 'Scan to explore cuisine, landscapes, heritage, craft & people online.',
      },
      accent: 'bg-ocean/10 text-ocean',
    },
  ];

  return (
    <section
      id="top"
      className="relative overflow-hidden bg-gradient-to-b from-cream via-cream to-cream-dark/70 bg-kraft-grain"
    >
      {/* Subtle decorative glows */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 -right-24 w-96 h-96 rounded-full bg-sand/20 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-40 -left-24 w-80 h-80 rounded-full bg-teal/10 blur-3xl"
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 pb-14 lg:pt-16 lg:pb-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left copy column */}
          <div className="lg:col-span-6 space-y-6">
            <div className="inline-flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-ocean/8 border border-ocean/12 text-ocean text-xs font-semibold">
                <Tag className="w-3.5 h-3.5 text-coral" />
                {t({
                  vi: 'Hộp quà trải nghiệm số · Đặc sản Trần Đề',
                  en: 'Digital Experience Gift Box · Tran De',
                })}
              </span>
              <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-teal/10 text-teal text-xs font-semibold">
                <ShieldCheck className="w-3.5 h-3.5" />
                {t({ vi: 'SV_STARTUP IX', en: 'SV_STARTUP IX' })}
              </span>
            </div>

            <h1 className="font-display text-4xl sm:text-5xl xl:text-[54px] font-bold text-ocean leading-[1.15] tracking-tight">
              {t({
                vi: 'Mang cả vị biển & câu chuyện Trần Đề vào một hộp quà',
                en: 'Bring the taste & stories of Tran De home in one gift box',
              })}
            </h1>

            <p className="text-base sm:text-lg text-muted leading-relaxed max-w-xl">
              {t({
                vi: 'VỊ BIỂN kết nối hải sản khô truyền thống tùy chỉnh theo ngân sách với 02 bưu ảnh, 01 quà lưu niệm và mã QR khám phá văn hóa, ẩm thực, du lịch Trần Đề — nâng tầm quà tặng vùng cửa biển.',
                en: 'VI BIEN pairs customizable sun-dried coastal seafood with 02 surprise postcards, 01 local keepsake, and a bilingual QR guide to Tran De’s cuisine, heritage, and ferry route to Con Dao.',
              })}
            </p>

            {/* Primary CTAs */}
            <div className="flex flex-wrap items-center gap-3 pt-1">
              <a
                href="#tuy-chinh"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-coral hover:bg-coral-dark text-white font-semibold text-sm sm:text-base shadow-md shadow-coral/25 hover:shadow-lg transition-all"
              >
                <span>{t({ vi: 'Tùy chỉnh hộp quà', en: 'Customize a Gift Box' })}</span>
                <ArrowRight className="w-4 h-4" />
              </a>

              <a
                href="#kham-pha"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-white hover:bg-cream-dark text-ocean border border-ocean/20 font-semibold text-sm sm:text-base transition-colors"
              >
                <Compass className="w-4 h-4 text-teal" />
                <span>{t({ vi: 'Khám phá Trần Đề', en: 'Explore Tran De' })}</span>
              </a>
            </div>

            <div className="flex flex-wrap items-center gap-x-5 gap-y-2 pt-2 text-xs sm:text-sm text-ocean/80 font-medium">
              <button
                type="button"
                onClick={onOpenQRWelcome}
                className="inline-flex items-center gap-1.5 text-teal hover:text-ocean underline decoration-teal/40 underline-offset-4 transition-colors cursor-pointer"
              >
                <QrCode className="w-4 h-4" />
                {t({ vi: 'Trải nghiệm quét mã QR mẫu', en: 'Preview QR unboxing mode' })}
              </button>
              <span className="text-ocean/30">•</span>
              <span>
                {t({
                  vi: 'Bao bì hướng tới tự phân hủy',
                  en: 'Biodegradable-first packaging',
                })}
              </span>
              <span className="text-ocean/30">•</span>
              <span>{t({ vi: '3 mức giá: 199K / 299K / 399K', en: '3 tiers: 199K / 299K / 399K' })}</span>
            </div>
          </div>

          {/* Right visual column */}
          <div className="lg:col-span-6 relative">
            <div className="relative rounded-[2rem] overflow-hidden shadow-2xl shadow-ocean/15 border-4 border-white/90 bg-cream-dark">
              <img
                src="./images/hero-giftbox.jpg"
                alt={t({
                  vi: 'Hộp quà Vị Biển mở nắp với hải sản khô, bưu ảnh và quà lưu niệm Trần Đề',
                  en: 'Open Vi Bien kraft gift box with dried seafood, coastal postcards, and keepsake',
                })}
                className="w-full aspect-[4/3] object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-ocean-dark/55 via-transparent to-transparent" />
              <div className="absolute bottom-4 left-4 right-4 sm:bottom-5 sm:left-5 sm:right-5 flex items-end justify-between gap-3">
                <div className="bg-cream/95 backdrop-blur-sm rounded-2xl px-4 py-2.5 shadow-lg border border-white/80">
                  <div className="text-[11px] font-bold uppercase tracking-wider text-coral">
                    {t({ vi: 'Hộp quà mẫu thử', en: 'Prototype Edition' })}
                  </div>
                  <div className="text-sm sm:text-base font-display font-bold text-ocean">
                    {t({ vi: 'Từ 199.000đ / hộp', en: 'From 199,000 VND / box' })}
                  </div>
                </div>
                <div className="hidden sm:flex items-center gap-2 bg-ocean/90 backdrop-blur-sm text-white rounded-full px-3.5 py-2 text-xs font-semibold shadow-lg">
                  <QrCode className="w-4 h-4 text-sand-soft" />
                  <span>{t({ vi: 'Quét là khám phá', en: 'Scan to Explore' })}</span>
                </div>
              </div>
            </div>

            {/* Floating authentic brand emblem badge */}
            <div className="hidden sm:block absolute -top-6 -right-4 w-24 h-24 rounded-full bg-cream p-1 shadow-xl border border-sand/40 animate-float-slow">
              <img
                src="./images/logo-vi-bien.png"
                alt="Tem nhận diện VỊ BIỂN"
                className="w-full h-full object-contain rounded-full"
              />
            </div>
          </div>
        </div>

        {/* 4-component unboxing strip */}
        <div className="mt-14 lg:mt-16">
          <div className="flex items-center justify-between gap-4 mb-5">
            <h2 className="font-display text-xl sm:text-2xl font-bold text-ocean">
              {t({
                vi: 'Bên trong mỗi hộp quà Vị Biển có gì?',
                en: 'What is inside every Vi Bien gift box?',
              })}
            </h2>
            <span className="hidden sm:inline-block text-xs font-semibold uppercase tracking-wider text-teal">
              {t({ vi: '4 thành phần gắn kết', en: '4 curated elements' })}
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {insideItems.map((item, idx) => {
              const Icon = item.icon;
              return (
                <div
                  key={idx}
                  className="bg-white/90 rounded-2xl p-5 border border-ocean/10 shadow-sm hover:shadow-md hover:-translate-y-0.5 transition-all"
                >
                  <div className={`w-11 h-11 rounded-xl flex items-center justify-center mb-3.5 ${item.accent}`}>
                    <Icon className="w-5 h-5" />
                  </div>
                  <h3 className="font-display text-lg font-bold text-ocean leading-snug">
                    {t(item.title)}
                  </h3>
                  <p className="text-sm text-muted leading-relaxed mt-1.5">{t(item.desc)}</p>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Coastal wave divider */}
      <div className="w-full overflow-hidden leading-none" aria-hidden="true">
        <svg
          viewBox="0 0 1440 56"
          className="w-full h-8 sm:h-12 fill-white"
          preserveAspectRatio="none"
        >
          <path d="M0,24 C240,56 480,0 720,24 C960,48 1200,4 1440,28 L1440,56 L0,56 Z" />
        </svg>
      </div>
    </section>
  );
}
