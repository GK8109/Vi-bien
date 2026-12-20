import { useState, useEffect } from 'react';
import {
  MapPin,
  Clock,
  ArrowRight,
  X,
  Utensils,
  ThermometerSnowflake,
  Ship,
  Lightbulb,
  Sparkles,
} from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import {
  PILLARS,
  DISCOVER_STORIES,
  SEAFOOD_RECIPES,
  type PillarId,
  type DiscoverStory,
} from '../data/discoverData';

export function ExploreTranDeSection() {
  const { t } = useLanguage();
  const [activePillar, setActivePillar] = useState<'all' | PillarId>('all');
  const [selectedStory, setSelectedStory] = useState<DiscoverStory | null>(null);

  useEffect(() => {
    if (!selectedStory) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedStory(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [selectedStory]);

  const filteredStories =
    activePillar === 'all'
      ? DISCOVER_STORIES
      : DISCOVER_STORIES.filter((s) => s.pillar === activePillar);

  return (
    <section id="kham-pha" className="bg-white py-16 sm:py-20 scroll-mt-18">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="max-w-3xl mb-10">
          <span className="inline-block text-xs font-bold uppercase tracking-widest text-teal mb-2">
            {t({ vi: 'Trải nghiệm số qua mã QR', en: 'Digital QR Discovery' })}
          </span>
          <h2 className="font-display text-3xl sm:text-4xl font-bold text-ocean leading-tight">
            {t({
              vi: 'Khám phá Trần Đề qua 6 lát cắt văn hóa & ẩm thực',
              en: 'Explore Tran De through 6 cultural & culinary stories',
            })}
          </h2>
          <p className="text-sm sm:text-base text-muted mt-3 leading-relaxed">
            {t({
              vi: 'Khi quét mã QR trên hộp quà Vị Biển, người nhận có thể tiếp tục tìm hiểu về đặc sản, cảnh quan, văn hóa, làng nghề, con người và điểm đến tại Trần Đề ngay cả khi đã kết thúc chuyến đi.',
              en: 'Scanning the QR card extends the gift beyond tasting — unlocking curated stories on specialties, landscapes, culture, craft villages, people, and coastal destinations.',
            })}
          </p>
        </div>

        {/* 6-pillar filter bar */}
        <div
          role="tablist"
          aria-label={t({ vi: 'Lọc chủ đề khám phá Trần Đề', en: 'Filter Tran De topics' })}
          className="flex flex-wrap gap-2 mb-8"
        >
          {PILLARS.map((pillar) => {
            const active = activePillar === pillar.id;
            return (
              <button
                key={pillar.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setActivePillar(pillar.id)}
                className={`px-4 py-2 rounded-full text-xs sm:text-sm font-semibold border transition-all cursor-pointer ${
                  active
                    ? 'bg-ocean text-white border-ocean shadow-sm'
                    : 'bg-cream/60 text-ocean/80 border-ocean/15 hover:bg-cream-dark hover:border-ocean/30'
                }`}
              >
                {t(pillar.label)}
              </button>
            );
          })}
        </div>

        {/* Story Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredStories.map((story) => (
            <article
              key={story.id}
              className="group bg-cream/65 hover:bg-cream rounded-3xl overflow-hidden border border-ocean/10 shadow-sm hover:shadow-lg transition-all flex flex-col cursor-pointer"
              onClick={() => setSelectedStory(story)}
            >
              <div className="relative overflow-hidden">
                <img
                  src={story.image}
                  alt={t(story.title)}
                  className="w-full aspect-[4/3] object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <span className="absolute top-3.5 left-3.5 px-3 py-1 rounded-full bg-white/95 text-ocean text-[11px] font-bold shadow-sm">
                  {t(story.pillarLabel)}
                </span>
              </div>

              <div className="p-5 sm:p-6 flex flex-col flex-1">
                <div className="flex items-center gap-3 text-[11px] text-muted font-medium mb-2">
                  <span className="inline-flex items-center gap-1 truncate">
                    <MapPin className="w-3.5 h-3.5 text-coral shrink-0" />
                    {t(story.location)}
                  </span>
                  <span>•</span>
                  <span className="inline-flex items-center gap-1 shrink-0">
                    <Clock className="w-3.5 h-3.5 text-teal" />
                    {t(story.readTime)}
                  </span>
                </div>

                <h3 className="font-display text-xl font-bold text-ocean leading-snug group-hover:text-coral transition-colors">
                  {t(story.title)}
                </h3>
                <p className="text-sm text-muted leading-relaxed mt-2.5 flex-1">
                  {t(story.excerpt)}
                </p>

                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    setSelectedStory(story);
                  }}
                  className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-teal group-hover:text-coral transition-colors cursor-pointer"
                >
                  <span>{t({ vi: 'Đọc câu chuyện', en: 'Read story' })}</span>
                  <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                </button>
              </div>
            </article>
          ))}
        </div>

        {/* Companion strip: Storage & Recipes + Ferry Traveler Guide */}
        <div
          id="cam-nang-che-bien"
          className="mt-14 pt-12 border-t border-ocean/10 scroll-mt-20 grid grid-cols-1 lg:grid-cols-12 gap-8"
        >
          {/* Left: Recipes & Storage */}
          <div className="lg:col-span-8 space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-coral mb-1">
                  <Utensils className="w-3.5 h-3.5" />
                  {t({ vi: 'Cẩm nang thưởng thức', en: 'Kitchen & Enjoyment Guide' })}
                </div>
                <h3 className="font-display text-2xl sm:text-3xl font-bold text-ocean">
                  {t({
                    vi: 'Cách bảo quản & 3 món ngon từ hải sản khô',
                    en: 'Storage tips & 3 tasty ways to cook dried seafood',
                  })}
                </h3>
              </div>
              <span className="inline-flex items-center gap-1.5 text-xs font-medium text-teal bg-teal/10 px-3 py-1.5 rounded-full">
                <ThermometerSnowflake className="w-3.5 h-3.5" />
                {t({ vi: 'Bảo quản kín, ngăn mát/đông', en: 'Keep sealed, chilled or frozen' })}
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {SEAFOOD_RECIPES.map((rec) => (
                <div
                  key={rec.id}
                  className="bg-cream rounded-2xl p-5 border border-ocean/10 flex flex-col"
                >
                  <div className="flex items-center justify-between text-[11px] font-semibold text-teal mb-2">
                    <span>{t(rec.time)}</span>
                    <span className="px-2 py-0.5 rounded-full bg-white text-ocean border border-ocean/10">
                      {t(rec.difficulty)}
                    </span>
                  </div>
                  <h4 className="font-display text-lg font-bold text-ocean leading-snug">
                    {t(rec.title)}
                  </h4>
                  <p className="text-[11px] font-medium text-coral mt-1.5 mb-3">
                    {t({ vi: 'Hợp nhất: ', en: 'Best with: ' })}
                    {t(rec.bestWith)}
                  </p>
                  <ol className="space-y-1.5 text-xs text-muted leading-relaxed list-decimal list-inside mt-auto">
                    {rec.steps.map((st, idx) => (
                      <li key={idx}>{t(st)}</li>
                    ))}
                  </ol>
                </div>
              ))}
            </div>
          </div>

          {/* Right: Tran De – Con Dao Ferry Traveler Card */}
          <aside className="lg:col-span-4 bg-gradient-to-br from-ocean to-teal text-white rounded-3xl p-6 flex flex-col justify-between shadow-lg">
            <div>
              <div className="w-11 h-11 rounded-2xl bg-white/15 flex items-center justify-center mb-4">
                <Ship className="w-5 h-5 text-sand-soft" />
              </div>
              <div className="text-[11px] font-bold uppercase tracking-wider text-sand-soft mb-1">
                {t({ vi: 'Gợi ý cho hành khách', en: 'Traveler Mini-Guide' })}
              </div>
              <h3 className="font-display text-2xl font-bold leading-snug">
                {t({
                  vi: 'Tuyến tàu cao tốc Trần Đề – Côn Đảo',
                  en: 'Tran De – Con Dao High-Speed Ferry',
                })}
              </h3>
              <ul className="space-y-3 mt-4 text-xs sm:text-sm text-white/90">
                <li className="flex items-start gap-2">
                  <Sparkles className="w-4 h-4 text-sand-soft shrink-0 mt-0.5" />
                  <span>
                    {t({
                      vi: 'Nên có mặt tại bến tàu trước 45–60 phút để làm thủ tục lên tàu thoải mái.',
                      en: 'Arrive 45–60 minutes early for relaxed check-in and boarding.',
                    })}
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <Sparkles className="w-4 h-4 text-sand-soft shrink-0 mt-0.5" />
                  <span>
                    {t({
                      vi: 'Hộp quà Vị Biển hút chân không gọn nhẹ, hạn chế tỏa mùi khi mang trong hành lý.',
                      en: 'Vacuum-sealed packs travel cleanly inside ferry luggage without strong odor.',
                    })}
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <Sparkles className="w-4 h-4 text-sand-soft shrink-0 mt-0.5" />
                  <span>
                    {t({
                      vi: 'Nếu ở lại Trần Đề nửa ngày: ngắm bình minh cảng cá, ghé thưởng thức đặc sản và hoàng hôn Biển Mỏ Ó.',
                      en: 'Half-day stop idea: sunrise at the fishing port, local seafood lunch, and Mo O sunset.',
                    })}
                  </span>
                </li>
              </ul>
            </div>

            <a
              href="#tuy-chinh"
              className="mt-6 inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-full bg-white text-ocean hover:bg-sand-soft text-xs sm:text-sm font-bold transition-colors"
            >
              {t({ vi: 'Chọn hộp quà mang lên tàu', en: 'Pick a travel gift box' })}
              <ArrowRight className="w-4 h-4" />
            </a>
          </aside>
        </div>
      </div>

      {/* Story Detail Modal */}
      {selectedStory && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-ocean-dark/65 backdrop-blur-sm overflow-y-auto"
          onClick={() => setSelectedStory(null)}
        >
          <article
            className="w-full max-w-2xl bg-cream rounded-3xl overflow-hidden shadow-2xl border border-ocean/15 my-auto animate-modal-in"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative">
              <img
                src={selectedStory.image}
                alt={t(selectedStory.title)}
                className="w-full h-56 sm:h-72 object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-ocean-dark/70 via-transparent to-transparent" />
              <button
                type="button"
                onClick={() => setSelectedStory(null)}
                className="absolute top-4 right-4 w-9 h-9 rounded-full bg-ocean-dark/70 hover:bg-ocean-dark text-white flex items-center justify-center cursor-pointer"
                aria-label={t({ vi: 'Đóng bài viết', en: 'Close article' })}
              >
                <X className="w-4 h-4" />
              </button>
              <div className="absolute bottom-4 left-5 right-5 text-white">
                <span className="inline-block px-3 py-1 rounded-full bg-coral text-white text-[11px] font-bold mb-2">
                  {t(selectedStory.pillarLabel)}
                </span>
                <h3 className="font-display text-2xl sm:text-3xl font-bold leading-tight">
                  {t(selectedStory.title)}
                </h3>
              </div>
            </div>

            <div className="p-6 sm:p-8 space-y-4">
              <div className="flex flex-wrap items-center gap-3 text-xs text-muted font-medium pb-3 border-b border-ocean/10">
                <span className="inline-flex items-center gap-1">
                  <MapPin className="w-3.5 h-3.5 text-coral" />
                  {t(selectedStory.location)}
                </span>
                <span>•</span>
                <span className="inline-flex items-center gap-1">
                  <Clock className="w-3.5 h-3.5 text-teal" />
                  {t(selectedStory.readTime)}
                </span>
              </div>

              <div className="space-y-3 text-sm sm:text-base text-ink/90 leading-relaxed">
                {selectedStory.paragraphs.map((p, idx) => (
                  <p key={idx}>{t(p)}</p>
                ))}
              </div>

              <div className="flex items-start gap-3 rounded-2xl bg-sand-soft/45 border border-sand/40 p-4 text-xs sm:text-sm text-ocean">
                <Lightbulb className="w-5 h-5 text-coral shrink-0 mt-0.5" />
                <span>{t(selectedStory.tip)}</span>
              </div>

              <div className="pt-2 flex justify-end">
                <button
                  type="button"
                  onClick={() => setSelectedStory(null)}
                  className="px-5 py-2.5 rounded-full bg-ocean hover:bg-ocean-light text-white text-sm font-semibold transition-colors cursor-pointer"
                >
                  {t({ vi: 'Đóng bài viết', en: 'Close story' })}
                </button>
              </div>
            </div>
          </article>
        </div>
      )}
    </section>
  );
}
