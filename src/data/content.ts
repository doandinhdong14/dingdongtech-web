export type Language = "VIE" | "ENG";

export interface HeroSlide {
  id: string;
  image: string;
  alt: string;
  titleLines: Record<Language, [string, string]>;
  description: Record<Language, string>;
}

export interface EcosystemPillar {
  id: string;
  badge: Record<Language, string>;
  title: string;
  description: Record<Language, string>;
  image: string;
  imageAlt: string;
  actionType: "scroll" | "dingdongspeak" | "lms";
  ctaLabel: Record<Language, string>;
  externalUrl?: string;
}

export type ProductCategory =
  | "Tất cả"
  | "Ngoại ngữ AI"
  | "Học tập & Năng suất"
  | "Đời sống & Hệ sinh thái";

export interface EcosystemProduct {
  id: string;
  name: string;
  tagline: string;
  category: Exclude<ProductCategory, "Tất cả">;
  badge: string;
  description: string;
  highlights: string[];
  status: string;
  externalUrl?: string;
  image: string;
  imageAlt: string;
}

export interface ShowcaseGalleryItem {
  id: string;
  image: string;
  alt: string;
  tag: Record<Language, string>;
  caption: Record<Language, string>;
}

export interface CurriculumModule {
  code: string;
  title: string;
  detail: string;
}

export interface CurriculumTrack {
  id: string;
  tabLabel: string;
  tabMeta: string;
  levelBadge: string;
  title: string;
  duration: string;
  description: string;
  modules: CurriculumModule[];
  tools: string[];
  outcomes: string[];
}

export interface LabPreset {
  id: string;
  label: string;
  promptIdea: string;
  slug: string;
  specCommand: string;
  architectureSummary: string;
  stack: string[];
  roadmap: { step: string; detail: string }[];
}

export type NewsSectionFilter = "all" | "world-ai" | "dingdongtech";

