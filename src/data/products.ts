import type { LocalizedText } from '../context/LanguageContext';

export type TierId = 'standard' | 'special' | 'premium';

export interface GiftTier {
  id: TierId;
  name: LocalizedText;
  price: number;
  seafoodAllowance: number;
  packagingAndGiftCost: number;
  otherCost: number;
  positioning: LocalizedText;
  summary: LocalizedText;
  highlights: LocalizedText[];
  image: string;
  popular?: boolean;
  badge?: LocalizedText;
}

export interface SeafoodItem {
  id: string;
  name: LocalizedText;
  shortDesc: LocalizedText;
  origin: LocalizedText;
  weightGrams: number;
  creditValue: number;
  shelfLife: LocalizedText;
  storage: LocalizedText;
  servingTip: LocalizedText;
  image: string;
  tag: LocalizedText;
}

export const GIFT_TIERS: GiftTier[] = [
  {
    id: 'standard',
    name: { vi: 'Tiêu chuẩn', en: 'Standard' },
    price: 199000,
    seafoodAllowance: 110000,
    packagingAndGiftCost: 25000,
    otherCost: 10000,
    positioning: {
      vi: 'Quà tặng nhỏ, trải nghiệm',
      en: 'Compact starter & tasting gift',
    },
    summary: {
      vi: 'Gọn nhẹ, dễ mang theo trên tuyến tàu cao tốc Trần Đề – Côn Đảo hoặc gửi tặng bạn bè khám phá hương vị biển miền Tây.',
      en: 'Compact and travel-ready for passengers on the Tran De – Con Dao high-speed ferry or anyone eager to taste coastal Mekong flavors.',
    },
    highlights: [
      {
        vi: 'Tùy chọn hải sản khô trị giá đến 110.000đ',
        en: 'Customize dried seafood up to 110,000 VND value',
      },
      {
        vi: '02 bưu ảnh Trần Đề chọn ngẫu nhiên',
        en: '02 randomly selected Tran De postcards',
      },
      {
        vi: '01 quà lưu niệm mang dấu ấn địa phương',
        en: '01 local coastal keepsake souvenir',
      },
      {
        vi: 'Tem nhận diện Vị Biển & thẻ mã QR số',
        en: 'Vi Bien identity seal & digital QR story card',
      },
    ],
    image: './images/box-standard.jpg',
    badge: { vi: 'Gọn nhẹ du lịch', en: 'Travel Friendly' },
  },
  {
    id: 'special',
    name: { vi: 'Đặc biệt', en: 'Special' },
    price: 299000,
    seafoodAllowance: 180000,
    packagingAndGiftCost: 30000,
    otherCost: 10000,
    positioning: {
      vi: 'Quà biếu, quà du lịch',
      en: 'Signature souvenir & family gift',
    },
    summary: {
      vi: 'Phiên bản được yêu thích nhất với quai xách tiện lợi, kết hợp hài hòa 2–4 đặc sản biển Trần Đề cùng trọn bộ trải nghiệm văn hóa số.',
      en: 'Our most balanced carry-handle gift box pairing 2–4 signature Tran De dried seafood packs with postcards, keepsake, and digital guide.',
    },
    highlights: [
      {
        vi: 'Tùy chọn hải sản khô trị giá đến 180.000đ',
        en: 'Customize dried seafood up to 180,000 VND value',
      },
      {
        vi: 'Hộp giấy tự phân hủy có quai xách chỉn chu',
        en: 'Eco-friendly biodegradable box with carry handle',
      },
      {
        vi: '02 bưu ảnh ngẫu nhiên & 01 quà lưu niệm biển',
        en: '02 surprise postcards & 01 handcrafted souvenir',
      },
      {
        vi: 'Tem nhận diện, hướng dẫn bảo quản & mã QR',
        en: 'Brand seal, storage guide & digital QR experience',
      },
    ],
    image: './images/box-special.jpg',
    popular: true,
    badge: { vi: 'Được quan tâm nhất', en: 'Most Popular' },
  },
  {
    id: 'premium',
    name: { vi: 'Cao cấp', en: 'Premium' },
    price: 399000,
    seafoodAllowance: 250000,
    packagingAndGiftCost: 35000,
    otherCost: 10000,
    positioning: {
      vi: 'Quà tặng dịp đặc biệt, tổ chức',
      en: 'Festive, executive & corporate gift',
    },
    summary: {
      vi: 'Thiết kế trang trọng dành cho dịp lễ, Tết, quà tặng cơ quan, doanh nghiệp và người thân phương xa mong muốn trọn vị quê hương.',
      en: 'An elevated presentation ribbon-tied gift box crafted for holidays, organizations, businesses, and loved ones afar.',
    },
    highlights: [
      {
        vi: 'Tùy chọn hải sản khô trị giá đến 250.000đ',
        en: 'Customize dried seafood up to 250,000 VND value',
      },
      {
        vi: 'Hộp quà phiên bản trang trọng, thắt ruy-băng xanh biển',
        en: 'Elevated eco box finished with ocean-navy ribbon',
      },
      {
        vi: '02 bưu ảnh tuyển chọn trong phong bì giấy kraft & 01 lưu niệm',
        en: '02 sleeve-protected postcards & 01 artisanal keepsake',
      },
      {
        vi: 'Thiệp lời chúc cá nhân hóa & trải nghiệm số Việt – Anh',
        en: 'Custom greeting note & bilingual digital QR story',
      },
    ],
    image: './images/box-premium.jpg',
    badge: { vi: 'Dịp lễ & tổ chức', en: 'Events & Corporate' },
  },
];

