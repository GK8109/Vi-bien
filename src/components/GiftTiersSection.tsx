import { Check, ArrowRight, Sparkles } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { GIFT_TIERS, formatVND, type TierId } from '../data/products';

interface GiftTiersSectionProps {
  selectedTier: TierId;
  onSelectTier: (tierId: TierId) => void;
}

export function GiftTiersSection({ selectedTier, onSelectTier }: GiftTiersSectionProps) {
  const { t } = useLanguage();

  const handleChooseTier = (tierId: TierId) => {
    onSelectTier(tierId);
    const el = document.getElementById('tuy-chinh');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <section id="hop-qua" className="bg-white py-16 sm:py-20 scroll-mt-18">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mx-auto text-center mb-12">
          <span className="inline-block text-xs font-bold uppercase tracking-widest text-teal mb-2">
            {t({ vi: '03 phiên bản hộp quà', en: '03 Gift Box Editions' })}
          </span>
          <h2 className="font-display text-3xl sm:text-4xl font-bold text-ocean leading-tight">
            {t({
              vi: 'Linh hoạt ngân sách, tròn đầy giá trị quà tặng',
              en: 'Flexible tiers tailored to every gifting occasion',
            })}
          </h2>
          <p className="text-sm sm:text-base text-muted mt-3 leading-relaxed">
            {t({
              vi: 'Cả 3 phiên bản đều dùng chung tem nhận diện Vị Biển, kèm 02 bưu ảnh ngẫu nhiên, 01 quà lưu niệm và mã QR trải nghiệm số. Bạn tự chọn chủng loại và khối lượng hải sản trong phạm vi mức giá.',
              en: 'Every box shares our official Vi Bien seal, 02 surprise postcards, 01 local souvenir, and digital QR story card. Customize your dried seafood mix inside each tier.',
            })}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 lg:gap-7 items-stretch">
          {GIFT_TIERS.map((tier) => {
            const isActive = selectedTier === tier.id;
            return (
              <article
                key={tier.id}
                className={`flex flex-col rounded-3xl overflow-hidden transition-all duration-300 ${
                  tier.popular
                    ? 'bg-cream border-2 border-coral shadow-xl shadow-coral/12 lg:-translate-y-2'
                    : isActive
                    ? 'bg-cream border-2 border-teal shadow-lg'
                    : 'bg-cream/60 border border-ocean/12 shadow-sm hover:shadow-md'
                }`}
              >
                <div className="relative overflow-hidden">
                  <img
                    src={tier.image}
                    alt={t({
                      vi: `Hộp quà Vị Biển phiên bản ${tier.name.vi}`,
                      en: `Vi Bien ${tier.name.en} gift box`,
                    })}
                    className="w-full aspect-[4/3] object-cover transition-transform duration-500 hover:scale-105"
                  />
                  {tier.badge && (
                    <span
                      className={`absolute top-4 left-4 inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-bold shadow ${
                        tier.popular
                          ? 'bg-coral text-white'
                          : 'bg-white/95 text-ocean border border-ocean/10'
                      }`}
                    >
                      {tier.popular && <Sparkles className="w-3 h-3" />}
                      {t(tier.badge)}
                    </span>
                  )}
                </div>

                <div className="flex flex-col flex-1 p-6">
                  <div className="flex items-baseline justify-between gap-3">
                    <h3 className="font-display text-2xl font-bold text-ocean">{t(tier.name)}</h3>
                    <div className="text-right">
                      <span className="text-2xl font-bold text-coral">{formatVND(tier.price)}</span>
                      <span className="block text-[11px] text-muted font-medium">
                        {t({ vi: '/ hộp', en: '/ box' })}
                      </span>
                    </div>
                  </div>

                  <p className="text-xs font-semibold uppercase tracking-wide text-teal mt-1.5">
                    {t(tier.positioning)}
                  </p>
                  <p className="text-sm text-muted leading-relaxed mt-3">{t(tier.summary)}</p>

                  <ul className="space-y-2.5 mt-5 mb-6 flex-1">
                    {tier.highlights.map((item, idx) => (
                      <li key={idx} className="flex items-start gap-2.5 text-sm text-ink/90">
                        <span className="mt-0.5 shrink-0 w-5 h-5 rounded-full bg-teal/15 text-teal flex items-center justify-center">
                          <Check className="w-3 h-3 stroke-[2.5]" />
                        </span>
                        <span>{t(item)}</span>
                      </li>
                    ))}
                  </ul>

                  <button
                    type="button"
                    onClick={() => handleChooseTier(tier.id)}
                    className={`w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full text-sm font-semibold transition-all cursor-pointer ${
                      tier.popular
                        ? 'bg-coral hover:bg-coral-dark text-white shadow-md shadow-coral/20'
                        : 'bg-ocean hover:bg-ocean-light text-white'
                    }`}
                  >
                    <span>
                      {t({
                        vi: `Tùy chỉnh gói ${tier.name.vi}`,
                        en: `Customize ${tier.name.en} Box`,
                      })}
                    </span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </article>
            );
          })}
        </div>

        {/* Transparent confirmation note from PDF */}
        <div className="mt-8 text-center">
          <p className="inline-flex items-center gap-2 text-xs sm:text-sm text-muted bg-cream-dark/70 px-4 py-2.5 rounded-full border border-ocean/10">
            <Check className="w-4 h-4 text-teal shrink-0" />
            {t({
              vi: 'Nhóm luôn xác nhận thành phần, nguồn gốc, hạn sử dụng và hướng dẫn bảo quản với khách trước khi đóng gói.',
              en: 'We confirm every ingredient, source, expiry date, and storage note with you before packing.',
            })}
          </p>
        </div>
      </div>
    </section>
  );
}