export interface NewsArticle {
  id: string;
  sectionType: "world-ai" | "dingdongtech";
  category: string;
  featured?: boolean;
  date: string;
  readTime: string;
  author: string;
  image: string;
  imageAlt: string;
  title: string;
  excerpt: string;
  paragraphs: string[];
  takeaways: string[];
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export interface SyllabusWeek {
  week: string;
  phase: string;
  title: string;
  sessions: string;
  deliverable: string;
  topics: string[];
}

export interface CourseFormatCard {
  id: string;
  title: string;
  badge: string;
  schedule: string;
  classSize: string;
  highlights: string[];
}

export const NAV_LABELS: Record<
  Language,
  {
    courses: string;
    products: string;
    news: string;
    about: string;
    register: string;
  }
> = {
  VIE: {
    courses: "Khóa học",
    products: "Sản phẩm",
    news: "Tin tức",
    about: "Về chúng tôi",
    register: "ĐĂNG KÝ",
  },
  ENG: {
    courses: "Courses",
    products: "Products",
    news: "News",
    about: "About Us",
    register: "REGISTER",
  },
};

export const HERO_UI: Record<
  Language,
  {
    ctaPrimary: string;
    exploreMore: string;
  }
> = {
  VIE: {
    ctaPrimary: "KHÁM PHÁ NGAY",
    exploreMore: "KHÁM PHÁ THÊM",
  },
  ENG: {
    ctaPrimary: "EXPLORE NOW",
    exploreMore: "DISCOVER MORE",
  },
};

export const HERO_SLIDES: HeroSlide[] = [
  {
    id: "slide-1",
    image: "/images/hero-studio.webp",
    alt: "Phòng Lab AI kính hiện đại của DingDongTech tại Hà Nội",
    titleLines: {
      VIE: ["Cùng DingDongTech", "kiến tạo thế hệ tiên phong AI"],
      ENG: ["With DingDongTech,", "build the AI pioneer generation"],
    },
    description: {
      VIE: "Với định hướng chuẩn hóa năng lực trí tuệ nhân tạo cho học sinh THPT, DingDongTech phát triển chương trình đào tạo Vibecoding thực chiến cùng hệ sinh thái nền tảng học tập thông minh, kiến tạo lợi thế cạnh tranh bền vững cho thế hệ trẻ.",
      ENG: "Committed to standardizing applied AI literacy for high school students in Vietnam, DingDongTech delivers hands-on Vibecoding training and a connected learning ecosystem that builds lasting advantages.",
    },
  },
  {
    id: "slide-2",
    image: "/images/hero-vibecode.webp",
    alt: "Trạm thực hành Vibecoding và điều phối mô hình AI chuyên sâu",
    titleLines: {
      VIE: ["Tư duy hệ thống.", "Làm chủ Vibecoding thực chiến"],
      ENG: ["Systems Thinking.", "Master Applied Vibecoding"],
    },
    description: {
      VIE: "Vượt qua rào cản ghi nhớ cú pháp thuần túy. Học viên được rèn luyện tư duy thiết kế sản phẩm, điều phối mô hình AI chuyên sâu và triển khai ứng dụng vận hành thực tế trong 08 tuần.",
      ENG: "Move beyond rote syntax memorization. Students learn product architecture, multi-model AI orchestration, and ship live production applications in just 08 weeks.",
    },
  },
  {
    id: "slide-3",
    image: "/images/students-collab.webp",
    alt: "Học sinh THPT hợp tác xây dựng sản phẩm công nghệ tại DingDongTech",
    titleLines: {
      VIE: ["Từ ý tưởng học thuật", "đến sản phẩm công nghệ thực tiễn"],
      ENG: ["From academic ideas", "to real-world tech products"],
    },
    description: {
      VIE: "Kết nối đồng bộ giữa chương trình đào tạo AI THPT, DingDongSpeak, Bee IELTS, DingDong HSK, DingDong Note, DingDong Healthcare và DingDong LMS trong một hệ sinh thái duy nhất.",
      ENG: "Seamlessly uniting High School AI Training, DingDongSpeak, Bee IELTS, DingDong HSK, DingDong Note, DingDong Healthcare, and DingDong LMS in one ecosystem.",
    },
  },
];

export const ECOSYSTEM_PILLARS: EcosystemPillar[] = [
  {
    id: "pillar-training",
    badge: {
      VIE: "01 • Chương trình trọng tâm",
      ENG: "01 • Flagship Program",
    },
    title: "Đào tạo AI & Vibecoding THPT",
    description: {
      VIE: "Lộ trình 08 tuần dành riêng cho học sinh lớp 10–12 xây dựng ứng dụng web, trợ lý AI và hồ sơ dự án thực tế mà không yêu cầu nền tảng lập trình trước.",
      ENG: "An 08-week track for grades 10–12 to build real web apps, AI assistants, and tech portfolios with zero prior coding background required.",
    },
    image: "/images/students-collab.webp",
    imageAlt: "Học sinh THPT thực hành nhóm cùng mentor tại phòng lab",
    actionType: "scroll",
    ctaLabel: {
      VIE: "Xem lộ trình đào tạo",
      ENG: "Explore curriculum",
    },
  },
  {
    id: "pillar-speak",
    badge: {
      VIE: "02 • AI Speaking",
      ENG: "02 • AI Speaking",
    },
    title: "DingDongSpeak",
    description: {
      VIE: "Nền tảng luyện giao tiếp và chuẩn hóa phát âm tiếng Anh tích hợp AI thời gian thực, hỗ trợ học sinh tự tin thuyết trình dự án công nghệ và phỏng vấn học bổng.",
      ENG: "Real-time AI English speaking and pronunciation coach empowering students to pitch tech products and ace scholarship interviews.",
    },
    image: "/images/dingdongspeak-ai.webp",
    imageAlt: "Đồ họa sóng âm AI của nền tảng DingDongSpeak",
    actionType: "dingdongspeak",
    ctaLabel: {
      VIE: "Khám phá sản phẩm",
      ENG: "Explore product",
    },
    externalUrl: "https://dingdongspeak.com",
  },
  {
    id: "pillar-lms",
    badge: {
      VIE: "03 • Learning OS",
      ENG: "03 • Learning OS",
    },
    title: "DingDong LMS Portal",
    description: {
      VIE: "Hệ thống quản trị học tập tập trung: lưu trữ học liệu, kiểm soát tiến độ từng tuần, chấm điểm sản phẩm và kết nối minh bạch giữa Cố vấn – Học viên – Phụ huynh.",
      ENG: "Centralized learning operating system uniting study materials, weekly project milestones, mentor feedback, and parent visibility.",
    },
    image: "/images/lms-modules.webp",
    imageAlt: "Mô hình 3D các module học tập trên DingDong LMS Portal",
    actionType: "lms",
    ctaLabel: {
      VIE: "Mở bản xem trước LMS",
      ENG: "Open LMS preview",
    },
  },
];

export const ECOSYSTEM_PRODUCTS: EcosystemProduct[] = [
  {
    id: "dingdong-speak",
    name: "DingDong Speak",
    tagline: "Luyện giao tiếp & phát âm tiếng Anh AI thời gian thực",
    category: "Ngoại ngữ AI",
    badge: "01 • Voice AI",
    description:
      "Trợ lý luyện nói tiếng Anh tương tác 1-1 theo ngữ cảnh học thuật, thuyết trình Demo Day công nghệ và phỏng vấn học bổng quốc tế với phân tích ngữ âm tức thì.",
    highlights: [
      "Chấm điểm phát âm từng âm vị & ngữ điệu theo thời gian thực",
      "Nhập vai hội đồng giám khảo KHKT & phỏng vấn tuyển sinh",
      "Kho chủ đề STEM, AI và giao tiếp đời sống cho học sinh THPT",
    ],
    status: "Đang vận hành",
    externalUrl: "https://dingdongspeak.com",
    image: "/images/dingdongspeak-ai.webp",
    imageAlt: "Đồ họa 3D sóng âm của nền tảng DingDong Speak",
  },
  {
    id: "bee-ielts",
    name: "Bee IELTS",
    tagline: "Nền tảng luyện thi IELTS 4 kỹ năng cá nhân hóa bằng AI",
    category: "Ngoại ngữ AI",
    badge: "02 • Exam AI",
    description:
      "Hệ thống luyện đề và chấm chữa Speaking & Writing chi tiết theo chuẩn Band Descriptor chính thức, tối ưu lộ trình tăng band nhanh cho học sinh xét tuyển đại học.",
    highlights: [
      "Chấm Writing Task 1 & 2 kèm gợi ý nâng cấp từ vựng học thuật",
      "Phòng thi thử Speaking mô phỏng áp lực phòng thi thật",
      "Lộ trình ôn tập thích ứng theo mục tiêu 6.5 – 8.0+",
    ],
    status: "Đang vận hành",
    image: "/images/product-bee-ielts.webp",
    imageAlt: "Mô phỏng khối học liệu thông minh của Bee IELTS",
  },
  {
    id: "dingdong-hsk",
    name: "DingDong HSK",
    tagline: "Luyện thi tiếng Trung HSK 1–6 thông minh với AI nhận diện thanh điệu",
    category: "Ngoại ngữ AI",
    badge: "03 • Chinese AI",
    description:
      "Ứng dụng học tiếng Trung toàn diện dành cho học sinh phổ thông: chỉnh chuẩn 4 thanh điệu, luyện viết thứ tự nét chữ Hán trên màn hình và ôn đề HSK theo cấp độ.",
    highlights: [
      "Nhận diện sai lệch thanh điệu & phản xạ hội thoại HSKK",
      "Ghi nhớ bộ thủ và từ vựng HSK 1–6 qua lặp lại ngắt quãng",
      "Ngân hàng đề mô phỏng chuẩn cấu trúc HSK mới nhất",
    ],
    status: "Đang vận hành",
    image: "/images/product-dingdong-hsk.webp",
    imageAlt: "Đồ họa khối ngôn ngữ AI của nền tảng DingDong HSK",
  },
  {
    id: "dingdong-note",
    name: "DingDong Note",
    tagline: "Sổ tay ghi chép học tập AI: tóm tắt bài giảng & tạo flashcard",
    category: "Học tập & Năng suất",
    badge: "04 • Smart Notes",
    description:
      "Không gian ghi chú thông minh giúp học sinh biến bài giảng, tài liệu PDF hoặc ghi âm lớp học thành bản tóm tắt có cấu trúc, sơ đồ tư duy và bộ thẻ ôn tập chỉ trong vài giây.",
    highlights: [
      "Tự động tóm tắt tài liệu dài thành ghi chú gạch đầu dòng",
      "Sinh Flashcard & câu hỏi trắc nghiệm ôn thi cuối kỳ",
      "Đồng bộ tài liệu môn học trực tiếp với DingDong LMS",
    ],
    status: "Phiên bản Beta",
    image: "/images/product-dingdong-note.webp",
    imageAlt: "Đồ họa 3D các lớp ghi chú và sơ đồ tư duy DingDong Note",
  },
  {
    id: "dingdong-healthcare",
    name: "DingDong Healthcare",
    tagline: "Trợ lý AI cân bằng sức khỏe học đường & nhịp sinh hoạt học sinh",
    category: "Đời sống & Hệ sinh thái",
    badge: "05 • Health AI",
    description:
      "Giải pháp đồng hành bảo vệ sức khỏe thể chất và tinh thần mùa ôn thi: theo dõi nhịp nghỉ ngơi mắt, nhắc vận động nhẹ, tư vấn dinh dưỡng học đường và giảm căng thẳng.",
    highlights: [
      "Nhắc lịch nghỉ mắt Pomodoro & giãn cơ khi học máy tính",
      "Nhật ký theo dõi giấc ngủ, năng lượng và áp lực ôn thi",
      "Gợi ý thực đơn & thói quen lành mạnh cho lứa tuổi THPT",
    ],
    status: "Đang triển khai",
    image: "/images/product-dingdong-healthcare.webp",
    imageAlt: "Thiết kế tối giản vòng sức khỏe AI DingDong Healthcare",
  },
  {
    id: "dingdong-gift",
    name: "DingDong Gift",
    tagline: "Hệ thống quà tặng công nghệ & phần thưởng học tập số",
    category: "Đời sống & Hệ sinh thái",
    badge: "06 • Rewards",
    description:
      "Nền tảng tích điểm thành tích học tập và trao tặng học bổng số, voucher học liệu, bộ kit sáng tạo công nghệ hoặc quà tặng tri ân giữa phụ huynh – học sinh – nhà trường.",
    highlights: [
      "Quy đổi điểm chuyên cần & dự án xuất sắc thành quà tặng",
      "Hỗ trợ cấp học bổng số minh bạch cho học sinh đạt giải KHKT",
      "Tích hợp trực tiếp với tài khoản DingDong LMS",
    ],
    status: "Đang vận hành",
    image: "/images/product-dingdong-gift.webp",
    imageAlt: "Khối quà tặng số công nghệ DingDong Gift",
  },
  {
    id: "dingdong-lms",
    name: "DingDong LMS Portal",
    tagline: "Hệ điều hành học tập kết nối Học viên – Cố vấn – Phụ huynh",
    category: "Học tập & Năng suất",
    badge: "07 • Learning OS",
    description:
      "Trung tâm quản lý toàn bộ khóa học AI & Vibecoding: lưu trữ học liệu, theo dõi tiến độ 08 tuần, đánh giá mã nguồn dự án và gửi báo cáo định kỳ cho phụ huynh.",
    highlights: [
      "Dashboard tiến độ từng tuần & trạng thái triển khai sản phẩm",
      "Lưu lịch sử nhận xét chi tiết từ Mentor kỹ thuật",
      "Đồng bộ một tài khoản duy nhất trên toàn hệ sinh thái",
    ],
    status: "Đang vận hành",
    image: "/images/lms-modules.webp",
    imageAlt: "Kiến trúc module học tập trên DingDong LMS Portal",
  },
  {
    id: "vibecode-studio",
    name: "Vibecode Studio",
    tagline: "Phòng mô phỏng đặc tả kiến trúc & triển khai sản phẩm AI",
    category: "Học tập & Năng suất",
    badge: "08 • Builder Lab",
    description:
      "Công cụ hỗ trợ học sinh chuyển hóa ý tưởng học đường thành bản đặc tả prompt chuẩn kỹ thuật, chọn lọc AI & Tech Stack và lộ trình 4 bước xuất bản web thực tế.",
    highlights: [
      "Kho đề tài mẫu chuẩn hóa theo năng lực học sinh THPT",
      "Sinh tệp đặc tả blueprint_<slug>.md có thể sao chép ngay",
      "Tích hợp trực tiếp vào giáo trình thực hành 12 buổi lab",
    ],
    status: "Đang vận hành",
    image: "/images/hero-vibecode.webp",
    imageAlt: "Trạm làm việc Vibecode Studio kết nối đa mô hình AI",
  },
];

export const BENTO_GALLERY: ShowcaseGalleryItem[] = [
  {
    id: "gal-1",
    image: "/images/hero-studio.webp",
    alt: "Không gian Studio Lab kính hiện đại tại Hà Nội",
    tag: { VIE: "AI Lab Hà Nội", ENG: "Hanoi AI Studio" },
    caption: {
      VIE: "Phòng Lab chuẩn studio công nghệ với hệ thống trạm thực hành chuyên biệt",
      ENG: "Modern glass-walled AI innovation lab equipped for collaborative sprints",
    },
  },
  {
    id: "gal-2",
    image: "/images/students-collab.webp",
    alt: "Nhóm học sinh lớp 10-12 hợp tác lập trình Vibecoding",
    tag: { VIE: "Team Sprint", ENG: "Team Sprint" },
    caption: {
      VIE: "Học viên lớp 10–12 thảo luận kiến trúc tính năng theo nhóm nhỏ 3–4 bạn",
      ENG: "High school cohorts prototyping product flows in focused mentor-led pods",
    },
  },
  {
    id: "gal-3",
    image: "/images/student-demoday.webp",
    alt: "Học sinh thuyết trình sản phẩm tại Demo Day",
    tag: { VIE: "Demo Day", ENG: "Demo Day" },
    caption: {
      VIE: "Bảo vệ trực tiếp sản phẩm AI hoàn chỉnh trước hội đồng cố vấn và phụ huynh",
      ENG: "Students pitching live deployed AI applications to mentors and parents",
    },
  },
  {
    id: "gal-4",
    image: "/images/hero-vibecode.webp",
    alt: "Trạm làm việc Vibecoding kết nối đa mô hình AI",
    tag: { VIE: "Vibecode Station", ENG: "Vibecode Station" },
    caption: {
      VIE: "Quy trình đặc tả prompt chuẩn kỹ thuật kết hợp kiểm thử giao diện trực quan",
      ENG: "Structured prompt specification paired with live full-stack iteration",
    },
  },
  {
    id: "gal-5",
    image: "/images/lms-modules.webp",
    alt: "Kiến trúc module hóa trên DingDong LMS",
    tag: { VIE: "LMS Architecture", ENG: "LMS Architecture" },
    caption: {
      VIE: "Bản đồ năng lực và báo cáo tiến độ đồng bộ tức thì tới phụ huynh",
      ENG: "Modular competency tracking and real-time parent milestone updates",
    },
  },
  {
    id: "gal-6",
    image: "/images/dingdongspeak-ai.webp",
    alt: "Mô phỏng phân tích phát âm thời gian thực DingDongSpeak",
    tag: { VIE: "Voice AI Engine", ENG: "Voice AI Engine" },
    caption: {
      VIE: "Chấm điểm ngữ âm và phản xạ thuyết trình song ngữ theo thời gian thực",
      ENG: "Real-time acoustic scoring and bilingual presentation coaching",
    },
  },
];

export const CURRICULUM_TRACKS: CurriculumTrack[] = [
  {
    id: "zero-to-one",
    tabLabel: "Vibecode Zero-to-One",
    tabMeta: "08 Tuần • 16 Buổi",
    levelBadge: "Tiêu chuẩn THPT • Không cần nền tảng code",
    title: "Lộ trình Làm chủ AI & Vibecoding Nền tảng",
    duration: "08 Tuần • 16 Buổi (12 buổi thực hành dự án)",
    description:
      "Thiết kế chuyên biệt cho học sinh lớp 10–12 muốn chuyển từ người dùng AI thụ động thành người kiến tạo sản phẩm web và trợ lý thông minh chạy thực tế trên internet.",
    modules: [
      {
        code: "01",
        title: "Tư duy Hệ thống & Đặc tả Sản phẩm",
        detail:
          "Phân rã bài toán học đường, vẽ luồng trải nghiệm người dùng và viết đặc tả kỹ thuật chuẩn cho AI.",
      },
      {
        code: "02",
        title: "Giao diện Hiện đại với Vibecoding",
        detail:
          "Xây dựng giao diện đáp ứng đa thiết bị bằng Tailwind CSS và điều phối trợ lý lập trình Cursor / Gemini.",
      },
      {
        code: "03",
        title: "Tích hợp Trí tuệ Nhân tạo & Dữ liệu",
        detail:
          "Kết nối Gemini API, thiết kế system prompt chống ảo giác và lưu trữ dữ liệu người dùng với Supabase.",
      },
      {
        code: "04",
        title: "Triển khai Production & Demo Day",
        detail:
          "Quản lý mã nguồn GitHub, phát hành tên miền trên Vercel và thuyết trình dự án bằng tiếng Việt/Anh.",
      },
    ],
    tools: ["Gemini", "Cursor AI", "Next.js", "Tailwind CSS", "GitHub", "Vercel", "Supabase"],
    outcomes: [
      "Sở hữu tối thiểu 03+ sản phẩm web & AI hoạt động ổn định kèm đường dẫn truy cập công khai.",
      "Thành thạo quy trình đặc tả bài toán, đọc hiểu cấu trúc code và sửa lỗi hệ thống cùng AI.",
      "Xây dựng Portfolio cá nhân chuẩn chỉnh phục vụ xét tuyển đại học, học bổng hoặc câu lạc bộ.",
      "Tự tin thuyết trình sản phẩm trước hội đồng chuyên môn trong ngày tốt nghiệp Demo Day.",
    ],
  },
  {
    id: "agent-fullstack",
    tabLabel: "AI Agent & Full-Stack Lab",
    tabMeta: "10 Tuần • 20 Buổi",
    levelBadge: "Chuyên sâu • Giới hạn 08 học viên / lớp",
    title: "Phòng Lab Kỹ thuật AI Agent & Ứng dụng Toàn diện",
    duration: "10 Tuần • 20 Buổi (Kèm 1-1 Review Kiến trúc)",
    description:
      "Dành cho học sinh đã hoàn thành nền tảng hoặc có kiến thức tin học cơ bản, tập trung xây dựng hệ thống đa tác tử (Multi-Agent), RAG tìm kiếm học liệu và cơ sở dữ liệu bảo mật.",
    modules: [
      {
        code: "01",
        title: "Kiến trúc Backend & Xác thực Người dùng",
        detail:
          "Thiết kế lược đồ cơ sở dữ liệu quan hệ, phân quyền học sinh/giáo viên và bảo mật API route.",
      },
      {
        code: "02",
        title: "Hệ thống RAG & Kho Tri thức Riêng",
        detail:
          "Vector hóa tài liệu sách giáo khoa/PDF để AI trả lời bám sát nguồn chuẩn xác.",
      },
      {
        code: "03",
        title: "Điều phối Tool-Calling & AI Agent",
        detail:
          "Xây dựng tác tử AI tự động lập lịch ôn tập, chấm bài tự luận và xuất báo cáo học tập.",
      },
      {
        code: "04",
        title: "Kiểm thử Hiệu năng & Giám sát Vận hành",
        detail:
          "Tối ưu tốc độ phản hồi streaming, đo lường chi phí token và triển khai thực nghiệm cho người dùng thật.",
      },
    ],
    tools: [
      "TypeScript",
      "Next.js App Router",
      "Gemini API",
      "Supabase Auth & Vector",
      "Cursor AI",
      "Vercel",
    ],
    outcomes: [
      "Hoàn thiện 01 sản phẩm Full-Stack AI có đăng nhập, cơ sở dữ liệu thật và khả năng mở rộng.",
      "Nắm vững nguyên lý RAG, Tool-Calling và kiểm soát chất lượng đầu ra của mô hình ngôn ngữ lớn.",
      "Có lịch sử đóng góp mã nguồn bài bản trên GitHub dưới sự đánh giá trực tiếp từ kỹ sư phần mềm.",
      "Đủ năng lực đảm nhận vai trò Tech Lead trong các dự án học đường hoặc hackathon cấp THPT.",
    ],
  },
  {
    id: "mentor-khkt",
    tabLabel: "Cố vấn 1-1 KHKT & Du học",
    tabMeta: "Linh hoạt 06–12 Tuần",
    levelBadge: "Cá nhân hóa 1-1 • Mục tiêu Cuộc thi & Hồ sơ",
    title: "Đồng hành Nghiên cứu KHKT & Hồ sơ Công nghệ Du học",
    duration: "06–12 Tuần (Lịch cố vấn linh hoạt theo tiến độ thi)",
    description:
      "Chương trình cố vấn 1-1 chuyên sâu giúp học sinh biến ý tưởng nghiên cứu khoa học kỹ thuật (KHKT), sáng kiến cộng đồng hoặc hoạt động ngoại khóa thành sản phẩm công nghệ có tác động đo lường được.",
    modules: [
      {
        code: "01",
        title: "Định vị Đề tài Khác biệt & Tính Thực tiễn",
        detail:
          "Rà soát khoảng trống giải pháp, xác định đối tượng thụ hưởng và thiết kế mô hình thử nghiệm MVP.",
      },
      {
        code: "02",
        title: "Phát triển Nguyên mẫu Sản phẩm (Prototype)",
        detail:
          "Ứng dụng Vibecoding tăng tốc triển khai ứng dụng thử nghiệm trong 2–3 tuần đầu.",
      },
      {
        code: "03",
        title: "Thử nghiệm Thực tế & Thu thập Số liệu",
        detail:
          "Triển khai dùng thử tại trường học/cộng đồng, phân tích số liệu phản hồi để đưa vào báo cáo khoa học.",
      },
      {
        code: "04",
        title: "Hoàn thiện Hồ sơ, Poster & Luyện Phản biện",
        detail:
          "Chuẩn hóa tài liệu kỹ thuật, quay video demo sản phẩm và luyện phản biện song ngữ cùng DingDongSpeak.",
      },
    ],
    tools: [
      "Gemini",
      "Cursor AI",
      "DingDong LMS",
      "DingDongSpeak",
      "Figma",
      "GitHub",
      "Vercel",
    ],
    outcomes: [
      "Sản phẩm công nghệ hoàn chỉnh kèm bộ số liệu thử nghiệm thực tế thuyết phục ban giám khảo.",
      "Hồ sơ dự án (Case Study + Video Demo + Repository) nổi bật cho hồ sơ du học STEM / CS.",
      "Rèn luyện kỹ năng viết báo cáo khoa học và trả lời phản biện sắc bén bằng cả tiếng Việt và tiếng Anh.",
      "Báo cáo tiến độ định kỳ 2 tuần/lần gửi trực tiếp tới phụ huynh qua DingDong LMS.",
    ],
  },
];

export const LAB_PRESETS: LabPreset[] = [
  {
    id: "exam-prep",
    label: "App Ôn Thi THPT AI",
    promptIdea:
      "App Ôn Thi THPT AI cá nhân hóa lộ trình theo từng chuyên đề Toán - Lý - Anh",
    slug: "app_on_thi_thpt_ai",
    specCommand:
      'vibecode init --target="THPT National Exam AI" --mode="adaptive-quiz" --guardrail="strict-syllabus"',
    architectureSummary:
      "Ứng dụng web ôn tập thông minh phân tích điểm yếu theo từng ma trận đề thi THPT, sinh câu hỏi tương tự kèm lời giải từng bước và theo dõi độ thành thạo theo thời gian thực.",
    stack: [
      "Next.js 15",
      "Gemini 2.5 Flash",
      "Supabase PostgreSQL",
      "Tailwind CSS",
      "Vercel Edge",
    ],
    roadmap: [
      {
        step: "Bước 01 • Chuẩn hóa dữ liệu",
        detail: "Thiết lập ngân hàng chuyên đề & cấu trúc đề minh họa Bộ GD&ĐT.",
      },
      {
        step: "Bước 02 • Engine chẩn đoán",
        detail: "Gọi Gemini API chấm bài tự động và gắn thẻ lỗ hổng kiến thức.",
      },
      {
        step: "Bước 03 • Giao diện luyện đề",
        detail: "Xây dựng đồng hồ đếm ngược, bảng kết quả trực quan và giải thích chi tiết.",
      },
      {
        step: "Bước 04 • Đóng gói & Demo",
        detail: "Phát hành bản web cho bạn cùng lớp thi thử và thu thập phản hồi.",
      },
    ],
  },
  {
    id: "portfolio",
    label: "Web Portfolio Cá Nhân",
    promptIdea:
      "Web Portfolio Cá Nhân chuẩn editorial công nghệ dành cho hồ sơ học bổng STEM",
    slug: "web_portfolio_ca_nhan",
    specCommand:
      'vibecode init --target="STEM Scholarship Portfolio" --style="editorial-minimal" --i18n="vi,en"',
    architectureSummary:
      "Trang hồ sơ năng lực tương tác cao trình bày các dự án AI, thành tích học thuật và nhật ký nghiên cứu với chuyển đổi song ngữ Việt – Anh và trợ lý AI giới thiệu dự án.",
    stack: [
      "Next.js App Router",
      "TypeScript",
      "Tailwind CSS",
      "Framer Motion",
      "Vercel",
    ],
    roadmap: [
      {
        step: "Bước 01 • Định vị câu chuyện",
        detail: "Cấu trúc hóa 3 dự án nổi bật theo khung Bối cảnh – Giải pháp – Tác động.",
      },
      {
        step: "Bước 02 • Thiết kế Editorial",
        detail: "Dựng hệ thống lưới gọn gàng, thẻ dự án tương tác và chế độ xem Case Study.",
      },
      {
        step: "Bước 03 • Tích hợp AI Assistant",
        detail: "Nhúng hộp hỏi đáp nhanh giúp hội đồng tuyển sinh tra cứu thông tin dự án.",
      },
      {
        step: "Bước 04 • Tối ưu SEO & Tên miền",
        detail: "Gắn metadata chuẩn, kiểm tra tốc độ Lighthouse > 95 và xuất bản.",
      },
    ],
  },
  {
    id: "ai-tutor",
    label: "Gia Sư Giải Toán / Anh",
    promptIdea:
      "Gia Sư Giải Toán / Anh theo phương pháp gợi mở từng bước Socratic cho học sinh cấp 3",
    slug: "gia_su_giai_toan_anh",
    specCommand:
      'vibecode init --target="Socratic AI Tutor" --subjects="math,english" --pedagogy="step-by-step"',
    architectureSummary:
      "Trợ lý học tập không đưa ngay đáp án cuối cùng mà đặt câu hỏi gợi ý từng bước, kết hợp hiển thị công thức toán KaTeX và luyện phát âm câu tiếng Anh chuẩn xác.",
    stack: [
      "Next.js",
      "Gemini Multimodal",
      "KaTeX Renderer",
      "Web Speech / DingDongSpeak API",
      "Supabase",
    ],
    roadmap: [
      {
        step: "Bước 01 • Thiết kế sư phạm",
        detail: "Viết System Prompt bắt buộc AI gợi mở 3 tầng trước khi chốt lời giải.",
      },
      {
        step: "Bước 02 • Nhập liệu đa phương thức",
        detail: "Hỗ trợ chụp ảnh đề bài hoặc gõ công thức trực tiếp trên trình duyệt.",
      },
      {
        step: "Bước 03 • Hiển thị toán & âm thanh",
        detail: "Render công thức sắc nét và phát âm mẫu cho phần luyện tiếng Anh.",
      },
      {
        step: "Bước 04 • Lưu lịch sử lỗi sai",
        detail: "Tự động tổng hợp sổ tay câu hỏi hay nhầm để ôn lại trước kỳ thi.",
      },
    ],
  },
  {
    id: "mini-game",
    label: "Mini Game 2D Trình Duyệt",
    promptIdea:
      "Mini Game 2D Trình Duyệt kết hợp giải đố kiến thức Vật lý & Logic trên Canvas",
    slug: "mini_game_2d_trinh_duyet",
    specCommand:
      'vibecode init --target="Physics Puzzle 2D" --engine="html5-canvas" --fps="60"',
    architectureSummary:
      "Trò chơi giải đố tương tác 60 FPS chạy mượt trên cả điện thoại và laptop, kết hợp cơ chế vật lý rơi tự do, bảng xếp hạng lớp học và trình tạo màn chơi bằng AI.",
    stack: [
      "HTML5 Canvas",
      "TypeScript",
      "Tailwind CSS",
      "Gemini Level Generator",
      "Supabase Realtime",
    ],
    roadmap: [
      {
        step: "Bước 01 • Vòng lặp Game 60 FPS",
        detail: "Thiết lập requestAnimationFrame, va chạm vật lý và điều khiển bàn phím/chạm.",
      },
      {
        step: "Bước 02 • Hệ thống màn chơi",
        detail: "Xây dựng 05 màn thử thách tăng dần độ khó kết hợp câu hỏi kiến thức.",
      },
      {
        step: "Bước 03 • AI sinh màn chơi",
        detail: "Cho phép người chơi mô tả bối cảnh để AI sinh cấu hình màn chơi JSON mới.",
      },
      {
        step: "Bước 04 • Bảng xếp hạng",
        detail: "Lưu điểm cao theo thời gian thực và chia sẻ link thách đấu bạn bè.",
      },
    ],
  },
];

export const NEWS_ARTICLES: NewsArticle[] = [
  // Phần 1: Tin tức về AI trên thế giới
  {
    id: "world-ai-1",
    sectionType: "world-ai",
    category: "AI trên thế giới",
    featured: true,
    date: "18/03/2026",
    readTime: "5 phút đọc",
    author: "Ban Nghiên cứu Xu hướng AI Toàn cầu",
    image: "/images/news-world-ai.webp",
    imageAlt: "Minh họa mạng lưới trí tuệ nhân tạo toàn cầu",
    title:
      "Làn sóng Agentic Coding & Vibecoding đang tái định nghĩa giáo dục công nghệ trên toàn cầu",
    excerpt:
      "Từ Thung lũng Silicon đến các trường trung học tại Singapore và châu Âu, kỹ năng điều phối tác tử AI viết phần mềm đang dần thay thế cách học ghi nhớ cú pháp truyền thống.",
    paragraphs: [
      "Trong năm 2025–2026, các mô hình lập trình thế hệ mới đã chuyển từ gợi ý từng dòng lệnh sang khả năng hiểu toàn bộ kiến trúc dự án, tự động kiểm thử và sửa lỗi theo đặc tả ngôn ngữ tự nhiên.",
      "Điều này tạo ra bước ngoặt lớn cho giáo dục phổ thông: học sinh trung học tại nhiều quốc gia tiên tiến không còn phải mất hàng năm chỉ để cấu hình môi trường trước khi tạo ra sản phẩm đầu tiên.",
      "Thay vào đó, trọng tâm đào tạo dịch chuyển sang tư duy hệ thống, khả năng thiết kế trải nghiệm người dùng, kiểm chứng tính đúng đắn và đạo đức sử dụng AI có trách nhiệm.",
    ],
    takeaways: [
      "Kỹ năng viết đặc tả sản phẩm và kiểm định đầu ra AI trở thành năng lực cốt lõi toàn cầu.",
      "Thời gian đưa một ý tưởng học sinh lên ứng dụng chạy thực tế rút ngắn gấp 5–8 lần.",
      "Những học sinh biết kết hợp tư duy liên môn với công cụ AI sở hữu lợi thế vượt trội.",
    ],
  },
  {
    id: "world-ai-2",
    sectionType: "world-ai",
    category: "AI trên thế giới",
    date: "12/03/2026",
    readTime: "4 phút đọc",
    author: "DingDongTech Global Digest",
    image: "/images/hero-vibecode.webp",
    imageAlt: "Môi trường phát triển dự án AI hiện đại",
    title:
      "Các đại học hàng đầu thế giới đồng loạt đánh giá cao hồ sơ dự án AI thực tế của học sinh THPT",
    excerpt:
      "Báo cáo tuyển sinh STEM quốc tế cho thấy sản phẩm vận hành thật kèm số liệu người dùng giúp ứng viên nổi bật hơn hẳn các chứng chỉ lý thuyết đơn thuần.",
    paragraphs: [
      "Hội đồng tuyển sinh các ngành Khoa học Máy tính, Dữ liệu và Kỹ thuật ngày càng chú trọng vào câu hỏi: Ứng viên đã tự tay xây dựng giải pháp gì cho vấn đề quanh mình?",
      "Một ứng dụng web giải quyết bài toán học tập địa phương, công cụ hỗ trợ sức khỏe học đường hoặc trợ lý ôn thi có người dùng thật mang lại minh chứng rõ nét về năng lực tự học và sáng tạo.",
      "Xu hướng này lý giải vì sao nhiều học sinh lớp 10–11 chủ động xây dựng Portfolio dự án công nghệ từ sớm thay vì chờ đến năm cuối cấp.",
    ],
    takeaways: [
      "Minh chứng sản phẩm thật (Live URL + Case Study) có trọng lượng cao trong xét tuyển.",
      "Bài toán xuất phát từ đời sống học đường Việt Nam tạo dấu ấn bản sắc riêng.",
      "Cần lưu trữ quá trình thử nghiệm và cải tiến sản phẩm bài bản.",
    ],
  },
  {
    id: "world-ai-3",
    sectionType: "world-ai",
    category: "AI trên thế giới",
    date: "05/03/2026",
    readTime: "4 phút đọc",
    author: "DingDongTech EdTech Lab",
    image: "/images/dingdongspeak-ai.webp",
    imageAlt: "Công nghệ AI xử lý giọng nói thời gian thực",
    title:
      "AI đa phương thức thời gian thực mở ra kỷ nguyên luyện ngoại ngữ và gia sư 1-1 cá nhân hóa",
    excerpt:
      "Công nghệ nhận diện giọng nói độ trễ thấp kết hợp mô hình ngôn ngữ giúp học sinh luyện phát âm tiếng Anh, tiếng Trung và giải bài tập theo phương pháp gợi mở.",
    paragraphs: [
      "Thay vì các bài tập điền khuyết tĩnh, AI đa phương thức hiện nay có thể lắng nghe trực tiếp ngữ điệu người học, chỉ ra lỗi sai ở từng âm vị và phản hồi tự nhiên như người bản xứ.",
      "Trong học tập ngoại ngữ như IELTS hay HSK, khả năng luyện tập không giới hạn thời gian với mức độ cá nhân hóa cao giúp xóa bỏ rào cản ngại nói của học sinh phổ thông.",
      "Cùng lúc đó, phương pháp gia sư Socratic bằng AI giúp các em tự tư duy tìm ra lời giải thay vì phụ thuộc đáp án có sẵn.",
    ],
    takeaways: [
      "Luyện nói ngoại ngữ thời gian thực giúp cải thiện phản xạ rõ rệt trong 4–8 tuần.",
      "Cá nhân hóa lộ trình theo lỗ hổng kiến thức riêng của từng học sinh.",
      "Kết hợp đồng bộ giữa luyện ngôn ngữ và thực hành dự án công nghệ.",
    ],
  },
  // Phần 2: Tin tức về DingDongTech
  {
    id: "ddt-news-1",
    sectionType: "dingdongtech",
    category: "Về DingDongTech",
    featured: true,
    date: "14/03/2026",
    readTime: "5 phút đọc",
    author: "Ban Chuyên môn DingDongTech",
    image: "/images/students-collab.webp",
    imageAlt: "Học sinh THPT thực hành Vibecoding tại DingDongTech",
    title:
      "Vì sao học sinh THPT nên học Vibecoding thay vì chỉ học thuộc cú pháp code?",
    excerpt:
      "Tại DingDongTech, học sinh lớp 10–12 được dẫn dắt từ tư duy phân tích bài toán đến làm chủ công cụ AI và phát hành tối thiểu 03+ sản phẩm thực tế sau 08 tuần.",
    paragraphs: [
      "Trước đây, một học sinh lớp 10 muốn tự tay làm một ứng dụng web hoàn chỉnh thường mất từ 6 đến 12 tháng chỉ để làm quen với biến, vòng lặp và cấu hình môi trường. Phần lớn các em bỏ cuộc trước khi nhìn thấy sản phẩm đầu tiên chạy được.",
      "Vibecoding thay đổi hoàn toàn trình tự đó. Thay vì học thuộc lòng cú pháp rời rạc, học sinh học cách mô tả chính xác bài toán, chia nhỏ hệ thống thành từng module rõ ràng, ra lệnh cho AI triển khai và trực tiếp kiểm thử hành vi trên trình duyệt.",
      "Tại DingDongTech, kỹ thuật luôn đi đôi với nền tảng hiểu biết cốt lõi: học viên không sao chép mù quáng mà được cố vấn hướng dẫn đọc cấu trúc dữ liệu, phát hiện lỗi logic và bảo đảm an toàn thông tin cho từng dòng code AI tạo ra.",
    ],
    takeaways: [
      "Rút ngắn thời gian từ ý tưởng đến sản phẩm chạy thật từ nhiều tháng xuống còn 08 tuần.",
      "Phát triển đồng thời tư duy thiết kế sản phẩm, kỹ năng đặt vấn đề và kiểm định đầu ra AI.",
      "Học sinh tập trung vào giá trị thực tiễn cho học tập và cộng đồng thay vì bài tập lý thuyết khô khan.",
    ],
  },
  {
    id: "ddt-news-2",
    sectionType: "dingdongtech",
    category: "Về DingDongTech",
    date: "08/03/2026",
    readTime: "4 phút đọc",
    author: "DingDongTech Product Team",
    image: "/images/lms-modules.webp",
    imageAlt: "Hệ sinh thái sản phẩm công nghệ giáo dục DingDongTech",
    title:
      "DingDongTech mở rộng hệ sinh thái sản phẩm: Bee IELTS, DingDong HSK, DingDong Note & DingDong Healthcare",
    excerpt:
      "Bên cạnh đào tạo Vibecoding và DingDongSpeak, hệ sinh thái mới hỗ trợ toàn diện từ học ngoại ngữ, ghi chú thông minh, quà tặng số đến chăm sóc sức khỏe học đường.",
    paragraphs: [
      "Nhằm đồng hành trọn vẹn cùng hành trình phát triển của học sinh THPT Việt Nam, DingDongTech chính thức mở rộng bản đồ sản phẩm kết nối xung quanh một tài khoản học tập thống nhất.",
      "Nhóm sản phẩm ngoại ngữ gồm DingDong Speak, Bee IELTS và DingDong HSK giúp học sinh làm chủ tiếng Anh và tiếng Trung cho mục tiêu học bổng, xét tuyển đại học và thuyết trình công nghệ.",
      "Cùng lúc đó, DingDong Note tối ưu hóa việc ghi chép và ôn tập trên lớp, DingDong Healthcare quan tâm nhịp nghỉ ngơi mùa thi và DingDong Gift tiếp thêm động lực học tập qua phần thưởng số minh bạch.",
    ],
    takeaways: [
      "8+ nền tảng kết nối xoay quanh nhu cầu học tập và phát triển toàn diện của học sinh THPT.",
      "Tất cả tiến độ học liệu đều đồng bộ với DingDong LMS Portal dành cho phụ huynh.",
      "Tiếp tục nâng cấp trải nghiệm AI tiếng Việt chuẩn xác và thân thiện.",
    ],
  },
  {
    id: "ddt-news-3",
    sectionType: "dingdongtech",
    category: "Về DingDongTech",
    date: "02/03/2026",
    readTime: "4 phút đọc",
    author: "Đội ngũ Mentor KHKT DingDongTech",
    image: "/images/student-demoday.webp",
    imageAlt: "Học sinh THPT thuyết trình sản phẩm AI tại Demo Day DingDongTech",
    title:
      "Demo Day Khóa Vibecoding THPT: Học sinh lớp 10–12 ra mắt các sản phẩm AI phục vụ học đường",
    excerpt:
      "Từ ứng dụng ôn thi THPT, sổ tay AI đến trợ lý luyện thi ngoại ngữ, các học viên đã tự tin bảo vệ sản phẩm vận hành thực tế trước hội đồng cố vấn và phụ huynh.",
    paragraphs: [
      "Tại buổi Demo Day tổng kết lộ trình 08 tuần tại Hà Nội và Online, toàn bộ học viên lớp 10–12 đã trực tiếp trình diễn các ứng dụng web do chính mình thiết kế, kết nối Gemini API và triển khai tên miền công khai.",
      "Nhiều dự án giải quyết trực diện bài toán thực tế như app ôn tập chuyên đề Toán – Lý – Anh, web quản lý câu lạc bộ trường THPT và trợ lý phân tích phát âm tiếng Anh.",
      "Thông qua DingDong LMS và luyện tập phản xạ trên DingDongSpeak, phụ huynh đã chứng kiến sự trưởng thành vượt bậc của con em cả về tư duy công nghệ lẫn bản lĩnh thuyết trình.",
    ],
    takeaways: [
      "100% học viên hoàn thành ít nhất 03+ dự án web & AI có đường dẫn truy cập thật.",
      "Phụ huynh theo dõi minh bạch từng cột mốc tiến bộ hàng tuần.",
      "Nhiều dự án tiếp tục được cố vấn 1-1 phát triển cho sân chơi KHKT cấp thành phố và quốc gia.",
    ],
  },
];

export const FAQS: FaqItem[] = [
  {
    id: "faq-1",
    question:
      "Học sinh chưa từng học lập trình có theo kịp chương trình Vibecoding THPT không?",
    answer:
      "Hoàn toàn theo kịp. Chương trình Vibecode Zero-to-One được thiết kế cho học sinh lớp 10–12 chưa có nền tảng code. Các em bắt đầu từ tư duy phân tích sản phẩm, học cách giao tiếp có cấu trúc với công cụ AI để tạo giao diện và tính năng, đồng thời luôn có cố vấn theo sát sửa lỗi trực tiếp tại lớp.",
  },
  {
    id: "faq-2",
    question: "Sau 08 tuần học, học viên sẽ sở hữu những sản phẩm cụ thể nào?",
    answer:
      "Học viên hoàn thiện tối thiểu 03+ dự án triển khai thực tế có đường dẫn web công khai (live URL) và mã nguồn trên GitHub, bao gồm: trang web/portfolio tương tác, ứng dụng tích hợp trợ lý AI và một dự án tự chọn phục vụ học tập hoặc cuộc thi KHKT để thuyết trình tại Demo Day.",
  },
  {
    id: "faq-3",
    question:
      "Lớp học tổ chức trực tiếp tại Hà Nội hay có học Online cho học sinh tỉnh khác?",
    answer:
      "DingDongTech vận hành song song cả hai hình thức: lớp học trực tiếp tại phòng Studio Lab ở Hà Nội và lớp học Online tương tác trực tiếp qua hệ thống phòng lab ảo kết nối cùng DingDong LMS. Sĩ số được giới hạn chặt chẽ để đảm bảo chất lượng kèm cặp.",
  },
  {
    id: "faq-4",
    question:
      "Phụ huynh có thể theo dõi tiến độ học tập và sản phẩm của con bằng cách nào?",
    answer:
      "Mỗi gia đình được cấp tài khoản kết nối trên DingDong LMS Portal để xem điểm danh, học liệu từng tuần, bản chạy thử các dự án con đang làm và nhận xét chi tiết từ cố vấn sau mỗi giai đoạn thực hành.",
  },
];

export const WEEKLY_SYLLABUS: SyllabusWeek[] = [
  {
    week: "Tuần 01",
    phase: "Nền tảng Tư duy",
    title: "Tư duy Hệ thống & Phân rã Bài toán Học đường",
    sessions: "Buổi 01 – 02",
    deliverable: "Bản vẽ luồng sản phẩm & PRD đầu tiên",
    topics: [
      "Hiểu đúng bản chất Vibecoding và vai trò kiến trúc sư sản phẩm",
      "Cách chia nhỏ một ứng dụng lớn thành các khối giao diện – dữ liệu – AI",
      "Thiết lập môi trường làm việc chuẩn kỹ sư với Cursor AI & GitHub",
    ],
  },
  {
    week: "Tuần 02",
    phase: "Thiết kế Giao diện",
    title: "Hệ thống Thiết kế Editorial & Giao diện Đáp ứng",
    sessions: "Buổi 03 – 04",
    deliverable: "Giao diện Landing Page tương tác đa thiết bị",
    topics: [
      "Xây dựng bảng màu, lưới 12 cột và khoảng thở typography với Tailwind CSS",
      "Kỹ thuật mô tả bố cục chính xác để AI sinh UI sạch không lỗi responsive",
      "Tối ưu trải nghiệm người dùng trên cả điện thoại và laptop",
    ],
  },
  {
    week: "Tuần 03",
    phase: "Sản phẩm 01",
    title: "Hoàn thiện & Xuất bản Web Portfolio Cá Nhân",
    sessions: "Buổi 05 – 06",
    deliverable: "Dự án 01 Live URL trên Vercel",
    topics: [
      "Cấu trúc hóa hồ sơ năng lực, dự án STEM và thành tích học thuật",
      "Đẩy mã nguồn lên GitHub và triển khai tên miền công khai qua Vercel",
      "Kiểm tra tốc độ tải trang, SEO metadata và sửa lỗi trình duyệt",
    ],
  },
  {
    week: "Tuần 04",
    phase: "Tích hợp AI",
    title: "Kết nối Gemini API & Thiết kế Prompt Chống Ảo Giác",
    sessions: "Buổi 07 – 08",
    deliverable: "Trợ lý AI chuyên biệt theo môn học",
    topics: [
      "Hiểu cơ chế API, biến môi trường bảo mật và xử lý dữ liệu JSON",
      "Viết System Prompt kiểm soát vai trò, ngữ cảnh và định dạng câu trả lời",
      "Xử lý trạng thái loading, lỗi mạng và trải nghiệm hội thoại mượt mà",
    ],
  },
  {
    week: "Tuần 05",
    phase: "Sản phẩm 02",
    title: "Lưu trữ Dữ liệu Supabase & Ứng dụng Học tập AI",
    sessions: "Buổi 09 – 10",
    deliverable: "Dự án 02 Live — App AI có lưu lịch sử",
    topics: [
      "Thiết kế bảng dữ liệu cơ bản trên Supabase PostgreSQL",
      "Kết nối tính năng lưu ghi chú, câu hỏi ôn tập hoặc bài làm của người dùng",
      "Chạy kiểm thử chéo giữa các nhóm bạn trong phòng Lab",
    ],
  },
  {
    week: "Tuần 06",
    phase: "Sản phẩm 03",
    title: "Khởi tạo Dự án Mũi nhọn (KHKT / Ý tưởng Riêng)",
    sessions: "Buổi 11 – 12",
    deliverable: "Bản MVP sản phẩm tự chọn của học viên",
    topics: [
      "Mentor 1-1 phản biện tính thực tiễn và điểm khác biệt của đề tài",
      "Xây dựng các tính năng lõi và thu thập phản hồi từ người dùng thử",
      "Quản lý tiến độ sprint trên DingDong LMS Portal",
    ],
  },
  {
    week: "Tuần 07",
    phase: "Kiểm thử & Nâng cấp",
    title: "Tối ưu Trải nghiệm, Bảo mật & Đóng gói Case Study",
    sessions: "Buổi 13 – 14",
    deliverable: "03+ Sản phẩm hoàn chỉnh & Tài liệu kỹ thuật",
    topics: [
      "Rà soát lỗ hổng bảo mật khóa API, edge case nhập liệu và giao diện",
      "Viết README chuẩn kỹ thuật và quay video demo sản phẩm 90 giây",
      "Tổng hợp toàn bộ 03+ dự án vào Portfolio xét tuyển / học bổng",
    ],
  },
  {
    week: "Tuần 08",
    phase: "Demo Day",
    title: "Luyện Thuyết trình Song ngữ & Tốt nghiệp Demo Day",
    sessions: "Buổi 15 – 16",
    deliverable: "Thuyết trình trước Hội đồng & Phụ huynh",
    topics: [
      "Luyện phát âm thuật ngữ công nghệ & trả lời phản biện trên DingDong Speak",
      "Trình diễn sản phẩm vận hành thực tế tại sân khấu Demo Day",
      "Nhận chứng nhận hoàn thành lộ trình và báo cáo đánh giá năng lực",
    ],
  },
];

export const COURSE_FORMATS: CourseFormatCard[] = [
  {
    id: "offline-hanoi",
    title: "Lớp Trực tiếp tại Studio Lab Hà Nội",
    badge: "Trải nghiệm Phòng Lab",
    schedule: "Tối thứ 7 hoặc Chủ nhật (2 buổi / tuần)",
    classSize: "Tối đa 08 – 10 học viên / lớp",
    highlights: [
      "Thực hành trực tiếp cùng Mentor kỹ thuật tại phòng Lab hiện đại",
      "Làm việc nhóm Sprint 3–4 học sinh, rèn phản xạ thảo luận sản phẩm",
      "Tham gia Demo Day trực tiếp cùng phụ huynh và khách mời",
    ],
  },
  {
    id: "online-live",
    title: "Lớp Online Tương tác Trực tiếp",
    badge: "Toàn quốc & Du học sinh",
    schedule: "Linh hoạt tối trong tuần hoặc cuối tuần",
    classSize: "Tối đa 08 học viên / lớp",
    highlights: [
      "Chia sẻ màn hình và sửa lỗi trực tiếp từng bước cùng Mentor",
      "Mọi bài giảng, mã nguồn và video xem lại được lưu trên DingDong LMS",
      "Phụ huynh theo dõi báo cáo tiến độ hàng tuần minh bạch",
    ],
  },
];

export interface LegalDocContent {
  badge: string;
  title: string;
  subtitle: string;
  sections: { heading: string; body: string }[];
}

export const LEGAL_DOCS: Record<"terms" | "privacy" | "cookies", LegalDocContent> = {
  terms: {
    badge: "PHÁP LÝ • ĐIỀU KHOẢN",
    title: "Điều khoản và Điều kiện sử dụng",
    subtitle:
      "Áp dụng cho hệ sinh thái đào tạo DingDongTech, DingDong LMS Portal và các sản phẩm liên kết.",
    sections: [
      {
        heading: "1. Phạm vi dịch vụ đào tạo & sản phẩm",
        body: "DingDongTech cung cấp các khóa đào tạo AI & Vibecoding, quyền truy cập DingDong LMS và các nền tảng trong hệ sinh thái (DingDong Speak, Bee IELTS, DingDong HSK, DingDong Note, DingDong Healthcare, DingDong Gift) theo gói dịch vụ đăng ký.",
      },
      {
        heading: "2. Quyền sở hữu sản phẩm học viên",
        body: "Toàn bộ ý tưởng, mã nguồn dự án và ứng dụng do học viên trực tiếp xây dựng trong quá trình học thuộc quyền sở hữu của học viên. DingDongTech chỉ trưng bày sản phẩm tiêu biểu trong mục Demo Day khi có sự đồng thuận của học viên và phụ huynh.",
      },
      {
        heading: "3. Quy tắc sử dụng AI có trách nhiệm",
        body: "Học viên được hướng dẫn sử dụng các mô hình AI minh bạch, tôn trọng bản quyền dữ liệu, không tạo nội dung sai lệch và bảo mật khóa API cá nhân trong mọi dự án.",
      },
    ],
  },
  privacy: {
    badge: "BẢO MẬT DỮ LIỆU",
    title: "Chính sách bảo mật thông tin",
    subtitle: "Cam kết bảo vệ dữ liệu học sinh THPT và phụ huynh tại DingDongTech.",
    sections: [
      {
        heading: "1. Thông tin thu thập",
        body: "Chúng tôi chỉ thu thập họ tên, số điện thoại/Zalo liên hệ, khối lớp và mục tiêu học tập khi phụ huynh hoặc học sinh chủ động đăng ký tư vấn lộ trình.",
      },
      {
        heading: "2. Mục đích sử dụng",
        body: "Thông tin được dùng duy nhất để xếp lớp phù hợp năng lực, gửi học liệu định hướng và cung cấp tài khoản hệ sinh thái DingDongTech. DingDongTech tuyệt đối không chia sẻ hoặc mua bán dữ liệu cho bên thứ ba.",
      },
      {
        heading: "3. Quyền kiểm soát dữ liệu",
        body: "Phụ huynh và học viên có quyền yêu cầu xem, chỉnh sửa hoặc xóa thông tin đăng ký bất kỳ lúc nào qua email hello@dingdongtech.vn.",
      },
    ],
  },
  cookies: {
    badge: "TÙY CHỌN TRÌNH DUYỆT",
    title: "Cài đặt Cookie & Lưu trữ cục bộ",
    subtitle: "Quản lý tùy chọn trải nghiệm trên trang web DingDongTech.",
    sections: [
      {
        heading: "1. Cookie thiết yếu",
        body: "Được sử dụng để ghi nhớ lựa chọn ngôn ngữ giao diện (VIE / ENG) và trạng thái điều hướng mượt mà giữa các phần trên trang.",
      },
      {
        heading: "2. Hiệu năng & Tối ưu hiển thị",
        body: "Chúng tôi không sử dụng cookie theo dõi quảng cáo xâm lấn đối với học sinh. Mọi dữ liệu mô phỏng trong Vibecode Lab đều xử lý trực tiếp trên trình duyệt của bạn.",
      },
    ],
  },
};
