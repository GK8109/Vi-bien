import {
  Gift,
  SlidersHorizontal,
  Compass,
  Image,
  ClipboardList,
  type LucideIcon,
} from 'lucide-react';
import { useLanguage, type LocalizedText } from '../context/LanguageContext';

interface MobileTab {
  id: string;
  href: string;
  icon: LucideIcon;
  label: LocalizedText;
}

const MOBILE_TABS: MobileTab[] = [
  {
    id: 'hop-qua',
    href: '#hop-qua',
    icon: Gift,
    label: { vi: 'Hộp quà', en: 'Boxes' },
  },
  {
    id: 'tuy-chinh',
    href: '#tuy-chinh',
    icon: SlidersHorizontal,
    label: { vi: 'Tự chọn', en: 'Build' },
  },
  {
    id: 'kham-pha',
    href: '#kham-pha',
    icon: Compass,
    label: { vi: 'Trần Đề', en: 'Explore' },
  },
  {
    id: 'buu-anh-qr',
    href: '#buu-anh-qr',
    icon: Image,
    label: { vi: 'Bưu ảnh', en: 'Cards' },
  },
  {
    id: 'khao-sat',
    href: '#khao-sat',
    icon: ClipboardList,
    label: { vi: 'Góp ý', en: 'Survey' },
  },
];

interface MobileBottomNavProps {
  activeSection: string;
}

export function MobileBottomNav({ activeSection }: MobileBottomNavProps) {
  const { t } = useLanguage();

  return (
    <nav
      aria-label={t({
        vi: 'Thanh điều khiển nhanh trên điện thoại',
        en: 'Mobile bottom navigation',
      })}
      className="lg:hidden fixed bottom-0 inset-x-0 z-40 bg-white/98 backdrop-blur-md border-t-2 border-ocean/15 shadow-[0_-4px_20px_rgba(15,53,84,0.12)]"
    >
      <div className="grid grid-cols-5 px-1 py-1.5 gap-0.5 max-w-lg mx-auto">
        {MOBILE_TABS.map((item) => {
          const Icon = item.icon;
          const isActive = activeSection === item.id;
          return (
            <a
              key={item.id}
              href={item.href}
              aria-current={isActive ? 'true' : undefined}
              className={`flex flex-col items-center justify-center gap-0.5 py-1.5 px-1 rounded-xl transition-colors ${
                isActive
                  ? 'bg-coral/12 text-coral font-bold'
                  : 'text-ocean/75 hover:bg-cream hover:text-ocean font-medium'
              }`}
            >
              <Icon className="w-5 h-5 shrink-0" />
              <span className="text-[11px] leading-tight whitespace-nowrap">
                {t(item.label)}
              </span>
            </a>
          );
        })}
      </div>
    </nav>
  );
}
