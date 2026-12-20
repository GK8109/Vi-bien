import { useState, useMemo } from 'react';
import {
  ClipboardList,
  Download,
  BarChart3,
  Check,
  Phone,
  Mail,
  MapPin,
  Store,
  Globe,
  Handshake,
  Trash2,
  Star,
} from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { DISTRIBUTION_CHANNELS } from '../data/projectData';
import { siteConfig } from '../data/siteConfig';

export interface SurveyEntry {
  id: string;
  submittedAt: string;
  role: string;
  priceInterest: '199K' | '299K' | '399K';
  boxRating: number;
  customInterest: 'very' | 'yes' | 'considering';
  qrRating: number;
  suggestion: string;
}

interface SurveyAndContactSectionProps {
  surveys: SurveyEntry[];
  onAddSurvey: (entry: SurveyEntry) => void;
  onClearSurveys: () => void;
}

export function SurveyAndContactSection({
  surveys,
  onAddSurvey,
  onClearSurveys,
}: SurveyAndContactSectionProps) {
  const { t } = useLanguage();

  const [role, setRole] = useState('tourist');
  const [priceInterest, setPriceInterest] = useState<'199K' | '299K' | '399K'>('299K');
  const [boxRating, setBoxRating] = useState(5);
  const [customInterest, setCustomInterest] = useState<'very' | 'yes' | 'considering'>('very');
  const [qrRating, setQrRating] = useState(5);
  const [suggestion, setSuggestion] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [showSummary, setShowSummary] = useState(false);

  const stats = useMemo(() => {
    const total = surveys.length;
    if (total === 0) {
      return { total: 0, avgBox: 0, avgQr: 0, priceCounts: { '199K': 0, '299K': 0, '399K': 0 } };
    }
    const priceCounts = { '199K': 0, '299K': 0, '399K': 0 };
    let sumBox = 0;
    let sumQr = 0;
    for (const s of surveys) {
      priceCounts[s.priceInterest] += 1;
      sumBox += s.boxRating;
      sumQr += s.qrRating;
    }
    return {
      total,
      avgBox: Number((sumBox / total).toFixed(1)),
      avgQr: Number((sumQr / total).toFixed(1)),
      priceCounts,
    };
  }, [surveys]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const entry: SurveyEntry = {
      id: `KS-${Date.now()}`,
      submittedAt: new Date().toLocaleString('vi-VN'),
      role,
      priceInterest,
      boxRating,
      customInterest,
      qrRating,
      suggestion: suggestion.trim(),
    };
    onAddSurvey(entry);
    setSubmitted(true);
    setSuggestion('');
    setShowSummary(true);
    setTimeout(() => setSubmitted(false), 4000);
  };

  const handleExportCSV = () => {
    if (surveys.length === 0) return;
    const headers = [
      'Mã phiếu',
      'Thời gian',
      'Đối tượng',
      'Mức giá quan tâm',
      'Đánh giá hộp mẫu (1-5)',
      'Nhu cầu tùy chỉnh',
      'Đánh giá QR/Website (1-5)',
      'Góp ý cải tiến',
    ];
    const escapeCell = (val: string | number) =>
      `"${String(val).replace(/"/g, '""').replace(/\r?\n/g, ' ')}"`;
    const rows = surveys.map((s) =>
      [
        s.id,
        s.submittedAt,
        s.role,
        s.priceInterest,
        s.boxRating,
        s.customInterest,
        s.qrRating,
        s.suggestion,
      ]
        .map(escapeCell)
        .join(',')
    );
    // Prepend UTF-8 BOM so Excel renders Vietnamese diacritics accurately
    const csvContent = `\uFEFF${headers.map(escapeCell).join(',')}\n${rows.join('\n')}`;
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'khao-sat-vi-bien.csv';
    link.click();
    URL.revokeObjectURL(url);
  };

  const channelIcons = {
    direct: Store,
    online: Globe,
    partner: Handshake,
  };

  return (
    <section
      id="khao-sat"
      className="bg-cream-dark/55 py-16 sm:py-20 scroll-mt-18 border-t border-ocean/8"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left: Customer Survey Form (PDF section 4.1 / Appendix 4) */}
          <div className="lg:col-span-7 bg-white rounded-3xl p-6 sm:p-8 border border-ocean/10 shadow-sm">
            <div className="flex flex-wrap items-start justify-between gap-4 mb-6">
              <div>
                <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-coral mb-1.5">
                  <ClipboardList className="w-4 h-4" />
                  {t({ vi: 'Khảo sát khách hàng (Phụ lục 4)', en: 'Customer Survey' })}
                </div>
                <h2 className="font-display text-2xl sm:text-3xl font-bold text-ocean">
                  {t({
                    vi: 'Chia sẻ cảm nhận về hộp quà Vị Biển',
                    en: 'Share your thoughts on Vi Bien',
                  })}
                </h2>
                <p className="text-xs sm:text-sm text-muted mt-1">
                  {t({
                    vi: 'Phản hồi được lưu cục bộ trên trình duyệt và hỗ trợ xuất file CSV (Excel) để nhóm tổng hợp số liệu.',
                    en: 'Responses save locally in your browser and export cleanly to CSV for project analysis.',
                  })}
                </p>
              </div>

              <button
                type="button"
                onClick={() => setShowSummary((v) => !v)}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-cream border border-ocean/15 text-xs font-semibold text-ocean hover:bg-cream-dark transition-colors cursor-pointer shrink-0"
              >
                <BarChart3 className="w-3.5 h-3.5 text-teal" />
                {t({ vi: `Tổng hợp (${stats.total})`, en: `Summary (${stats.total})` })}
              </button>
            </div>

            {submitted && (
              <div className="mb-5 flex items-center gap-2 rounded-2xl bg-teal/12 border border-teal/25 px-4 py-3 text-sm font-medium text-teal">
                <Check className="w-4 h-4 shrink-0" />
                {t({
                  vi: 'Cảm ơn bạn! Phản hồi khảo sát đã được lưu thành công.',
                  en: 'Thank you! Your survey response has been saved.',
                })}
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-5">
              {/* Role & Price tier */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <label className="block">
                  <span className="text-xs font-bold text-ocean mb-1.5 block">
                    {t({ vi: 'Bạn là:', en: 'You are a:' })}
                  </span>
                  <select
                    value={role}
                    onChange={(e) => setRole(e.target.value)}
                    className="w-full rounded-xl border border-ocean/20 bg-cream/40 px-3.5 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-teal/30"
                  >
                    <option value="tourist">
                      {t({ vi: 'Du khách / Hành khách tàu cao tốc', en: 'Tourist / Ferry passenger' })}
                    </option>
                    <option value="local">
                      {t({ vi: 'Người dân địa phương', en: 'Local resident' })}
                    </option>
                    <option value="hometown">
                      {t({ vi: 'Người xa quê', en: 'Away-from-home buyer' })}
                    </option>
                    <option value="org">
                      {t({ vi: 'Cơ quan / Doanh nghiệp / BGK', en: 'Organization / Judge' })}
                    </option>
                  </select>
                </label>

                <div>
                  <span className="text-xs font-bold text-ocean mb-1.5 block">
                    {t({ vi: 'Mức giá quan tâm nhất:', en: 'Preferred price tier:' })}
                  </span>
                  <div className="grid grid-cols-3 gap-2">
                    {(['199K', '299K', '399K'] as const).map((tier) => (
                      <button
                        key={tier}
                        type="button"
                        onClick={() => setPriceInterest(tier)}
                        className={`py-2.5 rounded-xl text-xs sm:text-sm font-bold border transition-all cursor-pointer ${
                          priceInterest === tier
                            ? 'bg-coral text-white border-coral shadow-sm'
                            : 'bg-cream/50 text-ocean border-ocean/15 hover:border-ocean/30'
                        }`}
                      >
                        {tier}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              {/* Ratings */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <span className="text-xs font-bold text-ocean mb-1.5 block">
                    {t({ vi: 'Đánh giá hình thức hộp mẫu:', en: 'Box design rating:' })}
                  </span>
                  <div className="flex items-center gap-1.5">
                    {[1, 2, 3, 4, 5].map((n) => (
                      <button
                        key={n}
                        type="button"
                        onClick={() => setBoxRating(n)}
                        className="p-1.5 cursor-pointer"
                        aria-label={`${n} / 5`}
                      >
                        <Star
                          className={`w-6 h-6 transition-colors ${
                            n <= boxRating ? 'fill-sand text-sand' : 'text-ocean/20'
                          }`}
                        />
                      </button>
                    ))}
                    <span className="text-xs font-semibold text-muted ml-1">{boxRating}/5</span>
                  </div>
                </div>

                <div>
                  <span className="text-xs font-bold text-ocean mb-1.5 block">
                    {t({ vi: 'Đánh giá trải nghiệm QR & web:', en: 'QR & website rating:' })}
                  </span>
                  <div className="flex items-center gap-1.5">
                    {[1, 2, 3, 4, 5].map((n) => (
                      <button
                        key={n}
                        type="button"
                        onClick={() => setQrRating(n)}
                        className="p-1.5 cursor-pointer"
                        aria-label={`${n} / 5`}
                      >
                        <Star
                          className={`w-6 h-6 transition-colors ${
                            n <= qrRating ? 'fill-teal text-teal' : 'text-ocean/20'
                          }`}
                        />
                      </button>
                    ))}
                    <span className="text-xs font-semibold text-muted ml-1">{qrRating}/5</span>
                  </div>
                </div>
              </div>

              {/* Custom box interest */}
              <div>
                <span className="text-xs font-bold text-ocean mb-1.5 block">
                  {t({
                    vi: 'Mức độ quan tâm đến việc tự chọn hải sản khô trong hộp:',
                    en: 'Interest in customizing dried seafood inside the box:',
                  })}
                </span>
                <div className="flex flex-wrap gap-2">
                  {[
                    { id: 'very' as const, label: { vi: 'Rất quan tâm', en: 'Very interested' } },
                    { id: 'yes' as const, label: { vi: 'Có quan tâm', en: 'Interested' } },
                    { id: 'considering' as const, label: { vi: 'Đang cân nhắc', en: 'Considering' } },
                  ].map((opt) => (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => setCustomInterest(opt.id)}
                      className={`px-4 py-2 rounded-full text-xs sm:text-sm font-medium border transition-colors cursor-pointer ${
                        customInterest === opt.id
                          ? 'bg-teal text-white border-teal'
                          : 'bg-cream/50 text-ink/80 border-ocean/15 hover:border-ocean/30'
                      }`}
                    >
                      {t(opt.label)}
                    </button>
                  ))}
                </div>
              </div>

              <label className="block">
                <span className="text-xs font-bold text-ocean mb-1.5 block">
                  {t({
                    vi: 'Đề xuất cải tiến hoặc món hải sản bạn muốn có thêm:',
                    en: 'Suggestions or dried seafood you’d like us to add:',
                  })}
                </span>
                <textarea
                  value={suggestion}
                  onChange={(e) => setSuggestion(e.target.value)}
                  rows={2}
                  placeholder={t({
                    vi: 'Ví dụ: Thêm túi chống ẩm nhỏ, thêm thông tin song ngữ trên nhãn...',
                    en: 'E.g. Include mini desiccant pack, add bilingual label info...',
                  })}
                  className="w-full rounded-2xl border border-ocean/15 bg-cream/40 px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-teal/30"
                />
              </label>

              <div className="flex flex-wrap items-center gap-3">
                <button
                  type="submit"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-ocean hover:bg-ocean-light text-white text-sm font-semibold shadow-sm transition-colors cursor-pointer"
                >
                  <Check className="w-4 h-4" />
                  {t({ vi: 'Gửi phiếu khảo sát', en: 'Submit Survey' })}
                </button>
                <button
                  type="button"
                  onClick={handleExportCSV}
                  disabled={surveys.length === 0}
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-white hover:bg-cream-dark disabled:opacity-45 border border-ocean/20 text-ocean text-sm font-semibold transition-colors cursor-pointer disabled:cursor-not-allowed"
                >
                  <Download className="w-4 h-4 text-teal" />
                  {t({ vi: 'Xuất file CSV (Excel)', en: 'Export CSV' })}
                </button>
              </div>
            </form>

            {/* Expandable mini survey dashboard */}
            {showSummary && (
              <div className="mt-6 pt-6 border-t border-ocean/10 space-y-4">
                <div className="flex items-center justify-between gap-2">
                  <h3 className="font-display font-bold text-lg text-ocean">
                    {t({ vi: 'Bảng tổng hợp nhanh', en: 'Quick Summary' })}
                  </h3>
                  {surveys.length > 0 && (
                    <button
                      type="button"
                      onClick={onClearSurveys}
                      className="inline-flex items-center gap-1 text-xs font-medium text-muted hover:text-coral-dark cursor-pointer"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                      {t({ vi: 'Xóa dữ liệu thử', en: 'Clear demo data' })}
                    </button>
                  )}
                </div>

                {stats.total === 0 ? (
                  <p className="text-xs text-muted bg-cream rounded-2xl p-4">
                    {t({
                      vi: 'Chưa có phiếu khảo sát nào được lưu trên thiết bị này. Hãy gửi thử 1 phiếu ở trên để xem thống kê.',
                      en: 'No survey responses yet on this device. Submit one above to preview statistics.',
                    })}
                  </p>
                ) : (
                  <div className="space-y-3">
                    <div className="grid grid-cols-3 gap-3 text-center">
                      <div className="rounded-2xl bg-cream p-3">
                        <div className="text-xl font-bold text-ocean">{stats.total}</div>
                        <div className="text-[11px] text-muted">{t({ vi: 'Số phiếu', en: 'Responses' })}</div>
                      </div>
                      <div className="rounded-2xl bg-cream p-3">
                        <div className="text-xl font-bold text-coral">{stats.avgBox}/5</div>
                        <div className="text-[11px] text-muted">{t({ vi: 'Hộp mẫu TB', en: 'Avg Box' })}</div>
                      </div>
                      <div className="rounded-2xl bg-cream p-3">
                        <div className="text-xl font-bold text-teal">{stats.avgQr}/5</div>
                        <div className="text-[11px] text-muted">{t({ vi: 'QR/Web TB', en: 'Avg QR' })}</div>
                      </div>
                    </div>

                    <div className="grid grid-cols-3 gap-2 text-xs">
                      {(['199K', '299K', '399K'] as const).map((tier) => (
                        <div
                          key={tier}
                          className="rounded-xl border border-ocean/10 px-3 py-2 flex items-center justify-between"
                        >
                          <span className="font-bold text-ocean">{tier}</span>
                          <span className="text-teal font-semibold">{stats.priceCounts[tier]}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>

          {/* Right: 3 Channels + Contact Card */}
          <div className="lg:col-span-5 space-y-6">
            <div className="bg-white rounded-3xl p-6 border border-ocean/10 shadow-sm space-y-4">
              <div className="text-xs font-bold uppercase tracking-wider text-teal">
                {t({ vi: 'Kênh tiếp cận & Phân phối', en: 'Distribution Channels' })}
              </div>
              <div className="space-y-3">
                {DISTRIBUTION_CHANNELS.map((ch) => {
                  const Icon = channelIcons[ch.key as keyof typeof channelIcons];
                  return (
                    <div
                      key={ch.key}
                      className="flex items-start gap-3.5 rounded-2xl bg-cream/70 p-4 border border-ocean/8"
                    >
                      <div className="w-10 h-10 rounded-xl bg-ocean/10 text-ocean flex items-center justify-center shrink-0">
                        <Icon className="w-5 h-5" />
                      </div>
                      <div>
                        <h3 className="font-display font-bold text-ocean text-base">
                          {t(ch.title)}
                        </h3>
                        <p className="text-xs text-muted leading-relaxed mt-0.5">{t(ch.desc)}</p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="bg-ocean text-white rounded-3xl p-6 shadow-lg space-y-4">
              <div className="text-xs font-bold uppercase tracking-wider text-sand-soft">
                {t({ vi: 'Liên hệ & Hợp tác', en: 'Contact & Partnerships' })}
              </div>
              <h3 className="font-display text-2xl font-bold leading-snug">
                {t({
                  vi: 'Kết nối cùng dự án Vị Biển',
                  en: 'Connect with Team Vi Bien',
                })}
              </h3>
              <p className="text-xs sm:text-sm text-white/80 leading-relaxed">
                {t({
                  vi: 'Hoan nghênh các cơ sở hải sản khô, cửa hàng đặc sản, đơn vị du lịch, trường học và khách hàng đặt hộp quà số lượng lớn.',
                  en: 'We welcome dried-seafood makers, specialty shops, tourism partners, schools, and bulk gift inquiries.',
                })}
              </p>

              <ul className="space-y-2.5 text-xs sm:text-sm text-white/90 pt-1">
                <li className="flex items-center gap-2.5">
                  <Phone className="w-4 h-4 text-sand-soft shrink-0" />
                  <span>{siteConfig.contact.phoneDisplay}</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <Mail className="w-4 h-4 text-sand-soft shrink-0" />
                  <span className="truncate">{siteConfig.contact.email}</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <MapPin className="w-4 h-4 text-sand-soft shrink-0 mt-0.5" />
                  <span>{t(siteConfig.contact.address)}</span>
                </li>
              </ul>

              <div className="flex flex-wrap gap-2 pt-2">
                <a
                  href={siteConfig.contact.zaloUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="px-4 py-2 rounded-full bg-coral hover:bg-coral-dark text-white text-xs font-bold transition-colors"
                >
                  Zalo
                </a>
                <a
                  href={siteConfig.contact.facebookUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="px-4 py-2 rounded-full bg-white/15 hover:bg-white/25 text-white text-xs font-bold transition-colors"
                >
                  Facebook
                </a>
                <a
                  href={siteConfig.contact.tiktokUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="px-4 py-2 rounded-full bg-white/15 hover:bg-white/25 text-white text-xs font-bold transition-colors"
                >
                  TikTok {siteConfig.contact.tiktokLabel}
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