/**
 * DANH MỤC HẢI SẢN KHÔ MẪU ĐẶC TRƯNG TRẦN ĐỀ
 * Nhóm có thể chỉnh sửa tên, khối lượng hoặc giá trị quy đổi tại đây
 * theo nguồn hàng thực tế từ cơ sở/gia đình theo từng mùa.
 */
export const SEAFOOD_ITEMS: SeafoodItem[] = [
  {
    id: 'ca-du',
    name: {
      vi: 'Khô cá đù xẻ phơi nắng',
      en: 'Sun-Dried Croaker Fish',
    },
    shortDesc: {
      vi: 'Thịt cá chắc, béo ngọt tự nhiên, ướp muối biển vừa ăn, phơi nắng cửa biển Trần Đề.',
      en: 'Firm, naturally savory croaker fish lightly sea-salted and sun-dried in coastal breezes.',
    },
    origin: {
      vi: 'Cảng cá Trần Đề',
      en: 'Tran De Fishing Port',
    },
    weightGrams: 150,
    creditValue: 55000,
    shelfLife: {
      vi: '3 – 6 tháng (bảo quản lạnh)',
      en: '3 – 6 months (chilled)',
    },
    storage: {
      vi: 'Đóng kín túi hút chân không, cất ngăn mát hoặc ngăn đông tủ lạnh.',
      en: 'Keep sealed in its vacuum pouch; store refrigerated or frozen.',
    },
    servingTip: {
      vi: 'Chiên vàng giòn ăn cùng cơm trắng nóng hoặc chấm mắm me chua ngọt.',
      en: 'Pan-fry until golden crisp; pair with steamed rice or tangy tamarind fish sauce.',
    },
    image: './images/seafood-assortment.jpg',
    tag: { vi: 'Bán chạy', en: 'Best Seller' },
  },
  {
    id: 'ca-khoai',
    name: {
      vi: 'Khô cá khoai biển',
      en: 'Dried Bombay Duck Fish',
    },
    shortDesc: {
      vi: 'Đặc sản mềm xốp khi nướng, thơm dịu mùi biển, rất được du khách yêu thích.',
      en: 'Delicate coastal specialty that turns flaky and aromatic when roasted or grilled.',
    },
    origin: {
      vi: 'Làng nghề khô Trần Đề',
      en: 'Tran De Drying Village',
    },
    weightGrams: 100,
    creditValue: 45000,
    shelfLife: {
      vi: '3 – 6 tháng (ngăn đông)',
      en: '3 – 6 months (frozen)',
    },
    storage: {
      vi: 'Gói giấy hút ẩm trước khi bỏ hộp kín để ngăn đông giữ độ thơm ngọt.',
      en: 'Wrap cleanly inside an airtight container in the freezer to preserve aroma.',
    },
    servingTip: {
      vi: 'Nướng than hồng 2–3 phút, xé nhỏ chấm tương ớt hoặc trộn gỏi xoài xanh.',
      en: 'Char-grill lightly for 2–3 minutes; shred for green mango salad or chili dip.',
    },
    image: './images/trande-craft.jpg',
    tag: { vi: 'Đặc trưng', en: 'Local Classic' },
  },
  {
    id: 'tom-kho',
    name: {
      vi: 'Tôm khô biển Trần Đề',
      en: 'Sun-Dried Coastal Shrimp',
    },
    shortDesc: {
      vi: 'Tôm tươi luộc chín, phơi nắng tự nhiên giữ sắc đỏ cam đẹp mắt và vị ngọt hậu.',
      en: 'Freshly caught shrimp boiled and sun-dried naturally for rich sweetness and vivid hue.',
    },
    origin: {
      vi: 'Cơ sở gia đình & hộ dân Trần Đề',
      en: 'Local Family Producers',
    },
    weightGrams: 100,
    creditValue: 75000,
    shelfLife: {
      vi: '6 tháng (ngăn mát/đông)',
      en: '6 months (chilled/frozen)',
    },
    storage: {
      vi: 'Giữ nơi khô thoáng trước khi mở; mở gói xong bảo quản ngăn mát tủ lạnh.',
      en: 'Store in a cool dry place sealed; refrigerate after opening.',
    },
    servingTip: {
      vi: 'Ăn kèm củ kiệu ngày Tết, nấu canh bầu/bí hoặc rim mặn ngọt.',
      en: 'Enjoy with pickled scallions, simmer in light gourd soup, or glaze savory-sweet.',
    },
    image: './images/seafood-assortment.jpg',
    tag: { vi: 'Thượng hạng', en: 'Premium Pick' },
  },
  {
    id: 'muc-kho',
    name: {
      vi: 'Mực khô câu loại chọn',
      en: 'Selected Line-Caught Dried Squid',
    },
    shortDesc: {
      vi: 'Thân mực dày, phấn trắng mịn tự nhiên, khi nướng dậy hương thơm ngọt đậm đà.',
      en: 'Thick, naturally dusted line-caught squid offering a deeply sweet aroma when grilled.',
    },
    origin: {
      vi: 'Tàu đánh bắt cửa biển Trần Đề',
      en: 'Tran De Estuary Fleet',
    },
    weightGrams: 100,
    creditValue: 85000,
    shelfLife: {
      vi: '6 – 9 tháng (ngăn đông)',
      en: '6 – 9 months (frozen)',
    },
    storage: {
      vi: 'Bọc kín bằng túi zip tránh hút ẩm, bảo quản tốt nhất ở ngăn đông.',
      en: 'Seal tightly to prevent moisture; freezer storage preserves peak flavor.',
    },
    servingTip: {
      vi: 'Nướng nồi chiên không dầu 180°C trong 3–4 phút, đập mềm xé sợi.',
      en: 'Air-fry at 180°C for 3–4 minutes, pound gently, and shred by hand.',
    },
    image: './images/box-premium.jpg',
    tag: { vi: 'Quà biếu sang', en: 'Gift Favorite' },
  },
  {
    id: 'ca-dua',
    name: {
      vi: 'Khô cá dứa / cá lù đù tẩm vị',
      en: 'Seasoned Coastal Dried Fish',
    },
    shortDesc: {
      vi: 'Tẩm ướp gia vị nhẹ nhàng hài hòa miền Tây, ít mặn, tiện chế biến cho mọi lứa tuổi.',
      en: 'Mildly seasoned Mekong coastal style, low-salt and quick to cook for every family.',
    },
    origin: {
      vi: 'Cơ sở chế biến địa phương',
      en: 'Local Coastal Workshop',
    },
    weightGrams: 150,
    creditValue: 60000,
    shelfLife: {
      vi: '3 – 6 tháng (bảo quản lạnh)',
      en: '3 – 6 months (chilled)',
    },
    storage: {
      vi: 'Hút chân không bảo quản lạnh; rã đông tự nhiên 10 phút trước khi chiên.',
      en: 'Keep vacuum-sealed chilled; thaw briefly for 10 minutes before cooking.',
    },
    servingTip: {
      vi: 'Áp chảo lửa nhỏ cho vàng đều hai mặt, dọn kèm cơm cháy hoặc canh chua.',
      en: 'Pan-sear over low heat until lightly golden; serve beside sour soup.',
    },
    image: './images/box-special.jpg',
    tag: { vi: 'Dễ chế biến', en: 'Easy Prep' },
  },
  {
    id: 'ca-chi-vang',
    name: {
      vi: 'Khô cá chỉ vàng phơi dẻo',
      en: 'Semi-Dried Yellowstripe Scad',
    },
    shortDesc: {
      vi: 'Vị mặn ngọt dịu, dẻo thơm, phù hợp làm món ăn vặt nhâm nhi hoặc trộn gỏi.',
      en: 'Lightly sweet, tender sun-dried fish ideal for sharing snacks or refreshing salads.',
    },
    origin: {
      vi: 'Làng nghề Trần Đề',
      en: 'Tran De Craft Village',
    },
    weightGrams: 120,
    creditValue: 35000,
    shelfLife: {
      vi: '3 – 4 tháng (ngăn mát)',
      en: '3 – 4 months (refrigerated)',
    },
    storage: {
      vi: 'Giữ trong túi kín, tránh ánh nắng trực tiếp và nơi ẩm ướt.',
      en: 'Keep tightly sealed away from direct sunlight and humidity.',
    },
    servingTip: {
      vi: 'Nướng nhanh 2 phút hoặc chiên giòn với tỏi ớt.',
      en: 'Quick-grill for 2 minutes or toss crispy with garlic and mild chili.',
    },
    image: './images/box-standard.jpg',
    tag: { vi: 'Giá hợp lý', en: 'Great Value' },
  },
];

export const PRESET_COMBOS: Record<TierId, Record<string, number>> = {
  standard: {
    'ca-du': 1,
    'ca-khoai': 1,
  },
  special: {
    'tom-kho': 1,
    'ca-du': 1,
    'ca-khoai': 1,
  },
  premium: {
    'muc-kho': 1,
    'tom-kho': 1,
    'ca-du': 1,
    'ca-chi-vang': 1,
  },
};

export const GIFT_OCCASIONS: LocalizedText[] = [
  { vi: 'Quà du lịch Trần Đề', en: 'Tran De travel souvenir' },
  { vi: 'Biếu gia đình / người thân', en: 'Family & loved ones' },
  { vi: 'Quà lễ, Tết', en: 'Holiday / Tet gift' },
  { vi: 'Quà cơ quan, doanh nghiệp', en: 'Corporate / event gift' },
];

export function formatVND(amount: number): string {
  return `${amount.toLocaleString('vi-VN')}đ`;
}
