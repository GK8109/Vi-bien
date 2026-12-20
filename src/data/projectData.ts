import type { LocalizedText } from '../context/LanguageContext';

export interface InnovationRow {
  criterion: LocalizedText;
  traditional: LocalizedText;
  viBienInnovation: LocalizedText;
  valueCreated: LocalizedText;
}

export interface ImpactMetric {
  id: 'economic' | 'social' | 'culture' | 'environment';
  domain: LocalizedText;
  indicators: LocalizedText;
  measurement: LocalizedText;
  summary: LocalizedText;
}

export interface TeamMember {
  name: string;
  role: LocalizedText;
  duties: LocalizedText;
  evidence: LocalizedText;
  isMentor?: boolean;
}

export interface RoadmapStep {
  phase: LocalizedText;
  title: LocalizedText;
  tasks: LocalizedText;
  status: 'current' | 'upcoming';
}

// Trích xuất chính xác từ Bảng so sánh tính mới, sáng tạo (trang 6–7 tài liệu PDF)
export const INNOVATION_COMPARISON: InnovationRow[] = [
  {
    criterion: { vi: 'Tư duy kinh doanh', en: 'Business Mindset' },
    traditional: {
      vi: 'Tập trung vào việc tiêu thụ đặc sản.',
      en: 'Focused solely on moving product volume.',
    },
    viBienInnovation: {
      vi: 'Chuyển từ bán đặc sản sang kinh doanh hộp quà trải nghiệm đa giá trị.',
      en: 'Shifts from selling loose items to multi-value experience gift boxes.',
    },
    valueCreated: {
      vi: 'Nâng cao giá trị thương mại từ nguồn đặc sản sẵn có.',
      en: 'Elevates commercial value from existing local seafood.',
    },
  },
  {
    criterion: { vi: 'Cách thức tạo ra sản phẩm', en: 'Product Creation' },
    traditional: {
      vi: 'Sản phẩm được bán riêng lẻ.',
      en: 'Sold separately in plain individual packs.',
    },
    viBienInnovation: {
      vi: 'Khách hàng được tham gia lựa chọn và tùy chỉnh thành phần hộp quà.',
      en: 'Buyers actively customize varieties, quantities, and budget tiers.',
    },
    valueCreated: {
      vi: 'Tạo ra sản phẩm mang dấu ấn cá nhân, phù hợp nhu cầu và ngân sách.',
      en: 'Creates personalized gifts aligned with tastes and spending.',
    },
  },
  {
    criterion: { vi: 'Không gian trải nghiệm', en: 'Experience Space' },
    traditional: {
      vi: 'Chủ yếu gắn với việc mua và thưởng thức đặc sản.',
      en: 'Limited to purchasing and consuming the food.',
    },
    viBienInnovation: {
      vi: 'Kết nối trải nghiệm thực tế với không gian số qua website và mã QR.',
      en: 'Bridges physical unboxing with digital discovery via QR & web.',
    },
    valueCreated: {
      vi: 'Tiếp tục khám phá địa phương ngay cả khi đã kết thúc chuyến đi.',
      en: 'Extends discovery of Tran De long after the trip ends.',
    },
  },
  {
    criterion: { vi: 'Phương thức quảng bá du lịch', en: 'Tourism Promotion' },
    traditional: {
      vi: 'Quảng bá du lịch và kinh doanh đặc sản thường tách rời nhau.',
      en: 'Tourism marketing and seafood sales operate separately.',
    },
    viBienInnovation: {
      vi: 'Biến mỗi hộp quà thành một kênh quảng bá du lịch thu nhỏ.',
      en: 'Turns every gift box into a pocket-sized tourism ambassador.',
    },
    valueCreated: {
      vi: 'Hình ảnh Trần Đề lan tỏa tự nhiên từ người mua đến người nhận.',
      en: 'Organic word-of-mouth spreads Tran De’s image from buyer to recipient.',
    },
  },
  {
    criterion: { vi: 'Khai thác nguồn lực địa phương', en: 'Local Resource Use' },
    traditional: {
      vi: 'Chủ yếu khai thác giá trị kinh tế của nguồn hải sản.',
      en: 'Extracts economic value primarily from raw seafood.',
    },
    viBienInnovation: {
      vi: 'Kết hợp ẩm thực, cảnh quan, văn hóa, nghề truyền thống và công nghệ số.',
      en: 'Unites cuisine, scenery, culture, traditional craft, and digital tech.',
    },
    valueCreated: {
      vi: 'Thêm giá trị kinh tế – văn hóa mà không làm đổi bản chất đặc sản.',
      en: 'Adds cultural-economic value while honoring traditional products.',
    },
  },
  {
    criterion: { vi: 'Khả năng nhân rộng', en: 'Scalability' },
    traditional: {
      vi: 'Mở rộng phụ thuộc nguồn hàng và quy mô kinh doanh.',
      en: 'Growth depends heavily on stock volume and shop size.',
    },
    viBienInnovation: {
      vi: 'Áp dụng mô hình hộp quà trải nghiệm số cho nhiều vùng có bản sắc riêng.',
      en: 'Replicable digital-gift framework for other specialty regions.',
    },
    valueCreated: {
      vi: 'Tạo tiền đề phát triển kinh doanh gắn với quảng bá địa phương.',
      en: 'Builds a blueprint linking local trade with regional identity.',
    },
  },
];

