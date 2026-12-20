import { useState, useMemo } from 'react';
import {
  Plus,
  Minus,
  RotateCcw,
  Sparkles,
  Check,
  Copy,
  X,
  Info,
  Package,
  ShieldCheck,
  ArrowUpRight,
  Gift,
  MessageSquareHeart,
} from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import {
  GIFT_TIERS,
  SEAFOOD_ITEMS,
  GIFT_OCCASIONS,
  formatVND,
  type TierId,
  type GiftTier,
} from '../data/products';
import { siteConfig } from '../data/siteConfig';

interface BoxBuilderSectionProps {
  selectedTier: TierId;
  onSelectTier: (tierId: TierId) => void;
  quantities: Record<string, number>;
  onChangeQuantity: (itemId: string, delta: number) => void;
  onApplyPreset: (tierId: TierId) => void;
  onClearSelection: () => void;
}

export function BoxBuilderSection({
  selectedTier,
  onSelectTier,
  quantities,
  onChangeQuantity,
  onApplyPreset,
  onClearSelection,
}: BoxBuilderSectionProps) {
  const { t } = useLanguage();
  const [occasionIdx, setOccasionIdx] = useState(0);
  const [giftNote, setGiftNote] = useState('');
  const [budgetNotice, setBudgetNotice] = useState<string | null>(null);
  const [infoItemId, setInfoItemId] = useState<string | null>(null);

  // Order consultation modal state
  const [modalOpen, setModalOpen] = useState(false);
  const [customerName, setCustomerName] = useState('');
  const [customerPhone, setCustomerPhone] = useState('');
  const [fulfillment, setFulfillment] = useState<'pickup' | 'ship'>('pickup');
  const [customerNote, setCustomerNote] = useState('');
  const [formError, setFormError] = useState<string | null>(null);
  const [generatedCode, setGeneratedCode] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  const tier: GiftTier = useMemo(
    () => GIFT_TIERS.find((item) => item.id === selectedTier) ?? GIFT_TIERS[1],
    [selectedTier]
  );

  const { usedBudget, totalGrams, chosenItems, totalPacks } = useMemo(() => {
    let used = 0;
    let grams = 0;
    let packs = 0;
    const list: { item: (typeof SEAFOOD_ITEMS)[number]; qty: number }[] = [];
    for (const item of SEAFOOD_ITEMS) {
      const qty = quantities[item.id] ?? 0;
      if (qty > 0) {
        used += item.creditValue * qty;
        grams += item.weightGrams * qty;
        packs += qty;
        list.push({ item, qty });
      }
    }
    return { usedBudget: used, totalGrams: grams, chosenItems: list, totalPacks: packs };
  }, [quantities]);

  const remainingBudget = tier.seafoodAllowance - usedBudget;
  const fillPercent = Math.min(100, Math.round((usedBudget / tier.seafoodAllowance) * 100));

  const nextTier =
    tier.id === 'standard'
      ? GIFT_TIERS[1]
      : tier.id === 'special'
      ? GIFT_TIERS[2]
      : null;

  const handleAdd = (itemId: string) => {
    const item = SEAFOOD_ITEMS.find((s) => s.id === itemId);
    if (!item) return;
    if (usedBudget + item.creditValue > tier.seafoodAllowance) {
      setBudgetNotice(
        t({
          vi: `Gói ${tier.name.vi} còn hạn mức ${formatVND(remainingBudget)}. Bạn có thể bỏ bớt món hoặc nâng lên gói lớn hơn để thêm "${item.name.vi}".`,
          en: `${tier.name.en} has ${formatVND(remainingBudget)} remaining. Remove an item or upgrade to add "${item.name.en}".`,
        })
      );
      return;
    }
    setBudgetNotice(null);
    onChangeQuantity(itemId, 1);
  };

  const handleRemove = (itemId: string) => {
    setBudgetNotice(null);
    onChangeQuantity(itemId, -1);
  };

  const handleTierSwitch = (next: TierId) => {
    setBudgetNotice(null);
    onSelectTier(next);
  };

  const buildOrderSummaryText = (code?: string) => {
    const lines = [
      `[${t(siteConfig.brandName)}] ${t({ vi: 'Yêu cầu tư vấn hộp quà', en: 'Gift Box Consultation' })}${code ? ` #${code}` : ''}`,
      `${t({ vi: 'Phiên bản', en: 'Tier' })}: ${t(tier.name)} (${formatVND(tier.price)})`,
      `${t({ vi: 'Dịp tặng', en: 'Occasion' })}: ${t(GIFT_OCCASIONS[occasionIdx])}`,
      `${t({ vi: 'Hải sản đã chọn', en: 'Selected seafood' })} (${totalGrams}g):`,
      ...chosenItems.map(
        ({ item, qty }) => `- ${t(item.name)} (${item.weightGrams}g) × ${qty}`
      ),
      `${t({ vi: 'Kèm theo', en: 'Included' })}: 02 ${t({ vi: 'bưu ảnh ngẫu nhiên', en: 'random postcards' })}, 01 ${t({ vi: 'quà lưu niệm', en: 'souvenir' })}, ${t({ vi: 'tem & thẻ QR', en: 'seal & QR card' })}`,
    ];
    if (giftNote.trim()) {
      lines.push(`${t({ vi: 'Lời chúc', en: 'Card note' })}: ${giftNote.trim()}`);
    }
    if (customerName.trim()) {
      lines.push(`${t({ vi: 'Khách hàng', en: 'Customer' })}: ${customerName.trim()} - ${customerPhone.trim()}`);
      lines.push(
        `${t({ vi: 'Nhận hàng', en: 'Fulfillment' })}: ${
          fulfillment === 'pickup'
            ? t({ vi: 'Nhận trực tiếp tại Trần Đề', en: 'Pickup in Tran De' })
            : t({ vi: 'Giao hàng toàn quốc', en: 'Nationwide shipping' })
        }`
      );
    }
    if (customerNote.trim()) {
      lines.push(`${t({ vi: 'Ghi chú', en: 'Note' })}: ${customerNote.trim()}`);
    }
    return lines.join('\n');
  };

  const handleOpenModal = () => {
    setFormError(null);
    setGeneratedCode(null);
    setCopied(false);
    setModalOpen(true);
  };

  const handleSubmitOrder = (e: React.FormEvent) => {
    e.preventDefault();
    if (!customerName.trim()) {
      setFormError(t({ vi: 'Vui lòng nhập họ tên để nhóm tiện liên hệ.', en: 'Please enter your name.' }));
      return;
    }
    if (customerPhone.trim().length < 8) {
      setFormError(
        t({ vi: 'Vui lòng nhập số điện thoại hoặc Zalo hợp lệ.', en: 'Please enter a valid phone/Zalo number.' })
      );
      return;
    }
    setFormError(null);
    const randomNum = Math.floor(1000 + Math.random() * 9000);
    setGeneratedCode(`VB-2027-${randomNum}`);
  };

  const handleCopySummary = async () => {
    const text = buildOrderSummaryText(generatedCode ?? undefined);
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      // Fallback for non-secure contexts
      const ta = document.createElement('textarea');
      ta.value = text;
      document.body.appendChild(ta);
      ta.select();
      document.execCommand('copy');
      document.body.removeChild(ta);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    }
  };

  const activeInfoItem = infoItemId ? SEAFOOD_ITEMS.find((s) => s.id === infoItemId) : null;

  return (
    <section id="tuy-chinh" className="bg-cream-dark/55 py-16 sm:py-20 scroll-mt-18 border-y border-ocean/8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div className="max-w-2xl">
            <span className="inline-block text-xs font-bold uppercase tracking-widest text-coral mb-2">
              {t({ vi: 'Cá nhân hóa hộp quà', en: 'Personalize Your Box' })}
            </span>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-ocean leading-tight">
              {t({
                vi: 'Tự chọn hải sản khô theo sở thích & ngân sách',
                en: 'Build your dried seafood mix to taste & budget',
              })}
            </h2>
            <p className="text-sm sm:text-base text-muted mt-2.5 leading-relaxed">
              {t({
                vi: 'Điểm khác biệt của Vị Biển: không bị đóng khung thành phần cố định. Hãy chọn phiên bản và phối các loại khô bạn yêu thích.',
                en: 'No fixed bundles required — pick a box tier below and tailor each coastal specialty pack to your liking.',
              })}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => {
                setBudgetNotice(null);
                onApplyPreset(selectedTier);
              }}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-white hover:bg-sand-soft/40 border border-ocean/15 text-xs sm:text-sm font-semibold text-ocean transition-colors cursor-pointer"
            >
              <Sparkles className="w-4 h-4 text-sand" />
              {t({ vi: 'Áp dụng gợi ý bán chạy', en: 'Apply popular mix' })}
            </button>
            <button
              type="button"
              onClick={() => {
                setBudgetNotice(null);
                onClearSelection();
              }}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-white/80 hover:bg-white border border-ocean/15 text-xs sm:text-sm font-medium text-muted hover:text-ocean transition-colors cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              {t({ vi: 'Làm mới', en: 'Reset' })}
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Builder Controls */}
          <div className="lg:col-span-7 xl:col-span-8 space-y-6">
            {/* Step 1: Tier Switcher */}
            <div className="bg-white rounded-3xl p-5 sm:p-6 border border-ocean/10 shadow-sm">
              <div className="text-xs font-bold uppercase tracking-wider text-teal mb-3">
                {t({ vi: 'Bước 1 · Chọn phiên bản hộp quà', en: 'Step 1 · Select gift box tier' })}
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                {GIFT_TIERS.map((item) => {
                  const active = item.id === selectedTier;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => handleTierSwitch(item.id)}
                      className={`text-left rounded-2xl p-4 border-2 transition-all cursor-pointer ${
                        active
                          ? 'border-coral bg-coral/5 shadow-sm'
                          : 'border-ocean/10 bg-cream/40 hover:border-ocean/25'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-display font-bold text-ocean">{t(item.name)}</span>
                        {active && (
                          <span className="w-5 h-5 rounded-full bg-coral text-white flex items-center justify-center">
                            <Check className="w-3 h-3 stroke-[3]" />
                          </span>
                        )}
                      </div>
                      <div className="text-lg font-bold text-coral mt-1">{formatVND(item.price)}</div>
                      <div className="text-[11px] text-muted mt-0.5">
                        {t({
                          vi: `Hạn mức hải sản: ${formatVND(item.seafoodAllowance)}`,
                          en: `Seafood budget: ${formatVND(item.seafoodAllowance)}`,
                        })}
                      </div>
                    </button>
                  );
                })}
              </div>

              {/* Budget progress meter */}
              <div className="mt-5 pt-4 border-t border-ocean/8">
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs sm:text-sm mb-2">
                  <span className="font-semibold text-ocean">
                    {t({
                      vi: `Hạn mức hải sản đã chọn: ${formatVND(usedBudget)} / ${formatVND(tier.seafoodAllowance)}`,
                      en: `Seafood budget used: ${formatVND(usedBudget)} / ${formatVND(tier.seafoodAllowance)}`,
                    })}
                  </span>
                  <span className="font-bold text-teal">
                    {t({
                      vi: `Còn lại ${formatVND(Math.max(0, remainingBudget))}`,
                      en: `${formatVND(Math.max(0, remainingBudget))} left`,
                    })}
                  </span>
                </div>
                <div className="h-3 rounded-full bg-cream-dark overflow-hidden">
                  <div
                    className={`h-full rounded-full transition-all duration-300 ${
                      fillPercent >= 90 ? 'bg-coral' : fillPercent >= 50 ? 'bg-teal' : 'bg-sand'
                    }`}
                    style={{ width: `${fillPercent}%` }}
                  />
                </div>
                {budgetNotice && (
                  <div className="mt-3 flex flex-wrap items-center justify-between gap-2 rounded-xl bg-coral/10 border border-coral/25 px-3.5 py-2.5 text-xs text-coral-dark font-medium">
                    <span>{budgetNotice}</span>
                    {nextTier && (
                      <button
                        type="button"
                        onClick={() => handleTierSwitch(nextTier.id)}
                        className="inline-flex items-center gap-1 font-bold underline underline-offset-2 text-ocean cursor-pointer"
                      >
                        {t({
                          vi: `Nâng lên ${nextTier.name.vi} (${formatVND(nextTier.price)})`,
                          en: `Upgrade to ${nextTier.name.en} (${formatVND(nextTier.price)})`,
                        })}
                        <ArrowUpRight className="w-3.5 h-3.5" />
                      </button>
                    )}
                  </div>
                )}
              </div>
            </div>

            {/* Step 2: Seafood Selector Grid */}
            <div className="bg-white rounded-3xl p-5 sm:p-6 border border-ocean/10 shadow-sm">
              <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
                <div className="text-xs font-bold uppercase tracking-wider text-teal">
                  {t({ vi: 'Bước 2 · Phối hải sản khô đặc sản', en: 'Step 2 · Mix your dried seafood' })}
                </div>
                <span className="text-[11px] text-muted">
                  {t({
                    vi: '* Giá trị quy đổi minh họa — xác nhận lại theo mùa vụ',
                    en: '* Reference credit values — confirmed by season',
                  })}
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {SEAFOOD_ITEMS.map((item) => {
                  const qty = quantities[item.id] ?? 0;
                  const canAddMore = usedBudget + item.creditValue <= tier.seafoodAllowance;
                  return (
                    <div
                      key={item.id}
                      className={`rounded-2xl p-4 border transition-all flex flex-col justify-between gap-3 ${
                        qty > 0
                          ? 'border-teal bg-teal/[0.04] shadow-sm'
                          : 'border-ocean/10 bg-cream/35 hover:border-ocean/25'
                      }`}
                    >
                      <div className="flex items-start gap-3">
                        <img
                          src={item.image}
                          alt={t(item.name)}
                          className="w-18 h-18 rounded-xl object-cover shrink-0 border border-ocean/10"
                        />
                        <div className="min-w-0 flex-1">
                          <div className="flex items-start justify-between gap-1.5">
                            <span className="inline-block text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full bg-sand-soft/80 text-ocean mb-1">
                              {t(item.tag)}
                            </span>
                            <button
                              type="button"
                              onClick={() => setInfoItemId(item.id)}
                              className="p-1 text-muted hover:text-ocean transition-colors cursor-pointer"
                              aria-label={t({
                                vi: `Xem thông tin ${item.name.vi}`,
                                en: `View details for ${item.name.en}`,
                              })}
                            >
                              <Info className="w-4 h-4" />
                            </button>
                          </div>
                          <h3 className="font-display font-bold text-ocean text-base leading-snug">
                            {t(item.name)}
                          </h3>
                          <div className="text-xs text-muted mt-0.5">
                            {item.weightGrams}g ·{' '}
                            <span className="font-semibold text-coral">
                              {formatVND(item.creditValue)}
                            </span>
                          </div>
                        </div>
                      </div>

                      <p className="text-xs text-muted leading-relaxed">{t(item.shortDesc)}</p>

                      <div className="flex items-center justify-between gap-2 pt-2 border-t border-ocean/8">
                        <span className="text-[11px] font-medium text-teal truncate">
                          {t(item.origin)}
                        </span>
                        <div className="inline-flex items-center gap-1.5 shrink-0">
                          <button
                            type="button"
                            onClick={() => handleRemove(item.id)}
                            disabled={qty === 0}
                            className="w-8 h-8 rounded-full border border-ocean/20 bg-white flex items-center justify-center text-ocean hover:bg-cream-dark disabled:opacity-35 disabled:cursor-not-allowed transition-colors cursor-pointer"
                            aria-label={t({ vi: 'Giảm số lượng', en: 'Decrease quantity' })}
                          >
                            <Minus className="w-3.5 h-3.5" />
                          </button>
                          <span className="min-w-6 text-center text-sm font-bold text-ocean">
                            {qty}
                          </span>
                          <button
                            type="button"
                            onClick={() => handleAdd(item.id)}
                            className={`w-8 h-8 rounded-full flex items-center justify-center transition-colors cursor-pointer ${
                              canAddMore
                                ? 'bg-ocean hover:bg-ocean-light text-white'
                                : 'bg-ocean/20 text-ocean/70 hover:bg-coral/20 hover:text-coral-dark'
                            }`}
                            aria-label={t({ vi: 'Tăng số lượng', en: 'Increase quantity' })}
                          >
                            <Plus className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Step 3: Occasion & Personal Message */}
            <div className="bg-white rounded-3xl p-5 sm:p-6 border border-ocean/10 shadow-sm">
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-teal mb-3">
                <MessageSquareHeart className="w-4 h-4" />
                {t({ vi: 'Bước 3 · Dịp tặng & lời chúc đính kèm', en: 'Step 3 · Occasion & greeting card note' })}
              </div>

              <div className="flex flex-wrap gap-2 mb-4">
                {GIFT_OCCASIONS.map((occ, idx) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => setOccasionIdx(idx)}
                    className={`px-3.5 py-2 rounded-full text-xs sm:text-sm font-medium border transition-all cursor-pointer ${
                      occasionIdx === idx
                        ? 'bg-ocean text-white border-ocean shadow-sm'
                        : 'bg-cream/60 text-ink/80 border-ocean/15 hover:border-ocean/35'
                    }`}
                  >
                    {t(occ)}
                  </button>
                ))}
              </div>

              <label className="block">
                <span className="text-xs font-semibold text-ocean mb-1.5 block">
                  {t({
                    vi: 'Lời nhắn viết tay lên thiệp / bưu ảnh (không bắt buộc)',
                    en: 'Optional handwritten card note',
                  })}
                </span>
                <textarea
                  value={giftNote}
                  onChange={(e) => setGiftNote(e.target.value)}
                  maxLength={180}
                  rows={2}
                  placeholder={t({
                    vi: 'Ví dụ: Chúc gia đình luôn dồi dào sức khỏe — gửi chút vị biển Trần Đề!',
                    en: 'E.g. Sending warm wishes and a taste of Tran De from our trip!',
                  })}
                  className="w-full rounded-2xl border border-ocean/15 bg-cream/40 px-4 py-3 text-sm text-ink placeholder:text-muted/60 focus:outline-none focus:ring-2 focus:ring-teal/30 focus:border-teal"
                />
              </label>
            </div>
          </div>

          {/* Right Sticky Box Preview */}
          <aside className="lg:col-span-5 xl:col-span-4 lg:sticky lg:top-24">
            <div className="bg-ocean text-white rounded-3xl overflow-hidden shadow-xl shadow-ocean/20 border border-white/10">
              <div className="relative h-44 overflow-hidden">
                <img
                  src={tier.image}
                  alt={t(tier.name)}
                  className="w-full h-full object-cover opacity-90"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-ocean via-ocean/40 to-transparent" />
                <div className="absolute bottom-3 left-5 right-5 flex items-end justify-between gap-2">
                  <div>
                    <span className="text-[11px] uppercase tracking-wider font-bold text-sand-soft">
                      {t({ vi: 'Xem trước hộp quà', en: 'Live Box Preview' })}
                    </span>
                    <h3 className="font-display text-2xl font-bold leading-tight">
                      {t({ vi: `Hộp ${tier.name.vi}`, en: `${tier.name.en} Box` })}
                    </h3>
                  </div>
                  <div className="text-right">
                    <div className="text-2xl font-bold text-sand-soft">{formatVND(tier.price)}</div>
                    <div className="text-[11px] text-white/75">{totalGrams}g · {totalPacks} {t({ vi: 'gói', en: 'packs' })}</div>
                  </div>
                </div>
              </div>

              <div className="p-5 sm:p-6 space-y-5">
                {/* Selected Seafood List */}
                <div>
                  <div className="flex items-center justify-between text-xs font-semibold uppercase tracking-wider text-white/70 mb-2.5">
                    <span>{t({ vi: 'Hải sản khô đã chọn', en: 'Selected Dried Seafood' })}</span>
                    <span>
                      {formatVND(usedBudget)} / {formatVND(tier.seafoodAllowance)}
                    </span>
                  </div>

                  {chosenItems.length === 0 ? (
                    <div className="rounded-2xl bg-white/8 border border-dashed border-white/25 px-4 py-5 text-center text-xs text-white/75">
                      {t({
                        vi: 'Bạn chưa chọn món nào. Hãy nhấn nút + bên trái hoặc chọn "Áp dụng gợi ý bán chạy".',
                        en: 'No items yet. Tap + on the left or click "Apply popular mix".',
                      })}
                    </div>
                  ) : (
                    <ul className="space-y-2 max-h-56 overflow-y-auto custom-scroll pr-1">
                      {chosenItems.map(({ item, qty }) => (
                        <li
                          key={item.id}
                          className="flex items-center justify-between gap-2 rounded-xl bg-white/10 px-3 py-2 text-xs sm:text-sm"
                        >
                          <div className="min-w-0">
                            <div className="font-medium truncate">{t(item.name)}</div>
                            <div className="text-[11px] text-white/70">
                              {item.weightGrams * qty}g · ×{qty}
                            </div>
                          </div>
                          <span className="font-semibold text-sand-soft shrink-0">
                            {formatVND(item.creditValue * qty)}
                          </span>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>

                {/* Fixed Signature Extras */}
                <div className="pt-4 border-t border-white/15">
                  <div className="text-xs font-semibold uppercase tracking-wider text-white/70 mb-2.5">
                    {t({ vi: 'Tặng kèm mặc định trong hộp', en: 'Always Included in Your Box' })}
                  </div>
                  <ul className="space-y-2 text-xs text-white/90">
                    <li className="flex items-center gap-2">
                      <Gift className="w-3.5 h-3.5 text-sand-soft shrink-0" />
                      {t({
                        vi: '02 bưu ảnh Trần Đề chọn ngẫu nhiên',
                        en: '02 random Tran De illustrated postcards',
                      })}
                    </li>
                    <li className="flex items-center gap-2">
                      <Package className="w-3.5 h-3.5 text-sand-soft shrink-0" />
                      {t({
                        vi: '01 quà lưu niệm biển & bao bì thân thiện',
                        en: '01 local coastal keepsake & eco box',
                      })}
                    </li>
                    <li className="flex items-center gap-2">
                      <ShieldCheck className="w-3.5 h-3.5 text-sand-soft shrink-0" />
                      {t({
                        vi: 'Tem nhận diện Vị Biển & thẻ mã QR số',
                        en: 'Official brand seal & digital QR story card',
                      })}
                    </li>
                  </ul>
                </div>

                {giftNote.trim() && (
                  <div className="rounded-xl bg-sand/15 border border-sand/30 px-3.5 py-2.5 text-xs italic text-sand-soft">
                    “{giftNote.trim()}”
                  </div>
                )}

                <button
                  type="button"
                  onClick={handleOpenModal}
                  disabled={chosenItems.length === 0}
                  className="w-full inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-full bg-coral hover:bg-coral-dark disabled:bg-white/15 disabled:text-white/45 text-white font-semibold text-sm shadow-lg transition-all cursor-pointer disabled:cursor-not-allowed"
                >
                  <Check className="w-4 h-4" />
                  <span>
                    {t({
                      vi: 'Xác nhận cấu hình & đặt tư vấn',
                      en: 'Confirm Box & Request Consultation',
                    })}
                  </span>
                </button>

                <p className="text-[11px] text-white/65 text-center leading-relaxed">
                  {t({
                    vi: 'Đây là giai đoạn mẫu thử — không thu tiền trực tuyến. Nhóm sẽ liên hệ xác nhận nguồn gốc, HSD trước khi đóng gói.',
                    en: 'Pilot prototype — no online payment charged. Our team confirms sourcing & expiry before packing.',
                  })}
                </p>
              </div>
            </div>
          </aside>
        </div>
      </div>

      {/* Quick Item Info Modal */}
      {activeInfoItem && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-ocean-dark/60 backdrop-blur-sm"
          onClick={() => setInfoItemId(null)}
        >
          <div
            className="w-full max-w-md bg-cream rounded-3xl overflow-hidden shadow-2xl border border-ocean/15 animate-modal-in"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative h-44">
              <img
                src={activeInfoItem.image}
                alt={t(activeInfoItem.name)}
                className="w-full h-full object-cover"
              />
              <button
                type="button"
                onClick={() => setInfoItemId(null)}
                className="absolute top-3 right-3 w-8 h-8 rounded-full bg-ocean-dark/70 hover:bg-ocean-dark text-white flex items-center justify-center cursor-pointer"
                aria-label={t({ vi: 'Đóng', en: 'Close' })}
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="p-6 space-y-3">
              <span className="inline-block text-[11px] font-bold uppercase tracking-wider text-coral">
                {t(activeInfoItem.origin)}
              </span>
              <h3 className="font-display text-2xl font-bold text-ocean">{t(activeInfoItem.name)}</h3>
              <p className="text-sm text-muted leading-relaxed">{t(activeInfoItem.shortDesc)}</p>
              <div className="space-y-2 pt-3 border-t border-ocean/10 text-xs sm:text-sm">
                <div>
                  <span className="font-semibold text-ocean">{t({ vi: 'Khối lượng: ', en: 'Weight: ' })}</span>
                  {activeInfoItem.weightGrams}g ({formatVND(activeInfoItem.creditValue)})
                </div>
                <div>
                  <span className="font-semibold text-ocean">{t({ vi: 'Hạn sử dụng: ', en: 'Shelf life: ' })}</span>
                  {t(activeInfoItem.shelfLife)}
                </div>
                <div>
                  <span className="font-semibold text-ocean">{t({ vi: 'Bảo quản: ', en: 'Storage: ' })}</span>
                  {t(activeInfoItem.storage)}
                </div>
                <div>
                  <span className="font-semibold text-ocean">{t({ vi: 'Gợi ý chế biến: ', en: 'Serving tip: ' })}</span>
                  {t(activeInfoItem.servingTip)}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Order Consultation Modal */}
      {modalOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-ocean-dark/65 backdrop-blur-sm overflow-y-auto"
          onClick={() => setModalOpen(false)}
        >
          <div
            className="w-full max-w-lg bg-white rounded-3xl shadow-2xl border border-ocean/15 overflow-hidden animate-modal-in my-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="bg-ocean text-white px-6 py-4 flex items-center justify-between">
              <div>
                <div className="text-[11px] uppercase tracking-wider font-bold text-sand-soft">
                  {t({ vi: 'Xác nhận hộp quà mẫu', en: 'Confirm Prototype Box' })}
                </div>
                <h3 className="font-display text-xl font-bold">
                  {t({
                    vi: `Hộp ${tier.name.vi} · ${formatVND(tier.price)}`,
                    en: `${tier.name.en} Box · ${formatVND(tier.price)}`,
                  })}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setModalOpen(false)}
                className="w-8 h-8 rounded-full bg-white/15 hover:bg-white/25 flex items-center justify-center cursor-pointer"
                aria-label={t({ vi: 'Đóng hộp thoại', en: 'Close dialog' })}
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="p-6">
              {!generatedCode ? (
                <form onSubmit={handleSubmitOrder} className="space-y-4">
                  <div className="rounded-2xl bg-cream p-3.5 text-xs text-ink/90 border border-ocean/10">
                    <div className="font-bold text-ocean mb-1">
                      {t({ vi: 'Thành phần đã chọn:', en: 'Your selected items:' })}
                    </div>
                    <p className="leading-relaxed">
                      {chosenItems.map(({ item, qty }) => `${t(item.name)} ×${qty}`).join(', ')} + 02{' '}
                      {t({ vi: 'bưu ảnh', en: 'postcards' })} + 01{' '}
                      {t({ vi: 'quà lưu niệm', en: 'keepsake' })} + QR.
                    </p>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <label className="block">
                      <span className="text-xs font-semibold text-ocean mb-1 block">
                        {t({ vi: 'Họ và tên *', en: 'Full name *' })}
                      </span>
                      <input
                        type="text"
                        value={customerName}
                        onChange={(e) => setCustomerName(e.target.value)}
                        placeholder={t({ vi: 'Nguyễn Văn A', en: 'Your name' })}
                        className="w-full rounded-xl border border-ocean/20 px-3.5 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-teal/30"
                      />
                    </label>
                    <label className="block">
                      <span className="text-xs font-semibold text-ocean mb-1 block">
                        {t({ vi: 'Số điện thoại / Zalo *', en: 'Phone / Zalo *' })}
                      </span>
                      <input
                        type="tel"
                        value={customerPhone}
                        onChange={(e) => setCustomerPhone(e.target.value)}
                        placeholder="09xx xxx xxx"
                        className="w-full rounded-xl border border-ocean/20 px-3.5 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-teal/30"
                      />
                    </label>
                  </div>

                  <div>
                    <span className="text-xs font-semibold text-ocean mb-1.5 block">
                      {t({ vi: 'Hình thức nhận hộp quà', en: 'Fulfillment preference' })}
                    </span>
                    <div className="grid grid-cols-2 gap-2.5">
                      <button
                        type="button"
                        onClick={() => setFulfillment('pickup')}
                        className={`px-3 py-2.5 rounded-xl text-xs sm:text-sm font-medium border cursor-pointer ${
                          fulfillment === 'pickup'
                            ? 'bg-teal/10 border-teal text-teal font-semibold'
                            : 'bg-cream/50 border-ocean/15 text-muted'
                        }`}
                      >
                        {t({ vi: 'Nhận tại Trần Đề', en: 'Pickup in Tran De' })}
                      </button>
                      <button
                        type="button"
                        onClick={() => setFulfillment('ship')}
                        className={`px-3 py-2.5 rounded-xl text-xs sm:text-sm font-medium border cursor-pointer ${
                          fulfillment === 'ship'
                            ? 'bg-teal/10 border-teal text-teal font-semibold'
                            : 'bg-cream/50 border-ocean/15 text-muted'
                        }`}
                      >
                        {t({ vi: 'Giao hàng toàn quốc', en: 'Nationwide shipping' })}
                      </button>
                    </div>
                  </div>

                  <label className="block">
                    <span className="text-xs font-semibold text-ocean mb-1 block">
                      {t({ vi: 'Ghi chú thêm (nếu có)', en: 'Additional notes (optional)' })}
                    </span>
                    <textarea
                      value={customerNote}
                      onChange={(e) => setCustomerNote(e.target.value)}
                      rows={2}
                      placeholder={t({
                        vi: 'Thời gian nhận mong muốn, ít mặn, xuất hóa đơn tổ chức...',
                        en: 'Preferred pickup time, milder seasoning, corporate order...',
                      })}
                      className="w-full rounded-xl border border-ocean/20 px-3.5 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-teal/30"
                    />
                  </label>

                  {formError && (
                    <div className="text-xs font-medium text-coral-dark bg-coral/10 rounded-xl px-3.5 py-2">
                      {formError}
                    </div>
                  )}

                  <button
                    type="submit"
                    className="w-full py-3 rounded-full bg-coral hover:bg-coral-dark text-white font-semibold text-sm shadow-md transition-colors cursor-pointer"
                  >
                    {t({ vi: 'Tạo mã đơn tư vấn mẫu', en: 'Generate Consultation Order Code' })}
                  </button>
                </form>
              ) : (
                <div className="space-y-4 text-center">
                  <div className="w-14 h-14 mx-auto rounded-full bg-teal/15 text-teal flex items-center justify-center">
                    <Check className="w-7 h-7 stroke-[2.5]" />
                  </div>
                  <div>
                    <div className="text-xs font-bold uppercase tracking-wider text-teal">
                      {t({ vi: 'Đã lưu cấu hình mẫu thành công', en: 'Prototype Box Saved' })}
                    </div>
                    <h4 className="font-display text-2xl font-bold text-ocean mt-1">
                      {generatedCode}
                    </h4>
                  </div>
                  <p className="text-xs sm:text-sm text-muted leading-relaxed">
                    {t({
                      vi: 'Nhóm sẽ xác nhận thành phần, nguồn gốc, hạn sử dụng và hướng dẫn bảo quản trước khi đóng gói. Hãy sao chép tóm tắt dưới đây để gửi nhanh qua Zalo hoặc Facebook của nhóm.',
                      en: 'Our team confirms ingredients, sourcing, expiry dates, and storage notes before packing. Copy the summary below to message us via Zalo or Facebook.',
                    })}
                  </p>

                  <pre className="text-left text-[11px] sm:text-xs bg-cream border border-ocean/10 rounded-2xl p-3.5 whitespace-pre-wrap font-sans text-ink/90 max-h-44 overflow-y-auto custom-scroll">
                    {buildOrderSummaryText(generatedCode)}
                  </pre>

                  <div className="flex flex-col sm:flex-row gap-2.5">
                    <button
                      type="button"
                      onClick={handleCopySummary}
                      className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-3 rounded-full bg-ocean hover:bg-ocean-light text-white text-sm font-semibold transition-colors cursor-pointer"
                    >
                      {copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                      {copied
                        ? t({ vi: 'Đã sao chép tóm tắt!', en: 'Copied summary!' })
                        : t({ vi: 'Sao chép gửi Zalo / FB', en: 'Copy for Zalo / FB' })}
                    </button>
                    <button
                      type="button"
                      onClick={() => setModalOpen(false)}
                      className="px-5 py-3 rounded-full border border-ocean/20 text-ocean text-sm font-semibold hover:bg-cream-dark transition-colors cursor-pointer"
                    >
                      {t({ vi: 'Đóng', en: 'Done' })}
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
