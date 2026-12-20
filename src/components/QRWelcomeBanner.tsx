import { X, Compass, Utensils, ClipboardList, Sparkles, QrCode } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

interface QRWelcomeBannerProps {
  open: boolean;
  qrScanCount: number;
  onClose: () => void;
}

export function QRWelcomeBanner({ open, qrScanCount, onClose }: QRWelcomeBannerProps) {
  const { t } = useLanguage();

  if (!open) return null;

  const shortcuts = [
    {
      href: '#kham-pha',
      icon: Compass,
      label: { vi: 'Khám phá Trần Đề', en: 'Explore Tran De' },
      desc: { vi: '6 chủ đề văn hóa & điểm đến', en: '6 culture & travel stories' },
    },
    {
      href: '#cam-nang-che-bien',
      icon: Utensils,
      label: { vi: 'Bảo quản & Chế biến', en: 'Storage & Recipes' },
      desc: { vi: '3 cách thưởng thức chuẩn vị', en: '3 tasty ways to enjoy' },
    },
    {
      href: '#khao-sat',
      icon: ClipboardList,
      label: { vi: 'Gửi góp ý khảo sát', en: 'Share Feedback' },
      desc: { vi: 'Giúp nhóm hoàn thiện sản phẩm', en: 'Help improve our gift box' },
    },
  ];

  return (
    <div
      role="region"
      aria-label={t({ vi: 'Chào mừng khách quét mã QR', en: 'QR scan welcome banner' })}
      className="relative bg-gradient-to-r from-ocean via-teal to-ocean text-white border-b border-sand/30"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 sm:py-5">
        <div className="flex items-start justify-between gap-4">
          <div className="flex items-start gap-3 sm:gap-4 min-w-0">
            <div className="hidden sm:flex shrink-0 w-12 h-12 rounded-2xl bg-white/15 border border-white/25 items-center justify-center">
              <QrCode className="w-6 h-6 text-sand-soft" />
            </div>
            <div className="min-w-0">
              <div className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-sand-soft mb-1">
                <Sparkles className="w-3.5 h-3.5" />
                {t({
                  vi: `Đã mở từ mã QR hộp quà · Lượt quét thử nghiệm #${qrScanCount}`,
                  en: `Opened from Gift Box QR · Demo scan #${qrScanCount}`,
                })}
              </div>
              <h2 className="font-display text-lg sm:text-xl font-bold leading-snug">
                {t({
                  vi: 'Chào mừng bạn mở hộp quà Vị Biển — Gửi từ cửa biển Trần Đề!',
                  en: 'Welcome to your Vi Bien Gift Box — Straight from coastal Tran De!',
                })}
              </h2>
              <p className="text-xs sm:text-sm text-white/85 mt-1 max-w-2xl">
                {t({
                  vi: 'Trải nghiệm không kết thúc sau khi thưởng thức đặc sản. Chọn nhanh mục bên dưới để khám phá câu chuyện quê hương, cách bảo quản khô hoặc gửi đánh giá cho nhóm.',
                  en: 'The journey continues beyond the meal. Jump below to discover local heritage, storage tips, recipes, or share quick feedback with our student team.',
                })}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="shrink-0 w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center transition-colors cursor-pointer"
            aria-label={t({ vi: 'Đóng thông báo chào mừng QR', en: 'Close QR welcome banner' })}
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 mt-4">
          {shortcuts.map((item) => {
            const Icon = item.icon;
            return (
              <a
                key={item.href}
                href={item.href}
                onClick={onClose}
                className="flex items-center gap-3 px-3.5 py-2.5 rounded-xl bg-white/12 hover:bg-white/20 border border-white/15 transition-colors"
              >
                <Icon className="w-4 h-4 text-sand-soft shrink-0" />
                <div className="min-w-0">
                  <div className="text-xs sm:text-sm font-semibold truncate">{t(item.label)}</div>
                  <div className="text-[11px] text-white/75 truncate">{t(item.desc)}</div>
                </div>
              </a>
            );
          })}
        </div>
      </div>
    </div>
  );
}