// Trích xuất chính xác từ Bảng chỉ số đo lường tác động (trang 9–10 tài liệu PDF)
export const IMPACT_METRICS: ImpactMetric[] = [
  {
    id: 'economic',
    domain: { vi: 'Kinh tế', en: 'Economic' },
    indicators: {
      vi: 'Số lượng hộp quà tiêu thụ; doanh thu, lợi nhuận; số cơ sở cung ứng địa phương tham gia.',
      en: 'Gift boxes sold; revenue and profit; number of local suppliers participating.',
    },
    measurement: {
      vi: 'Thống kê đơn hàng, lập bảng theo dõi doanh thu, chi phí và danh sách đối tác.',
      en: 'Order tracking logs, revenue/cost sheets, and active supplier roster.',
    },
    summary: {
      vi: 'Mở rộng kênh tiêu thụ và tăng giá trị thương mại cho hải sản khô Trần Đề.',
      en: 'Opens higher-value gift channels for local dried seafood makers.',
    },
  },
  {
    id: 'social',
    domain: { vi: 'Xã hội', en: 'Social' },
    indicators: {
      vi: 'Mức độ hài lòng của khách hàng; số hộ sản xuất được kết nối; mức độ phát triển kỹ năng thành viên.',
      en: 'Customer satisfaction; connected producer households; student skill development.',
    },
    measurement: {
      vi: 'Khảo sát khách hàng, phỏng vấn cơ sở cung ứng và đánh giá quá trình thực hiện.',
      en: 'Customer surveys, supplier interviews, and team reflection reviews.',
    },
    summary: {
      vi: 'Gắn kết hộ sản xuất nhỏ và rèn luyện năng lực khởi nghiệp cho học sinh.',
      en: 'Connects small households while nurturing student entrepreneurship.',
    },
  },
  {
    id: 'culture',
    domain: { vi: 'Văn hóa – Du lịch', en: 'Culture & Tourism' },
    indicators: {
      vi: 'Lượt truy cập website, lượt quét mã QR, mức độ quan tâm thông tin văn hóa và du lịch Trần Đề.',
      en: 'Website visits, QR code scans, and engagement with Tran De cultural guides.',
    },
    measurement: {
      vi: 'Sử dụng công cụ thống kê website và khảo sát phản hồi của khách hàng.',
      en: 'Web analytics counters combined with customer feedback forms.',
    },
    summary: {
      vi: 'Lan tỏa bản sắc, lễ hội, làng nghề và điểm đến Trần Đề – Côn Đảo.',
      en: 'Spreads coastal heritage, craft stories, and Tran De – Con Dao highlights.',
    },
  },
  {
    id: 'environment',
    domain: { vi: 'Môi trường', en: 'Environment' },
    indicators: {
      vi: 'Tỷ lệ bao bì có khả năng tự phân hủy; lượng vật liệu đóng gói và hàng tồn kho.',
      en: 'Share of biodegradable packaging; packaging material usage and leftover stock.',
    },
    measurement: {
      vi: 'Thống kê vật liệu sử dụng, kiểm kê hàng hóa và đánh giá quy cách đóng gói.',
      en: 'Material usage logs, inventory checks, and packaging audits.',
    },
    summary: {
      vi: 'Ưu tiên bao bì tự phân hủy, đóng gói theo đơn hàng giúp hạn chế lãng phí.',
      en: 'Prioritizes eco-friendly kraft materials and made-to-order packing.',
    },
  },
];

