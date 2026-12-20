import { Leaf, HeartHandshake, MapPin } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { siteConfig } from '../data/siteConfig';

export function Footer() {
  const { t } = useLanguage();

  const links = [
    { href: '#hop-qua', label: { vi: '3 phiên bản hộp quà', en: 'Gift Box Tiers' } },
    { href: '#tuy-chinh', label: { vi: 'Tùy chỉnh hải sản', en: 'Build Your Box' } },
    { href: '#kham-pha', label: { vi: 'Khám phá Trần Đề', en: 'Explore Tran De' } },
    { href: '#buu-anh-qr', label: { vi: 'Bưu ảnh & Mã QR', en: 'Postcards & QR' } },
    { href: '#du-an', label: { vi: 'Hồ sơ dự án & Tác động', en: 'Project & Impact' } },
    { href: '#khao-sat', label: { vi: 'Khảo sát khách hàng', en: 'Customer Survey' } },
  ];

  return (
    <footer className="bg-ocean-dark text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-14 pb-24 lg:pb-14">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10">
          {/* Brand */}
          <div className="md:col-span-5 space-y-4">
            <div className="flex items-center gap-3">
              <img
                src="./images/logo-vi-bien.png"
                alt="Logo VỊ BIỂN"
                className="w-14 h-14 rounded-full bg-cream p-0.5 object-contain shadow"
              />
              <div>
                <div className="font-display text-2xl font-bold tracking-wide">
                  {t(siteConfig.brandName)}
                </div>
                <div className="text-xs text-sand-soft font-medium">
                  {t(siteConfig.schoolName)}
                </div>
              </div>
            </div>
            <p className="text-sm text-white/75 leading-relaxed max-w-sm">
              {t(siteConfig.tagline)}.{' '}
              {t({
                vi: 'Mỗi hộp quà trao đi là một câu chuyện đẹp về ẩm thực, văn hóa và con người vùng biển Trần Đề.',
                en: 'Every gift box shared carries the authentic flavors, heritage, and stories of coastal Tran De.',
              })}
            </p>
            <div className="flex flex-wrap gap-3 text-xs text-white/80">
              <span className="inline-flex items-center gap-1.5 bg-white/8 px-3 py-1.5 rounded-full">
                <Leaf className="w-3.5 h-3.5 text-sand-soft" />
                {t({ vi: 'Bao bì tự phân hủy', en: 'Biodegradable focus' })}
              </span>
              <span className="inline-flex items-center gap-1.5 bg-white/8 px-3 py-1.5 rounded-full">
                <HeartHandshake className="w-3.5 h-3.5 text-sand-soft" />
                {t({ vi: 'Đồng hành hộ sản xuất', en: 'Supporting local makers' })}
              </span>
            </div>
          </div>

          {/* Quick links */}
          <div className="md:col-span-3">
            <h3 className="text-xs font-bold uppercase tracking-widest text-sand-soft mb-4">
              {t({ vi: 'Điều hướng nhanh', en: 'Quick Links' })}
            </h3>
            <ul className="space-y-2.5 text-sm text-white/80">
              {links.map((l) => (
                <li key={l.href}>
                  <a href={l.href} className="hover:text-sand-soft transition-colors">
                    {t(l.label)}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Competition & Location */}
          <div className="md:col-span-4 space-y-3">
            <h3 className="text-xs font-bold uppercase tracking-widest text-sand-soft mb-4">
              {t({ vi: 'Thông tin dự án', en: 'Project Details' })}
            </h3>
            <div className="text-sm font-semibold text-white">
              {t(siteConfig.competitionName)}
            </div>
            <div className="text-xs text-white/75">{t(siteConfig.competitionCategory)}</div>
            <div className="flex items-start gap-2 text-xs text-white/75 pt-1">
              <MapPin className="w-4 h-4 text-sand-soft shrink-0 mt-0.5" />
              <span>{t(siteConfig.contact.address)}</span>
            </div>
            <div className="text-xs text-white/60 pt-2">
              {t({
                vi: 'Nhóm thực hiện: Thạch Minh Khai · Nguyễn Ngọc Như Ý · Trần Văn Luân',
                en: 'Team: Thach Minh Khai · Nguyen Ngoc Nhu Y · Tran Van Luan',
              })}
            </div>
          </div>
        </div>

        <div className="mt-10 pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-white/60">
          <span>
            © 2027 {t(siteConfig.brandName)} — {t(siteConfig.schoolName)}.
          </span>
          <span>{t(siteConfig.projectDate)}</span>
        </div>
      </div>
    </footer>
  );
}
