import { useState, useRef } from 'react';
import { QRCodeCanvas } from 'qrcode.react';
import { Shuffle, RotateCw, Download, QrCode, Sparkles, Leaf, ExternalLink } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { POSTCARDS } from '../data/discoverData';
import { siteConfig } from '../data/siteConfig';

interface PostcardsAndQRSectionProps {
  onSimulateQRScan: () => void;
}

export function PostcardsAndQRSection({ onSimulateQRScan }: PostcardsAndQRSectionProps) {
  const { t } = useLanguage();
  const [flippedIds, setFlippedIds] = useState<Record<string, boolean>>({});
  const [drawnIds, setDrawnIds] = useState<string[]>([]);
  const [drawKey, setDrawKey] = useState(0);

  // Initialize QR URL to current page if running on http(s), else defaultPublicUrl
  const [qrBaseUrl, setQrBaseUrl] = useState(() => {
    if (typeof window !== 'undefined' && window.location.protocol.startsWith('http')) {
      return `${window.location.origin}${window.location.pathname}`;
    }
    return siteConfig.defaultPublicUrl;
  });

  const qrContainerRef = useRef<HTMLDivElement>(null);

  const normalizedQrUrl = (() => {
    const clean = qrBaseUrl.trim() || siteConfig.defaultPublicUrl;
    const sep = clean.includes('?') ? '&' : '?';
    return clean.includes('source=qr') ? clean : `${clean}${sep}source=qr`;
  })();

  const toggleFlip = (id: string) => {
    setFlippedIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const handleDrawTwoRandom = () => {
    const indices = [...POSTCARDS.map((p) => p.id)];
    for (let i = indices.length - 1; i > 0; i -= 1) {
      const j = Math.floor(Math.random() * (i + 1));
      [indices[i], indices[j]] = [indices[j], indices[i]];
    }
    const picked = indices.slice(0, 2);
    setDrawnIds(picked);
    setDrawKey((k) => k + 1);
    setFlippedIds((prev) => {
      const next = { ...prev };
      picked.forEach((id) => {
        next[id] = false;
      });
      return next;
    });
  };

  const handleDownloadQR = () => {
    const canvas = qrContainerRef.current?.querySelector('canvas');
    if (!canvas) return;
    // Build a print-friendly white frame PNG with brand caption
    const out = document.createElement('canvas');
    const pad = 48;
    const footer = 90;
    out.width = canvas.width + pad * 2;
    out.height = canvas.height + pad * 2 + footer;
    const ctx = out.getContext('2d');
    if (!ctx) return;

    ctx.fillStyle = '#FAF6EE';
    ctx.fillRect(0, 0, out.width, out.height);
    ctx.strokeStyle = '#0F3554';
    ctx.lineWidth = 6;
    ctx.strokeRect(14, 14, out.width - 28, out.height - 28);

    ctx.fillStyle = '#FFFFFF';
    ctx.fillRect(pad - 10, pad - 10, canvas.width + 20, canvas.height + 20);
    ctx.drawImage(canvas, pad, pad);

    ctx.fillStyle = '#0F3554';
    ctx.font = 'bold 28px Georgia, serif';
    ctx.textAlign = 'center';
    ctx.fillText('VỊ BIỂN · TRẦN ĐỀ', out.width / 2, canvas.height + pad + 42);

    ctx.fillStyle = '#1C6B78';
    ctx.font = '18px sans-serif';
    ctx.fillText(
      t({ vi: 'Quét mã để khám phá câu chuyện quê hương', en: 'Scan to explore Tran De stories' }),
      out.width / 2,
      canvas.height + pad + 72
    );

    const link = document.createElement('a');
    link.download = 'vi-bien-qr-code.png';
    link.href = out.toDataURL('image/png');
    link.click();
  };

  const drawnCards = drawnIds
    .map((id) => POSTCARDS.find((p) => p.id === id))
    .filter((item): item is (typeof POSTCARDS)[number] => Boolean(item));

  return (
    <section
      id="buu-anh-qr"
      className="bg-cream-dark/60 py-16 sm:py-20 scroll-mt-18 border-y border-ocean/8 bg-coastal-dots"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div className="max-w-2xl">
            <span className="inline-block text-xs font-bold uppercase tracking-widest text-coral mb-2">
              {t({ vi: 'Lưu niệm & Kết nối số (Phụ lục 2)', en: 'Keepsakes & QR Station' })}
            </span>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-ocean leading-tight">
              {t({
                vi: 'Bộ sưu tập bưu ảnh 3D & Trạm mã QR thực tế',
                en: '3D Postcard Collection & Live QR Code Station',
              })}
            </h2>
            <p className="text-sm sm:text-base text-muted mt-2.5 leading-relaxed">
              {t({
                vi: 'Mỗi hộp quà có 02 bưu ảnh chọn ngẫu nhiên để tạo bất ngờ cho người nhận. Nhấp vào từng tấm để lật mặt sau đọc lời nhắn!',
                en: 'Every box holds 02 surprise postcards from our 6-card set. Click any card below to flip it and read the coastal note on the back!',
              })}
            </p>
          </div>

          <button
            type="button"
            onClick={handleDrawTwoRandom}
            className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full bg-coral hover:bg-coral-dark text-white text-sm font-semibold shadow-md shadow-coral/20 transition-all cursor-pointer shrink-0"
          >
            <Shuffle className="w-4 h-4" />
            <span>{t({ vi: 'Rút ngẫu nhiên 2 bưu ảnh', en: 'Draw 2 Random Postcards' })}</span>
          </button>
        </div>

        {/* Surprise drawn spotlight */}
        {drawnCards.length === 2 && (
          <div
            key={drawKey}
            className="mb-8 rounded-3xl bg-white border-2 border-sand p-5 sm:p-6 shadow-md animate-draw-reveal"
          >
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-coral mb-3">
              <Sparkles className="w-4 h-4 text-sand" />
              {t({
                vi: 'Mô phỏng mở hộp: 02 bưu ảnh ngẫu nhiên dành cho bạn!',
                en: 'Unboxing preview: Your 02 random surprise postcards!',
              })}
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {drawnCards.map((card) => (
                <div
                  key={card.id}
                  className="flex items-center gap-4 rounded-2xl bg-cream p-3 border border-ocean/10"
                >
                  <img
                    src={card.image}
                    alt={t(card.title)}
                    className="w-24 h-18 rounded-xl object-cover shrink-0 shadow-sm"
                  />
                  <div className="min-w-0">
                    <span className="text-[11px] font-bold text-teal">{card.code}</span>
                    <div className="font-display font-bold text-ocean text-base leading-snug">
                      {t(card.title)}
                    </div>
                    <p className="text-xs text-muted line-clamp-2 mt-0.5">{t(card.backMessage)}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* 6 Interactive 3D Postcards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-14">
          {POSTCARDS.map((card) => {
            const isFlipped = Boolean(flippedIds[card.id]);
            const isDrawn = drawnIds.includes(card.id);
            return (
              <div
                key={card.id}
                role="button"
                tabIndex={0}
                onClick={() => toggleFlip(card.id)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    toggleFlip(card.id);
                  }
                }}
                aria-label={t({
                  vi: `Lật bưu ảnh ${card.title.vi}`,
                  en: `Flip postcard ${card.title.en}`,
                })}
                className="perspective-1000 h-68 cursor-pointer focus:outline-none group"
              >
                <div
                  className={`relative w-full h-full transition-transform duration-500 transform-style-3d ${
                    isFlipped ? 'rotate-y-180' : ''
                  }`}
                >
                  {/* Front */}
                  <div
                    className={`absolute inset-0 backface-hidden rounded-2xl overflow-hidden bg-white p-2.5 shadow-md flex flex-col border-2 transition-colors ${
                      isDrawn ? 'border-coral shadow-coral/20' : 'border-white group-hover:border-sand'
                    }`}
                  >
                    <div className="relative flex-1 rounded-xl overflow-hidden">
                      <img
                        src={card.image}
                        alt={t(card.title)}
                        className="w-full h-full object-cover"
                      />
                      <span className="absolute top-2.5 left-2.5 px-2.5 py-0.5 rounded-full bg-ocean/85 text-white text-[10px] font-bold tracking-wider">
                        {card.code}
                      </span>
                      {isDrawn && (
                        <span className="absolute top-2.5 right-2.5 px-2.5 py-0.5 rounded-full bg-coral text-white text-[10px] font-bold">
                          {t({ vi: 'Đã rút', en: 'Drawn' })}
                        </span>
                      )}
                    </div>
                    <div className="pt-2.5 px-1 flex items-center justify-between gap-2">
                      <div className="min-w-0">
                        <h3 className="font-display font-bold text-ocean text-sm truncate">
                          {t(card.title)}
                        </h3>
                        <p className="text-[11px] text-muted truncate">{t(card.location)}</p>
                      </div>
                      <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-teal shrink-0">
                        <RotateCw className="w-3 h-3" />
                        {t({ vi: 'Lật', en: 'Flip' })}
                      </span>
                    </div>
                  </div>

                  {/* Back */}
                  <div className="absolute inset-0 backface-hidden rotate-y-180 rounded-2xl bg-cream border-2 border-sand/60 shadow-md p-5 flex flex-col justify-between">
                    <div className="flex items-start justify-between gap-3 border-b border-dashed border-ocean/20 pb-3">
                      <div>
                        <div className="text-[10px] font-bold uppercase tracking-widest text-coral">
                          {t({ vi: 'Bưu ảnh Trần Đề', en: 'Tran De Postcard' })} · {card.code}
                        </div>
                        <div className="font-display font-bold text-ocean text-base mt-0.5">
                          {t(card.title)}
                        </div>
                      </div>
                      {/* Stamp mark */}
                      <div className="w-12 h-14 rounded-md border-2 border-dashed border-teal/50 bg-teal/5 flex flex-col items-center justify-center text-[9px] font-bold text-teal shrink-0">
                        <img
                          src="./images/logo-vi-bien.png"
                          alt=""
                          className="w-8 h-8 object-contain"
                        />
                        <span>2027</span>
                      </div>
                    </div>

                    <p className="font-display italic text-ocean/90 text-sm sm:text-[15px] leading-relaxed my-auto py-2">
                      “{t(card.backMessage)}”
                    </p>

                    <div className="pt-2.5 border-t border-ocean/10 flex items-center justify-between gap-2 text-[11px] text-muted">
                      <span className="line-clamp-1">{t(card.storyNote)}</span>
                      <span className="text-teal font-semibold shrink-0">
                        {t({ vi: 'Lật lại', en: 'Flip back' })}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Bottom row: Souvenir / Eco Card + Live QR Code Station */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          {/* Souvenir highlight */}
          <div className="lg:col-span-6 bg-white rounded-3xl overflow-hidden border border-ocean/10 shadow-sm flex flex-col">
            <img
              src="./images/souvenir-postcards.jpg"
              alt={t({
                vi: 'Bưu ảnh Trần Đề và quà lưu niệm vỏ sò thuyền gỗ',
                en: 'Tran De watercolor postcards and seashell boat keepsake',
              })}
              className="w-full h-56 object-cover"
            />
            <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
              <div>
                <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-teal mb-1.5">
                  <Leaf className="w-3.5 h-3.5" />
                  {t({ vi: 'Quà lưu niệm & Bao bì xanh', en: 'Souvenir & Eco Packaging' })}
                </div>
                <h3 className="font-display text-2xl font-bold text-ocean">
                  {t({
                    vi: 'Giữ lại ký ức sau khi thưởng thức đặc sản',
                    en: 'Memories that last long after the meal',
                  })}
                </h3>
                <p className="text-sm text-muted leading-relaxed mt-2">
                  {t({
                    vi: 'Mỗi hộp quà đi kèm 01 món quà lưu niệm nhỏ mang dấu ấn vùng biển Trần Đề (móc khóa vỏ sò, thuyền gỗ mini...) cùng hộp giấy kraft hướng tới tự phân hủy, giảm vật liệu nhựa thừa.',
                    en: 'Each box carries a handcrafted coastal souvenir alongside biodegradable-first kraft packaging to cut unnecessary plastic waste.',
                  })}
                </p>
              </div>
              <div className="flex flex-wrap gap-2 text-xs font-medium text-ocean">
                <span className="px-3 py-1 rounded-full bg-cream-dark">
                  {t({ vi: '02 bưu ảnh / hộp', en: '02 postcards / box' })}
                </span>
                <span className="px-3 py-1 rounded-full bg-cream-dark">
                  {t({ vi: '01 quà lưu niệm / hộp', en: '01 keepsake / box' })}
                </span>
                <span className="px-3 py-1 rounded-full bg-cream-dark">
                  {t({ vi: 'Tem nhận diện đồng bộ', en: 'Unified brand seal' })}
                </span>
              </div>
            </div>
          </div>

          {/* Live QR Code Station */}
          <div className="lg:col-span-6 bg-ocean text-white rounded-3xl p-6 sm:p-8 shadow-xl shadow-ocean/15 flex flex-col justify-between">
            <div>
              <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-sand-soft mb-1.5">
                <QrCode className="w-3.5 h-3.5" />
                {t({ vi: 'Trạm mã QR in hộp quà', en: 'Print-Ready QR Station' })}
              </div>
              <h3 className="font-display text-2xl font-bold">
                {t({
                  vi: 'Quét thử mã QR & Tải ảnh PNG in lên tem',
                  en: 'Scan live QR & download PNG for box labels',
                })}
              </h3>
              <p className="text-xs sm:text-sm text-white/80 mt-2 leading-relaxed">
                {t({
                  vi: 'Sau khi đưa website lên tên miền thật (Vercel / GitHub Pages), nhóm dán link vào ô dưới đây để tạo mã QR sắc nét kèm khung thương hiệu.',
                  en: 'Once deployed to your live domain (Vercel / GitHub Pages), paste the URL below to export a crisp print-ready QR frame.',
                })}
              </p>
            </div>

            <div className="mt-6 flex flex-col sm:flex-row items-center gap-6">
              <div
                ref={qrContainerRef}
                className="bg-white p-3.5 rounded-2xl shadow-lg shrink-0 border-4 border-sand-soft/70"
              >
                <QRCodeCanvas
                  value={normalizedQrUrl}
                  size={156}
                  level="H"
                  fgColor="#0F3554"
                  bgColor="#FFFFFF"
                />
              </div>

              <div className="flex-1 w-full space-y-3">
                <label className="block">
                  <span className="text-[11px] font-semibold uppercase tracking-wider text-sand-soft mb-1 block">
                    {t({ vi: 'Đường dẫn đích của mã QR', en: 'QR target URL' })}
                  </span>
                  <input
                    type="url"
                    value={qrBaseUrl}
                    onChange={(e) => setQrBaseUrl(e.target.value)}
                    placeholder={siteConfig.defaultPublicUrl}
                    className="w-full rounded-xl bg-white/10 border border-white/25 px-3 py-2 text-xs text-white placeholder:text-white/50 focus:outline-none focus:ring-2 focus:ring-sand-soft/60"
                  />
                </label>

                <div className="text-[11px] text-white/70 break-all">
                  {t({ vi: 'Link gắn thẻ: ', en: 'Encoded: ' })}
                  <span className="text-sand-soft">{normalizedQrUrl}</span>
                </div>

                <div className="flex flex-col sm:flex-row gap-2 pt-1">
                  <button
                    type="button"
                    onClick={handleDownloadQR}
                    className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-full bg-coral hover:bg-coral-dark text-white text-xs font-bold transition-colors cursor-pointer"
                  >
                    <Download className="w-4 h-4" />
                    {t({ vi: 'Tải QR (PNG)', en: 'Download PNG' })}
                  </button>
                  <button
                    type="button"
                    onClick={onSimulateQRScan}
                    className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-full bg-white/15 hover:bg-white/25 text-white text-xs font-semibold transition-colors cursor-pointer"
                  >
                    <ExternalLink className="w-3.5 h-3.5" />
                    {t({ vi: 'Thử mở QR', en: 'Simulate Scan' })}
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