// Danh sách thành viên và GV hướng dẫn chính xác theo trang 2 & 10 tài liệu PDF
export const STUDENT_TEAM: TeamMember[] = [
  {
    name: 'Thạch Minh Khai',
    role: { vi: 'Trưởng nhóm', en: 'Team Lead' },
    duties: {
      vi: 'Điều phối hoạt động, quản lý tiến độ, nghiên cứu thị trường, xây dựng phương án kinh doanh, quản lý chi phí và kết nối đối tác.',
      en: 'Project coordination, timeline tracking, market research, business planning, cost management, and partnerships.',
    },
    evidence: {
      vi: 'Kế hoạch, bảng tổng hợp khảo sát, hồ sơ.',
      en: 'Plans, survey summaries, project dossier.',
    },
  },
  {
    name: 'Nguyễn Ngọc Như Ý',
    role: { vi: 'Thành viên', en: 'Member' },
    duties: {
      vi: 'Phụ trách nguồn cung, lựa chọn đặc sản, thiết kế bao bì, đóng gói và kiểm soát chất lượng sản phẩm.',
      en: 'Sourcing, specialty selection, packaging design, assembly, and product quality control.',
    },
    evidence: {
      vi: 'Hình ảnh thao tác, hộp mẫu, bảng chi phí.',
      en: 'Process photos, prototype boxes, cost sheets.',
    },
  },
  {
    name: 'Trần Văn Luân',
    role: { vi: 'Thành viên', en: 'Member' },
    duties: {
      vi: 'Phụ trách website, mã QR, thiết kế bưu ảnh, quà lưu niệm, xây dựng nội dung số, truyền thông và quảng bá sản phẩm.',
      en: 'Website, QR integration, postcard & keepsake design, digital storytelling, and marketing.',
    },
    evidence: {
      vi: 'Website, bưu ảnh, quà lưu niệm.',
      en: 'Website, postcards, keepsake items.',
    },
  },
];

export const MENTORS: TeamMember[] = [
  {
    name: 'Trần Hoàng Nam',
    role: { vi: 'GV hướng dẫn 1', en: 'Faculty Advisor 1' },
    duties: {
      vi: 'Hướng dẫn phương pháp nghiên cứu, hoàn thiện hồ sơ, thuyết trình và phản biện.',
      en: 'Advises on research methodology, dossier refinement, presentation, and Q&A.',
    },
    evidence: { vi: 'Trường THCS và THPT Trần Đề', en: 'Tran De Middle & High School' },
    isMentor: true,
  },
  {
    name: 'Thạch Sil',
    role: { vi: 'GV hướng dẫn 2', en: 'Faculty Advisor 2' },
    duties: {
      vi: 'Hỗ trợ kết nối nguồn lực, theo dõi tiến độ, góp ý thiết kế sản phẩm và hỗ trợ tổ chức hoạt động thử nghiệm.',
      en: 'Connects resources, monitors milestones, advises product design, and supports pilot trials.',
    },
    evidence: { vi: 'Trường THCS và THPT Trần Đề', en: 'Tran De Middle & High School' },
    isMentor: true,
  },
];

