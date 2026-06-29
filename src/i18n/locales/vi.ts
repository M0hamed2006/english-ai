import type { Dictionary } from "./en";

/**
 * EduSpeak AI — Vietnamese Dictionary (Tiếng Việt)
 * Developer: Mohamed Ragab Abdel Moneim
 */
export const vi: Dictionary = {
  app: {
    name: "EduSpeak AI",
    tagline: "Chinh phục tiếng Anh cùng AI",
    description: "Nền tảng học tiếng Anh tiên tiến nhất được dẫn dắt bởi AI. Học, luyện tập và chinh phục tiếng Anh với gia sư AI cá nhân hóa, phản hồi theo thời gian thực và trải nghiệm học tập cao cấp.",
    developer: "Mohamed Ragab Abdel Moneim",
    developedBy: "Phát triển bởi Mohamed Ragab Abdel Moneim",
  },

  splash: {
    loading: "Đang tải trải nghiệm học tập của bạn…",
    initializing: "Đang khởi tạo gia sư AI…",
    welcome: "Chào mừng",
  },

  nav: {
    home: "Trang chủ",
    learn: "Học",
    practice: "Luyện tập",
    aiTools: "Công cụ AI",
    translate: "Dịch thuật",
    profile: "Hồ sơ",
    certificates: "Chứng chỉ",
    leaderboard: "Bảng xếp hạng",
    admin: "Quản trị",
    about: "Giới thiệu",
    settings: "Cài đặt",
    login: "Đăng nhập",
    signup: "Đăng ký",
    logout: "Đăng xuất",
    dashboard: "Bảng điều khiển",
    menu: "Menu",
    close: "Đóng",
  },

  controls: {
    theme: "Giao diện",
    light: "Sáng",
    dark: "Tối",
    system: "Hệ thống",
    language: "Ngôn ngữ",
    selectLanguage: "Chọn ngôn ngữ",
    searchLanguage: "Tìm ngôn ngữ…",
  },

  hero: {
    badge: "Dẫn dắt bởi AI tiên tiến",
    title: "Học tiếng Anh theo cách thông minh",
    titleHighlight: "cùng AI",
    subtitle: "Gia sư AI cá nhân hóa, phản hồi phát âm theo thời gian thực, bài học nhập vai và trải nghiệm gamification cao cấp — tất cả trong một nền tảng.",
    ctaStart: "Bắt đầu miễn phí",
    ctaExplore: "Khám phá tính năng",
    stat1Value: "27+",
    stat1Label: "Ngôn ngữ",
    stat2Value: "6",
    stat2Label: "Cấp độ CEFR (A1–C2)",
    stat3Value: "22+",
    stat3Label: "Gia sư AI",
    stat4Value: "∞",
    stat4Label: "Bài học",
  },

  features: {
    title: "Tất cả những gì bạn cần để chinh phục tiếng Anh",
    subtitle: "Một hệ sinh thái hoàn chỉnh kết hợp tinh hoa của Duolingo, ELSA, ChatGPT và Grammarly — dẫn dắt bởi AI.",
    aiTeacher: {
      title: "Giáo viên tiếng Anh AI",
      desc: "Gia sư 1-kèm-1 cá nhân hóa, thích ứng với trình độ và mục tiêu của bạn.",
    },
    conversation: {
      title: "Đối tác hội thoại AI",
      desc: "Luyện nói với AI phản hồi tự nhiên trong mọi tình huống.",
    },
    grammar: {
      title: "Sửa ngữ pháp AI",
      desc: "Sửa ngữ pháp tức thời theo ngữ cảnh kèm giải thích chi tiết.",
    },
    pronunciation: {
      title: "Phân tích phát âm AI",
      desc: "Hãy nói và nhận phản hồi chính xác về từng âm, trọng âm và ngữ điệu.",
    },
    vocabulary: {
      title: "Huấn luyện viên từ vựng AI",
      desc: "Học đúng từ vào đúng thời điểm với phương pháp lặp lại ngắt quãng.",
    },
    writing: {
      title: "Đánh giá bài viết AI",
      desc: "Gửi bài luận và nhận phản hồi có chấm điểm như giám khảo IELTS.",
    },
    studyPlan: {
      title: "Kế hoạch học tập cá nhân AI",
      desc: "Kế hoạch động phát triển cùng tiến độ và lịch trình của bạn.",
    },
    certificates: {
      title: "Chứng chỉ đã xác minh",
      desc: "Nhận chứng chỉ đẹp mắt với xác nhận QR sau mỗi cấp độ.",
    },
    translation: {
      title: "Dịch thuật toàn năng",
      desc: "Dịch tức thì văn bản, giọng nói, hình ảnh, PDF và hội thoại.",
    },
    gamification: {
      title: "Học tập gamification",
      desc: "XP, xu, chuỗi ngày, bảng xếp hạng và thẻ mùa giữ bạn hào hứng.",
    },
  },

  levels: {
    title: "Hành trình từ người mới bắt đầu đến bậc thầy",
    subtitle: "Sáu cấp độ theo khung CEFR, mỗi cấp gồm từ vựng, ngữ pháp, đọc, viết, nói, nghe, phát âm và bài thi.",
    a1: { name: "A1 — Sơ cấp", desc: "Chào hỏi, giới thiệu bản thân và xử lý tình huống hàng ngày đơn giản." },
    a2: { name: "A2 — Sơ trung cấp", desc: "Giao tiếp trong công việc thường nhật và mô tả nền tảng của bạn." },
    b1: { name: "B1 — Trung cấp", desc: "Xử lý hầu hết tình huống du lịch và thảo luận các chủ đề quen thuộc." },
    b2: { name: "B2 — Trung cao cấp", desc: "Tương tác trôi chảy và giải thích quan điểm phức tạp." },
    c1: { name: "C1 — Cao cấp", desc: "Sử dụng ngôn ngữ linh hoạt cho mục đích xã hội, học thuật và nghề nghiệp." },
    c2: { name: "C2 — Thành thạo", desc: "Hiểu gần như mọi thứ và diễn đạt bản thân một cách chính xác." },
    locked: "Đã khóa",
    unlockHint: "Hoàn thành cấp độ trước để mở khóa",
    start: "Bắt đầu",
    continue: "Tiếp tục",
  },

  aiShowcase: {
    title: "Gặp gỡ đội ngũ học tập AI của bạn",
    subtitle: "Hơn 22 gia sư AI chuyên biệt cùng nhau tăng tốc tiến độ của bạn.",
    coach: "Huấn luyện viên tiếng Anh nghề nghiệp",
    ielts: "Huấn luyện viên IELTS",
    toefl: "Huấn luyện viên TOEFL",
    business: "Huấn luyện viên tiếng Anh thương mại",
    interview: "Mô phỏng phỏng vấn",
    motivation: "Huấn luyện viên động lực",
    weakness: "Phát hiện điểm yếu",
    prediction: "Dự đoán tiến độ",
    explore: "Khám phá tất cả công cụ AI",
  },

  cta: {
    title: "Sẵn sàng biến đổi tiếng Anh của bạn?",
    subtitle: "Tham gia cùng hàng ngàn học viên đang chinh phục tiếng Anh cùng AI. Bắt đầu miễn phí — không cần thẻ tín dụng.",
    button: "Tạo tài khoản miễn phí",
    secondary: "Xem bản demo",
  },

  footer: {
    tagline: "Nền tảng học tiếng Anh tiên tiến nhất được dẫn dắt bởi AI.",
    product: "Sản phẩm",
    resources: "Tài nguyên",
    company: "Công ty",
    about: "Giới thiệu",
    blog: "Blog",
    careers: "Việc làm",
    help: "Trung tâm trợ giúp",
    privacy: "Chính sách bảo mật",
    terms: "Điều khoản dịch vụ",
    contact: "Liên hệ",
    rights: "Đã đăng ký bản quyền.",
    madeWith: "Được tạo nên bằng niềm đam mê cho người học ngôn ngữ trên khắp thế giới.",
    version: "Phiên bản",
  },

  common: {
    loading: "Đang tải…",
    error: "Đã có lỗi xảy ra",
    retry: "Thử lại",
    cancel: "Hủy",
    save: "Lưu",
    delete: "Xóa",
    edit: "Chỉnh sửa",
    confirm: "Xác nhận",
    next: "Tiếp theo",
    previous: "Trước đó",
    back: "Quay lại",
    skip: "Bỏ qua",
    finish: "Hoàn thành",
    search: "Tìm kiếm",
    filter: "Lọc",
    sort: "Sắp xếp",
    all: "Tất cả",
    none: "Không",
    yes: "Có",
    no: "Không",
    new: "Mới",
    popular: "Phổ biến",
    recommended: "Đề xuất",
    premium: "Cao cấp",
    free: "Miễn phí",
  },

  a11y: {
    toggleMenu: "Bật/tắt menu",
    toggleTheme: "Bật/tắt giao diện",
    selectLanguage: "Chọn ngôn ngữ",
    logo: "Logo EduSpeak AI",
    skipToContent: "Bỏ qua đến nội dung chính",
  },
};
