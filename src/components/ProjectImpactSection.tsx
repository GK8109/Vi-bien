import { useState } from 'react';
import {
  Sparkles,
  TrendingUp,
  Users,
  Compass,
  Leaf,
  GraduationCap,
  CalendarDays,
  Eye,
  QrCode,
  CheckCircle2,
} from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import {
  INNOVATION_COMPARISON,
  IMPACT_METRICS,
  STUDENT_TEAM,
  MENTORS,
  ROADMAP_STEPS,
} from '../data/projectData';
import { siteConfig } from '../data/siteConfig';

interface ProjectImpactSectionProps {
  visitCount: number;
  qrScanCount: number;
  surveyCount: number;
}

type ProjectTab = 'innovation' | 'impact' | 'team';

export function ProjectImpactSection({
  visitCount,
  qrScanCount,
  surveyCount,
}: ProjectImpactSectionProps) {
  const { t } = useLanguage();
  const [activeTab, setActiveTab] = useState<ProjectTab>('innovation');

  const impactIcons = {
    economic: TrendingUp,
    social: Users,
    culture: Compass,
    environment: Leaf,
  };

  const impactColors = {
    economic: 'bg-coral/12 text-coral',
    social: 'bg-ocean/10 text-ocean',
    culture: 'bg-teal/12 text-teal',
    environment: 'bg-sand/20 text-ocean',
  };

  const tabs: { id: ProjectTab; label: { vi: string; en: string }; icon: typeof Sparkles }[] = [
    {
      id: 'innovation',
      label: { vi: 'Tính mới & Giá trị', en: 'Innovation & Value' },
      icon: Sparkles,
    },
    {
      id: 'impact',
      label: { vi: 'Tác động bền vững (Phụ lục 5)', en: 'Impact Metrics' },
      icon: TrendingUp,
    },
    {
      id: 'team',
      label: { vi: 'Đội ngũ & Lộ trình 12 tháng', en: 'Team & 12-Month Plan' },
      icon: CalendarDays,
    },
  ];

  return (
    <section id="du-an" className="bg-white py-16 sm:py-20 scroll-mt-18">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="max-w-3xl mb-8">
          <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest text-teal mb-2">
            <GraduationCap className="w-4 h-4" />
            {t(siteConfig.competitionName)} · {t(siteConfig.schoolName)}
          </div>
          <h2 className="font-display text-3xl sm:text-4xl font-bold text-ocean leading-tight">
            {t({
              vi: 'Hồ sơ dự án & Tác động xã hội bền vững',
              en: 'Startup Model & Sustainable Social Impact',
            })}
          </h2>
          <p className="text-sm sm:text-base text-muted mt-2.5 leading-relaxed">
            {t({
              vi: 'Khu vực tổng hợp điểm đổi mới sáng tạo, 4 nhóm chỉ số đo lường tác động, đội ngũ học sinh – giáo viên hướng dẫn và lộ trình 12 tháng theo hồ sơ dự thi.',
              en: 'Explore our core innovation matrix, four sustainability pillars, student team & advisors, and 12-month implementation roadmap.',
            })}
          </p>
        </div>

        {/* Live local pilot analytics bar */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
          <div className="rounded-2xl bg-cream p-4 border border-ocean/10 flex items-center gap-3.5">
            <div className="w-11 h-11 rounded-xl bg-ocean/10 text-ocean flex items-center justify-center shrink-0">
              <Eye className="w-5 h-5" />
            </div>
            <div>
              <div className="text-2xl font-bold text-ocean leading-none">{visitCount}</div>
              <div className="text-xs text-muted mt-1">
                {t({ vi: 'Lượt mở trang (thiết bị này)', en: 'Page visits (this browser)' })}
              </div>
            </div>
          </div>
          <div className="rounded-2xl bg-cream p-4 border border-ocean/10 flex items-center gap-3.5">
            <div className="w-11 h-11 rounded-xl bg-teal/12 text-teal flex items-center justify-center shrink-0">
              <QrCode className="w-5 h-5" />
            </div>
            <div>
              <div className="text-2xl font-bold text-teal leading-none">{qrScanCount}</div>
              <div className="text-xs text-muted mt-1">
                {t({ vi: 'Lượt quét/mở thử QR', en: 'QR scan demos logged' })}
              </div>
            </div>
          </div>
          <div className="rounded-2xl bg-cream p-4 border border-ocean/10 flex items-center gap-3.5">
            <div className="w-11 h-11 rounded-xl bg-coral/12 text-coral flex items-center justify-center shrink-0">
              <CheckCircle2 className="w-5 h-5" />
            </div>
            <div>
              <div className="text-2xl font-bold text-coral leading-none">{surveyCount}</div>
              <div className="text-xs text-muted mt-1">
                {t({ vi: 'Phiếu khảo sát đã lưu', en: 'Survey responses saved' })}
              </div>
            </div>
          </div>
        </div>

        {/* Tab buttons */}
        <div role="tablist" className="flex flex-wrap gap-2 mb-8">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            const active = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setActiveTab(tab.id)}
                className={`inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-xs sm:text-sm font-semibold border transition-all cursor-pointer ${
                  active
                    ? 'bg-ocean text-white border-ocean shadow-sm'
                    : 'bg-cream/60 text-ocean border-ocean/15 hover:bg-cream-dark'
                }`}
              >
                <Icon className="w-4 h-4" />
                <span>{t(tab.label)}</span>
              </button>
            );
          })}
        </div>

        {/* Tab 1: Innovation Comparison Table */}
        {activeTab === 'innovation' && (
          <div className="rounded-3xl border border-ocean/12 overflow-hidden shadow-sm bg-cream/40">
            <div className="overflow-x-auto custom-scroll">
              <table className="w-full text-left border-collapse min-w-[720px]">
                <thead>
                  <tr className="bg-ocean text-white text-xs sm:text-sm">
                    <th className="py-4 px-5 font-semibold w-[18%]">
                      {t({ vi: 'Tiêu chí', en: 'Criterion' })}
                    </th>
                    <th className="py-4 px-5 font-semibold w-[24%]">
                      {t({ vi: 'Kinh doanh khô thông thường', en: 'Traditional Dried Seafood' })}
                    </th>
                    <th className="py-4 px-5 font-semibold w-[30%] bg-teal">
                      {t({ vi: 'Điểm đổi mới của Vị Biển', en: 'Vi Bien Innovation' })}
                    </th>
                    <th className="py-4 px-5 font-semibold w-[28%]">
                      {t({ vi: 'Giá trị tạo ra', en: 'Value Created' })}
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-ocean/10 text-xs sm:text-sm">
                  {INNOVATION_COMPARISON.map((row, idx) => (
                    <tr key={idx} className="hover:bg-white/70 transition-colors">
                      <td className="py-4 px-5 font-bold text-ocean align-top">
                        {t(row.criterion)}
                      </td>
                      <td className="py-4 px-5 text-muted align-top">{t(row.traditional)}</td>
                      <td className="py-4 px-5 font-medium text-ink bg-teal/[0.05] align-top">
                        {t(row.viBienInnovation)}
                      </td>
                      <td className="py-4 px-5 text-ink/90 align-top">{t(row.valueCreated)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* Tab 2: 4 Impact Metric Cards */}
        {activeTab === 'impact' && (
          <div className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {IMPACT_METRICS.map((metric) => {
                const Icon = impactIcons[metric.id];
                return (
                  <div
                    key={metric.id}
                    className="rounded-3xl bg-cream/70 border border-ocean/10 p-6 shadow-sm space-y-3"
                  >
                    <div className="flex items-center gap-3">
                      <div
                        className={`w-11 h-11 rounded-2xl flex items-center justify-center shrink-0 ${
                          impactColors[metric.id]
                        }`}
                      >
                        <Icon className="w-5 h-5" />
                      </div>
                      <div>
                        <h3 className="font-display text-xl font-bold text-ocean">
                          {t(metric.domain)}
                        </h3>
                        <p className="text-xs text-teal font-medium">{t(metric.summary)}</p>
                      </div>
                    </div>

                    <div className="pt-2 border-t border-ocean/10 space-y-2 text-xs sm:text-sm">
                      <div>
                        <span className="font-bold text-ocean">
                          {t({ vi: 'Chỉ số đánh giá: ', en: 'Indicators: ' })}
                        </span>
                        <span className="text-ink/85">{t(metric.indicators)}</span>
                      </div>
                      <div>
                        <span className="font-bold text-ocean">
                          {t({ vi: 'Phương pháp đo lường: ', en: 'Measurement: ' })}
                        </span>
                        <span className="text-muted">{t(metric.measurement)}</span>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="rounded-2xl bg-cream-dark/70 border border-ocean/10 px-5 py-4 text-xs sm:text-sm text-muted">
              {t({
                vi: 'Lưu ý minh bạch: Ở giai đoạn hiện tại, nhóm đang trưng bày hộp mẫu và khảo sát khách hàng thực tế. Các chỉ số doanh thu, lợi nhuận và số lượng hộp tiêu thụ sẽ được cập nhật khi triển khai bán thử nghiệm.',
                en: 'Transparency note: At this prototype stage, our team is showcasing sample boxes and collecting surveys. Revenue and sales metrics will be tracked during pilot launch.',
              })}
            </div>
          </div>
        )}

        {/* Tab 3: Team & 12-Month Roadmap */}
        {activeTab === 'team' && (
          <div className="space-y-10">
            {/* Team Members */}
            <div>
              <h3 className="font-display text-2xl font-bold text-ocean mb-4">
                {t({ vi: 'Nhóm học sinh thực hiện', en: 'Student Founding Team' })}
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                {STUDENT_TEAM.map((member) => (
                  <div
                    key={member.name}
                    className="rounded-3xl bg-cream border border-ocean/10 p-6 shadow-sm flex flex-col justify-between"
                  >
                    <div>
                      <div className="flex items-center gap-3 mb-3">
                        <div className="w-12 h-12 rounded-full bg-ocean text-sand-soft font-display font-bold text-lg flex items-center justify-center shrink-0">
                          {member.name
                            .split(' ')
                            .slice(-1)[0]
                            .slice(0, 2)
                            .toUpperCase()}
                        </div>
                        <div>
                          <div className="font-display font-bold text-lg text-ocean">
                            {member.name}
                          </div>
                          <span className="inline-block text-[11px] font-bold uppercase tracking-wider text-coral">
                            {t(member.role)}
                          </span>
                        </div>
                      </div>
                      <p className="text-xs sm:text-sm text-muted leading-relaxed">
                        {t(member.duties)}
                      </p>
                    </div>
                    <div className="mt-4 pt-3 border-t border-ocean/10 text-[11px] text-teal font-medium">
                      {t({ vi: 'Minh chứng: ', en: 'Evidence: ' })}
                      {t(member.evidence)}
                    </div>
                  </div>
                ))}
              </div>

              <h3 className="font-display text-xl font-bold text-ocean mt-8 mb-4">
                {t({ vi: 'Giáo viên hướng dẫn', en: 'Faculty Advisors' })}
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                {MENTORS.map((mentor) => (
                  <div
                    key={mentor.name}
                    className="rounded-2xl bg-white border border-ocean/15 p-5 flex items-start gap-4 shadow-sm"
                  >
                    <div className="w-11 h-11 rounded-full bg-teal/15 text-teal flex items-center justify-center shrink-0">
                      <GraduationCap className="w-5 h-5" />
                    </div>
                    <div>
                      <div className="font-display font-bold text-ocean">{mentor.name}</div>
                      <div className="text-xs font-semibold text-teal mb-1.5">
                        {t(mentor.role)} · {t(mentor.evidence)}
                      </div>
                      <p className="text-xs sm:text-sm text-muted leading-relaxed">
                        {t(mentor.duties)}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* 12-Month Roadmap */}
            <div>
              <h3 className="font-display text-2xl font-bold text-ocean mb-5">
                {t({ vi: 'Lộ trình triển khai 12 tháng', en: '12-Month Implementation Roadmap' })}
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {ROADMAP_STEPS.map((step, idx) => (
                  <div
                    key={idx}
                    className={`rounded-3xl p-5 border flex flex-col ${
                      step.status === 'current'
                        ? 'bg-ocean text-white border-ocean shadow-lg'
                        : 'bg-cream/70 text-ink border-ocean/12'
                    }`}
                  >
                    <span
                      className={`inline-block self-start px-3 py-1 rounded-full text-[11px] font-bold mb-3 ${
                        step.status === 'current'
                          ? 'bg-coral text-white'
                          : 'bg-white text-teal border border-ocean/10'
                      }`}
                    >
                      {t(step.phase)}
                    </span>
                    <h4
                      className={`font-display text-lg font-bold leading-snug mb-2 ${
                        step.status === 'current' ? 'text-white' : 'text-ocean'
                      }`}
                    >
                      {t(step.title)}
                    </h4>
                    <p
                      className={`text-xs sm:text-sm leading-relaxed ${
                        step.status === 'current' ? 'text-white/85' : 'text-muted'
                      }`}
                    >
                      {t(step.tasks)}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