// Lộ trình triển khai 12 tháng chính xác theo trang 11–12 tài liệu PDF
export const ROADMAP_STEPS: RoadmapStep[] = [
  {
    phase: { vi: 'Hiện tại', en: 'Now' },
    title: { vi: 'Mẫu thử & Khảo sát thực tế', en: 'Prototype & Field Survey' },
    tasks: {
      vi: 'Xây dựng hộp mẫu, website, mã QR; giới thiệu mẫu và khảo sát khách hàng tại cửa hàng đặc sản và bến tàu.',
      en: 'Build gift prototypes, website, and QR code; showcase samples and survey travelers & local shops.',
    },
    status: 'current',
  },
  {
    phase: { vi: 'Tháng 1 – 3', en: 'Months 1 – 3' },
    title: { vi: 'Chốt cấu hình & Bán thử', en: 'Finalize & Pilot Sales' },
    tasks: {
      vi: 'Tổng hợp phản hồi, chốt cấu hình, kiểm tra nguồn cung và chi phí; bán thử quy mô nhỏ khi đủ điều kiện.',
      en: 'Synthesize feedback, lock tier configurations, audit sourcing & costs; begin small-scale pilot sales.',
    },
    status: 'upcoming',
  },
  {
    phase: { vi: 'Tháng 4 – 6', en: 'Months 4 – 6' },
    title: { vi: 'Mở rộng điểm bán & Cập nhật web', en: 'Partner Network & Web Update' },
    tasks: {
      vi: 'Đánh giá kết quả thử nghiệm, cập nhật website, kết nối cửa hàng đặc sản và điểm bán phù hợp.',
      en: 'Evaluate pilot metrics, enhance bilingual site features, and connect specialty stores & pickup points.',
    },
    status: 'upcoming',
  },
  {
    phase: { vi: 'Tháng 7 – 12', en: 'Months 7 – 12' },
    title: { vi: 'Đa dạng hóa & Đánh giá nhân rộng', en: 'Diversify & Scale Review' },
    tasks: {
      vi: 'Đa dạng hóa hộp quà theo mùa lễ, Tết; thử tiếp cận khách ngoài địa phương, đối tác du lịch; đánh giá khả năng nhân rộng.',
      en: 'Launch seasonal/Tet gift editions, reach out-of-province & tourism partners, and evaluate scalability.',
    },
    status: 'upcoming',
  },
];

// Kênh phân phối chính xác theo bảng mục 5 trang 8 PDF
export const DISTRIBUTION_CHANNELS = [
  {
    key: 'direct',
    title: { vi: 'Trực tiếp', en: 'Direct Retail' },
    desc: {
      vi: 'Giới thiệu hộp mẫu tại cửa hàng đặc sản, hội chợ, sự kiện; kết nối điểm bán khu vực bến tàu khi được phép.',
      en: 'Showcase sample boxes at specialty shops, school fairs, events, and ferry-area points (when permitted).',
    },
  },
  {
    key: 'online',
    title: { vi: 'Trực tuyến', en: 'Digital Channels' },
    desc: {
      vi: 'Sử dụng website, mã QR, Facebook, Zalo hoặc TikTok để giới thiệu, tư vấn và tiếp nhận đơn hàng.',
      en: 'Use website, QR codes, Facebook, Zalo, and TikTok for discovery, consultation, and orders.',
    },
  },
  {
    key: 'partner',
    title: { vi: 'Đối tác', en: 'Local Partners' },
    desc: {
      vi: 'Đề xuất hợp tác với cơ sở hải sản khô, doanh nghiệp du lịch và đơn vị tổ chức sự kiện.',
      en: 'Collaborate with dried seafood workshops, travel operators, and event organizers.',
    },
  },
];
