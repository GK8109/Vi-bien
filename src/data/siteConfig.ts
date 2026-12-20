import type { LocalizedText } from '../context/LanguageContext';

/**
 * CẤU HÌNH TRUNG TÂM — NHÓM HỌC SINH DỄ DÀNG CẬP NHẬT TẠI ĐÂY
 * Thay đổi SĐT, Zalo, Facebook, TikTok, email, địa chỉ hoặc đường dẫn website
 * mà không cần chỉnh sửa các file giao diện khác.
 */
export const siteConfig = {
  brandName: {
    vi: 'VỊ BIỂN',
    en: 'VI BIEN',
  } as LocalizedText,
  tagline: {
    vi: 'Hộp quà trải nghiệm số gắn với đặc sản & du lịch Trần Đề',
    en: 'Digital experience gift box celebrating Tran De specialties & tourism',
  } as LocalizedText,
  schoolName: {
    vi: 'Trường THCS và THPT Trần Đề',
    en: 'Tran De Middle & High School',
  } as LocalizedText,
  competitionName: {
    vi: 'SV_STARTUP – Lần thứ IX',
    en: 'SV_STARTUP – 9th Edition',
  } as LocalizedText,
  competitionCategory: {
    vi: 'Kinh doanh tạo tác động xã hội (Khối THPT)',
    en: 'Social Impact Business (High School Division)',
  } as LocalizedText,
  projectDate: {
    vi: 'Trần Đề, tháng 01 năm 2027',
    en: 'Tran De, January 2027',
  } as LocalizedText,

  // TODO: Nhóm cập nhật thông tin liên hệ chính thức tại đây
  contact: {
    phoneDisplay: '09xx xxx xxx (Cập nhật SĐT nhóm)',
    phoneHref: 'tel:0900000000',
    zaloLabel: 'Zalo tư vấn Vị Biển',
    zaloUrl: 'https://zalo.me/', // Thay bằng https://zalo.me/SO_DIEN_THOAI
    facebookLabel: 'Fanpage Vị Biển – Trần Đề',
    facebookUrl: 'https://facebook.com/', // Thay bằng link Fanpage chính thức
    tiktokLabel: '@vibien.trande',
    tiktokUrl: 'https://tiktok.com/', // Thay bằng link TikTok chính thức
    email: 'vibien.trande@example.com', // Thay bằng email liên hệ thực tế
    address: {
      vi: 'Khu vực Cảng cá & Bến tàu cao tốc Trần Đề (Trường THCS & THPT Trần Đề)',
      en: 'Tran De Fishing Port & High-Speed Ferry Area (Tran De Middle & High School)',
    } as LocalizedText,
  },

  // Đường dẫn mặc định dùng khi xuất mã QR in lên hộp quà (có thể sửa trực tiếp trên giao diện)
  defaultPublicUrl: 'https://gk8109.github.io/Vi-bien/',

  // Bộ khóa lưu trữ cục bộ (localStorage) trên trình duyệt
  storageKeys: {
    analytics: 'vi_bien_analytics_v1',
    surveys: 'vi_bien_surveys_v1',
  },
};
