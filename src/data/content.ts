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

export interface CurriculumPhase {
  id: string;
  phaseLabel: string;
  sessionRange: string;
  title?: string;
  goal?: string;
}

export interface CurriculumSession {
  sessionNumber: number;
  code: string;
  phaseId: string;
  weekLabel: string;
  title: string;
  theory: string;
  nodes: { label: string; detail: string }[];
  deliverable: string;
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
      VIE: "Đào tạo AI & Vibecoding thực chiến cho học sinh THCS, THPT và sinh viên đại học cùng hệ sinh thái học tập thông minh.",
      ENG: "Applied AI & Vibecoding training for middle school, high school, and university students with an integrated AI learning suite.",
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
      VIE: "Rèn tư duy thiết kế sản phẩm, điều phối AI và triển khai ứng dụng chạy thật trong 08 tuần.",
      ENG: "Learn product architecture, AI orchestration, and ship live production applications in 08 weeks.",
    },
  },
  {
    id: "slide-3",
    image: "/images/students-collab.webp",
    alt: "Học viên hợp tác xây dựng sản phẩm công nghệ tại DingDongTech",
    titleLines: {
      VIE: ["Từ ý tưởng học thuật", "đến sản phẩm công nghệ thực tiễn"],
      ENG: ["From academic ideas", "to real-world tech products"],
    },
    description: {
      VIE: "Kết nối đồng bộ Đào tạo AI & Vibecoding, DingDongSpeak, Bee IELTS, DingDong HSK, Note, Healthcare và LMS.",
      ENG: "Uniting AI & Vibecoding Training, DingDongSpeak, Bee IELTS, DingDong HSK, Note, Healthcare, and DingDong LMS.",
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
    title: "Đào tạo AI & Vibecoding",
    description: {
      VIE: "Lộ trình 16 buổi (08 tuần) cho THCS, THPT & sinh viên tự tay xây dựng web app và trợ lý AI chạy thật.",
      ENG: "A 16-session (08-week) track for middle school, high school, and university learners to build real AI apps.",
    },
    image: "/images/students-collab.webp",
    imageAlt: "Học viên thực hành nhóm cùng mentor tại phòng lab",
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
      "Kho chủ đề STEM, AI và giao tiếp thực tế cho học sinh, sinh viên",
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
      "Gợi ý thực đơn & thói quen lành mạnh cho học sinh, sinh viên",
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
      "Kho đề tài mẫu phù hợp THCS, THPT & sinh viên đại học",
      "Sinh tệp đặc tả blueprint_<slug>.md có thể sao chép ngay",
      "Tích hợp trực tiếp vào giáo trình thực hành 16 buổi",
    ],
    status: "Đang vận hành",
    image: "/images/hero-vibecode.webp",
    imageAlt: "Trạm làm việc Vibecode Studio kết nối đa mô hình AI",
  },
];

export const BENTO_GALLERY: ShowcaseGalleryItem[] = [
  {
    id: "gal-1",
    image: "/images/campus-nguyenvanhuyen.jpg",
    alt: "Studio Lab Cơ sở 1 tại Số 10 Ngõ 10 Nguyễn Văn Huyên, Cầu Giấy, Hà Nội",
    tag: { VIE: "CS1 • Cầu Giấy", ENG: "Campus 1 • Cau Giay" },
    caption: {
      VIE: "Số 10, Ngõ 10 Nguyễn Văn Huyên, P. Nghĩa Đô, Q. Cầu Giấy, Hà Nội",
      ENG: "10 Alley 10 Nguyen Van Huyen, Nghia Do, Cau Giay, Hanoi",
    },
  },
  {
    id: "gal-2",
    image: "/images/campus-nguyunhukontum.jpg",
    alt: "Không gian học tập Cơ sở 2 tại Ngõ 68 Ngụy Như Kon Tum, Thanh Xuân, Hà Nội",
    tag: { VIE: "CS2 • Thanh Xuân", ENG: "Campus 2 • Thanh Xuan" },
    caption: {
      VIE: "Ngõ 68 Ngụy Như Kon Tum, P. Nhân Chính, Q. Thanh Xuân, Hà Nội",
      ENG: "Alley 68 Nguy Nhu Kon Tum, Nhan Chinh, Thanh Xuan, Hanoi",
    },
  },
  {
    id: "gal-3",
    image: "/images/student-demoday.webp",
    alt: "Học viên thuyết trình sản phẩm tại Demo Day",
    tag: { VIE: "Demo Day", ENG: "Demo Day" },
    caption: {
      VIE: "Bảo vệ trực tiếp sản phẩm AI hoàn chỉnh trước hội đồng cố vấn và phụ huynh",
      ENG: "Students pitching live deployed AI applications to mentors and parents",
    },
  },
  {
    id: "gal-4",
    image: "/images/illus-vibecoding-flow.jpg",
    alt: "Minh họa quy trình Vibecoding 4 giai đoạn",
    tag: { VIE: "Vibecode Flow", ENG: "Vibecode Flow" },
    caption: {
      VIE: "Lộ trình 16 buổi từ UI siêu tốc đến Agent, Evals và Production v2.0",
      ENG: "16-session roadmap from rapid UI to AI Agents, Evals, and Production v2.0",
    },
  },
  {
    id: "gal-5",
    image: "/images/illus-ai-architecture.jpg",
    alt: "Minh họa kiến trúc AI Agent, RAG và Guardrails",
    tag: { VIE: "Agent & RAG", ENG: "Agent & RAG" },
    caption: {
      VIE: "Xây dựng ứng dụng AI có dữ liệu thật, RAG trích dẫn nguồn và Guardrails an toàn",
      ENG: "Production AI apps with database, grounded RAG citations, and Guardrails",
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
    levelBadge: "THCS, THPT & Sinh viên • Không cần biết code trước",
    title: "Lộ trình Làm chủ AI & Vibecoding Nền tảng",
    duration: "08 Tuần • 16 Buổi thực chiến",
    description:
      "Dành cho học sinh THCS, THPT và sinh viên đại học muốn tự xây dựng web app và sản phẩm AI chạy thật.",
    modules: [
      {
        code: "01",
        title: "Vibe UI, Logic & AI API",
        detail:
          "Làm chủ prompt dựng giao diện, Git Checkpoint, viết luật PRD.md/.cursorrules và kết nối API chuẩn JSON.",
      },
      {
        code: "02",
        title: "Full-stack, RAG & Guardrails",
        detail:
          "Thử nghiệm 3 bản mẫu A/B/C, dựng Backend Supabase RLS, trợ lý RAG đọc tài liệu và rào chắn chống bẻ khóa.",
      },
      {
        code: "03",
        title: "Agent, Streaming, Evals & FinOps",
        detail:
          "Xây AI Agent Tool Calling, UX Streaming/Trace, viết code tự chấm điểm (Eval) và tối ưu chi phí token.",
      },
      {
        code: "04",
        title: "Production, v2.0 & Demo Day",
        detail:
          "Thiết kế Onboarding & Admin Dashboard, thử nghiệm người dùng thật, nâng cấp v2.0 và thuyết trình Live.",
      },
    ],
    tools: ["Gemini / OpenRouter", "Cursor AI", "PRD.md & .cursorrules", "Next.js", "Supabase & RLS", "RAG & Evals", "GitHub & Vercel"],
    outcomes: [
      "Sở hữu 04 sản phẩm nền tảng (Portfolio, Pomodoro, Game Từ vựng, Máy tạo Flashcard & Quiz) và 01 sản phẩm AI Full-stack v2.0 chạy Live.",
      "Thành thạo quy trình Spec-First (PRD.md, .cursorrules), Git Checkpoint, kết nối Supabase RLS, RAG và bảo vệ app với Guardrails.",
      "Biết xây dựng AI Agent Tool Calling, Streaming UX, chạy Eval tự động 25 tình huống và tối ưu FinOps giảm ≥ 30% chi phí token.",
      "Hoàn thành Video Demo 60 giây, bài thuyết trình 5 phút và trả lời Hỏi đáp trực tiếp tại DingDongTech Vibe Demo Day.",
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
      "Đủ năng lực đảm nhận vai trò Tech Lead trong các dự án học đường, CLB đại học hoặc hackathon.",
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
    label: "App Ôn Thi & Luyện Đề AI",
    promptIdea:
      "App Ôn Thi & Luyện Đề AI cá nhân hóa lộ trình theo từng chuyên đề học tập",
    slug: "app_on_thi_ai",
    specCommand:
      'vibecode init --target="Adaptive Exam AI" --mode="adaptive-quiz" --guardrail="strict-syllabus"',
    architectureSummary:
      "Ứng dụng web ôn tập thông minh phân tích điểm yếu theo từng ma trận đề thi, sinh câu hỏi tương tự kèm lời giải từng bước và theo dõi độ thành thạo theo thời gian thực.",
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
      "Gia Sư Giải Toán / Anh theo phương pháp gợi mở từng bước Socratic cho học sinh, sinh viên",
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
      "Các đại học hàng đầu thế giới đồng loạt đánh giá cao hồ sơ dự án AI thực tế của học sinh, sinh viên",
    excerpt:
      "Báo cáo tuyển sinh STEM quốc tế cho thấy sản phẩm vận hành thật kèm số liệu người dùng giúp ứng viên nổi bật hơn hẳn các chứng chỉ lý thuyết đơn thuần.",
    paragraphs: [
      "Hội đồng tuyển sinh các ngành Khoa học Máy tính, Dữ liệu và Kỹ thuật ngày càng chú trọng vào câu hỏi: Ứng viên đã tự tay xây dựng giải pháp gì cho vấn đề quanh mình?",
      "Một ứng dụng web giải quyết bài toán học tập địa phương, công cụ hỗ trợ sức khỏe học đường hoặc trợ lý ôn thi có người dùng thật mang lại minh chứng rõ nét về năng lực tự học và sáng tạo.",
      "Xu hướng này lý giải vì sao nhiều học sinh THCS, THPT và sinh viên đại học chủ động xây dựng Portfolio dự án công nghệ từ sớm.",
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
    imageAlt: "Học viên thực hành Vibecoding tại DingDongTech",
    title:
      "Vì sao học sinh, sinh viên nên học Vibecoding thay vì chỉ học thuộc cú pháp code?",
    excerpt:
      "Tại DingDongTech, học viên THCS, THPT & đại học được dẫn dắt từ tư duy phân tích bài toán đến làm chủ AI và phát hành sản phẩm thực tế sau 16 buổi.",
    paragraphs: [
      "Trước đây, một người mới bắt đầu muốn tự tay làm một ứng dụng web hoàn chỉnh thường mất từ 6 đến 12 tháng chỉ để làm quen với biến, vòng lặp và cấu hình môi trường. Phần lớn bỏ cuộc trước khi nhìn thấy sản phẩm đầu tiên chạy được.",
      "Vibecoding thay đổi hoàn toàn trình tự đó. Thay vì học thuộc lòng cú pháp rời rạc, học viên học cách mô tả chính xác bài toán, chia nhỏ hệ thống thành từng module rõ ràng, ra lệnh cho AI triển khai và trực tiếp kiểm thử hành vi trên trình duyệt.",
      "Tại DingDongTech, kỹ thuật luôn đi đôi với nền tảng hiểu biết cốt lõi: học viên không sao chép mù quáng mà được cố vấn hướng dẫn đọc cấu trúc dữ liệu, phát hiện lỗi logic và bảo đảm an toàn thông tin cho từng dòng code AI tạo ra.",
    ],
    takeaways: [
      "Rút ngắn thời gian từ ý tưởng đến sản phẩm chạy thật từ nhiều tháng xuống còn 08 tuần.",
      "Phát triển đồng thời tư duy thiết kế sản phẩm, kỹ năng đặt vấn đề và kiểm định đầu ra AI.",
      "Học viên tập trung vào giá trị thực tiễn cho học tập và cộng đồng thay vì bài tập lý thuyết khô khan.",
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
      "Nhằm đồng hành trọn vẹn cùng hành trình phát triển của học sinh THCS, THPT và sinh viên Việt Nam, DingDongTech chính thức mở rộng bản đồ sản phẩm kết nối xung quanh một tài khoản học tập thống nhất.",
      "Nhóm sản phẩm ngoại ngữ gồm DingDong Speak, Bee IELTS và DingDong HSK giúp học viên làm chủ tiếng Anh và tiếng Trung cho mục tiêu học bổng, xét tuyển đại học và thuyết trình công nghệ.",
      "Cùng lúc đó, DingDong Note tối ưu hóa việc ghi chép và ôn tập trên lớp, DingDong Healthcare quan tâm nhịp nghỉ ngơi mùa thi và DingDong Gift tiếp thêm động lực học tập qua phần thưởng số minh bạch.",
    ],
    takeaways: [
      "8+ nền tảng kết nối xoay quanh nhu cầu học tập và phát triển toàn diện của người học.",
      "Tất cả tiến độ học liệu đều đồng bộ với DingDong LMS Portal.",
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
    imageAlt: "Học viên thuyết trình sản phẩm AI tại Demo Day DingDongTech",
    title:
      "Demo Day Khóa Vibecoding: Học viên ra mắt các sản phẩm AI phục vụ học tập & đời sống",
    excerpt:
      "Từ ứng dụng ôn tập, sổ tay AI đến trợ lý luyện thi ngoại ngữ, các học viên đã tự tin bảo vệ sản phẩm vận hành thực tế trước hội đồng cố vấn và phụ huynh.",
    paragraphs: [
      "Tại buổi Demo Day tổng kết lộ trình 16 buổi tại Hà Nội và Online, toàn bộ học viên đã trực tiếp trình diễn các ứng dụng web do chính mình thiết kế, kết nối AI API và triển khai tên miền công khai.",
      "Nhiều dự án giải quyết trực diện bài toán thực tế như app ôn tập chuyên đề, web quản lý câu lạc bộ trường học và trợ lý phân tích phát âm tiếng Anh.",
      "Thông qua DingDong LMS và luyện tập phản xạ trên DingDongSpeak, hội đồng và phụ huynh đã chứng kiến sự trưởng thành vượt bậc của học viên cả về tư duy công nghệ lẫn bản lĩnh thuyết trình.",
    ],
    takeaways: [
      "100% học viên hoàn thành sản phẩm web & AI v2.0 có đường dẫn truy cập thật.",
      "Theo dõi minh bạch từng cột mốc tiến bộ qua 16 buổi học.",
      "Nhiều dự án tiếp tục được cố vấn 1-1 phát triển cho sân chơi KHKT, hackathon và startup sinh viên.",
    ],
  },
];

export const FAQS: FaqItem[] = [
  {
    id: "faq-1",
    question:
      "Chưa từng học lập trình có theo kịp chương trình Vibecoding không?",
    answer:
      "Hoàn toàn theo kịp. Chương trình Vibecode Zero-to-One được thiết kế phù hợp cho học sinh THCS, THPT và sinh viên đại học chưa có nền tảng code. Học viên bắt đầu từ tư duy sản phẩm, giao tiếp có cấu trúc với AI và được cố vấn sửa lỗi trực tiếp.",
  },
  {
    id: "faq-2",
    question: "Sau 16 buổi học, học viên sẽ sở hữu những sản phẩm cụ thể nào?",
    answer:
      "Học viên hoàn thành 4 sản phẩm nền tảng ở Giai đoạn 1 (Portfolio, Pomodoro, Game Từ vựng, Máy tạo Flashcard & Quiz) và 1 sản phẩm AI Full-stack v2.0 của riêng mình chạy Live tại Demo Day.",
  },
  {
    id: "faq-3",
    question:
      "Lớp học tổ chức ở những địa điểm nào tại Hà Nội và có học Online không?",
    answer:
      "DingDongTech có 2 cơ sở trực tiếp tại Hà Nội: Cơ sở 1 tại Số 10, Ngõ 10 Nguyễn Văn Huyên, P. Nghĩa Đô, Q. Cầu Giấy và Cơ sở 2 tại Ngõ 68 Ngụy Như Kon Tum, P. Nhân Chính, Q. Thanh Xuân; đồng thời hỗ trợ lớp Online tương tác trực tiếp toàn quốc.",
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
    phase: "Giai đoạn 1 • Nền tảng UI & Logic",
    title: "Nhập môn Vibe Coding, State & Checkpoint",
    sessions: "Buổi 1 – 2",
    deliverable: "Trang Portfolio công khai & App Pomodoro LocalStorage",
    topics: [
      "Buổi 1: Chia nhỏ prompt dựng UI, hiệu ứng động, Dark/Light mode, responsive & xuất bản link công khai",
      "Buổi 2: Dùng Git/Checkpoint quay xe an toàn, xây logic Pomodoro + LocalStorage và đọc lỗi Console tự Debug",
    ],
  },
  {
    week: "Tuần 02",
    phase: "Giai đoạn 1 • Spec & AI API",
    title: "Spec-First Vibe & Dữ liệu chuẩn JSON",
    sessions: "Buổi 3 – 4",
    deliverable: "Game học từ vựng (PRD.md) & Máy tạo Flashcard/Quiz AI",
    topics: [
      "Buổi 3: Viết file luật PRD.md và .cursorrules để AI code nhất quán, dựng Game/App từ vựng có âm thanh & bảng điểm",
      "Buổi 4: Kết nối Gemini/OpenRouter API, giấu API Key trong .env và ép trả JSON chuẩn cho Flashcard & Quiz",
    ],
  },
  {
    week: "Tuần 03",
    phase: "Giai đoạn 2 • Sản phẩm lõi",
    title: "Săn nỗi đau thật, 3 bản mẫu & Backend Supabase",
    sessions: "Buổi 5 – 6",
    deliverable: "3 Micro-Prototype (A/B/C) & Khung App Đăng nhập/Database",
    topics: [
      "Buổi 5: Phỏng vấn hành vi quá khứ, chốt 1 nỗi đau thật và vibe 3 bản mẫu A/B/C (Standard / ++ / Wild)",
      "Buổi 6: Thiết kế bảng dữ liệu Supabase, tích hợp Đăng nhập/Đăng ký và bật phân quyền RLS chống lộ dữ liệu",
    ],
  },
  {
    week: "Tuần 04",
    phase: "Giai đoạn 2 • RAG & Guardrails",
    title: "Đọc tài liệu riêng (RAG) & Chống bẻ khóa",
    sessions: "Buổi 7 – 8",
    deliverable: "Bản MVP hoàn chỉnh + Bảng Log 15 đòn thử Red-team",
    topics: [
      "Buổi 7: Tải file PDF/ghi chú, cắt nhỏ tài liệu, tìm kiếm ngữ nghĩa (RAG) và trả lời kèm trích dẫn nguồn",
      "Buổi 8: Dựng 2 lớp rào chắn Input/Output, chống lộ System Prompt và thử nghiệm 15 đòn bẻ khóa (Red-team)",
    ],
  },
  {
    week: "Tuần 05",
    phase: "Giai đoạn 3 • Agent & UX",
    title: "AI Agent Tool Calling & Streaming UX",
    sessions: "Buổi 9 – 10",
    deliverable: "01 tính năng AI Agent hành động thật & Hệ thống Trace",
    topics: [
      "Buổi 9: Khai báo hàm công cụ (Tool) và kết nối Tool Calling để AI Agent tự thực hiện hành động & ghi Database",
      "Buổi 10: Tích hợp chữ chạy mượt (Streaming), luồng AI nháp → Người sửa → Lưu, Thumbs-up/down & lưu Trace",
    ],
  },
  {
    week: "Tuần 06",
    phase: "Giai đoạn 3 • Evals & FinOps",
    title: "Viết code tự chấm điểm AI & Tối ưu chi phí API",
    sessions: "Buổi 11 – 12",
    deliverable: "Công cụ Eval (25 tình huống) & Rate Limiter giảm ≥ 30% token",
    topics: [
      "Buổi 11: Tạo bộ 25 tình huống test khó, viết script Eval kết hợp Code + LLM Judge xuất báo cáo Tỷ lệ Đạt (%)",
      "Buổi 12: Ghi log Cost/Job, tối ưu prompt giảm ≥ 30% token và cài bộ đếm Rate Limit/Credit chống spam",
    ],
  },
  {
    week: "Tuần 07",
    phase: "Giai đoạn 4 • Polish & Thực nghiệm",
    title: "Onboarding, Admin Dashboard & Người dùng thật",
    sessions: "Buổi 13 – 14",
    deliverable: "Link Production ổn định & Danh sách 10 lỗi từ người dùng thật",
    topics: [
      "Buổi 13: Thiết kế Onboarding 3 bước, cơ chế streak giữ chân và Admin Dashboard theo dõi 5–6 chỉ số báo sớm",
      "Buổi 14: Kiểm tra bảo mật/mobile, deploy Production, mời ≥ 10 người dùng thật trải nghiệm và đọc log hành vi",
    ],
  },
  {
    week: "Tuần 08",
    phase: "Giai đoạn 4 • v2.0 & Demo Day",
    title: "Refactor v2.0 & DingDongTech Vibe Demo Day",
    sessions: "Buổi 15 – 16",
    deliverable: "Sản phẩm v2.0 Live + Video Demo 60s + Thuyết trình 5 phút",
    topics: [
      "Buổi 15: Biến 10 lỗi thực tế thành test mới, refactor sửa triệt để, chạy lại Eval (v1.0 vs v2.0) & quay Video Demo 60s",
      "Buổi 16: Mở đầu 'Kết luận trước' 30 giây, demo Live trên màn hình lớn, thuyết trình 5 phút & Hỏi đáp 5 phút",
    ],
  },
];

export const COURSE_PHASES: CurriculumPhase[] = [
  {
    id: "phase-1",
    phaseLabel: "Giai đoạn 1",
    sessionRange: "Buổi 1 – 4",
    title: "Nền tảng Vibe Coding, Logic, Spec-First & AI API",
    goal: "Làm chủ quy trình Vibe Coding từ con số 0 qua 4 sản phẩm thực hành: dựng UI siêu tốc, quản lý State & Checkpoint, viết luật cho AI (PRD.md, .cursorrules) và kết nối AI API chuẩn JSON.",
  },
  {
    id: "phase-2",
    phaseLabel: "Giai đoạn 2",
    sessionRange: "Buổi 5 – 8",
    title: 'Vibe Full-stack & Xây Sản Phẩm Lõi Không Phải "Vỏ Mỏng"',
    goal: "Chốt 1 dự án thật của riêng học sinh để làm xuyên suốt đến cuối khóa; kết nối Database thật, tài liệu riêng (RAG) và hàng rào an toàn (Guardrails).",
  },
  {
    id: "phase-3",
    phaseLabel: "Giai đoạn 3",
    sessionRange: "Buổi 9 – 12",
    title: "Vibe Nâng Cao — Agent, Evals & Tối Ưu Tốc Độ/Chi Phí",
    goal: 'Nâng cấp phần mềm từ "chạy được" lên "chạy mượt, thông minh, đo được chất lượng và không cháy ví API".',
  },
  {
    id: "phase-4",
    phaseLabel: "Giai đoạn 4",
    sessionRange: "Buổi 13 – 16",
    title: "Polish Giao Diện, Người Dùng Thật & Demo Day",
    goal: "Đưa sản phẩm ra công chúng, sửa lỗi dựa trên dữ liệu người dùng thật và trình bày ấn tượng như một Founder trẻ.",
  },
];

export const COURSE_SESSIONS: CurriculumSession[] = [
  {
    sessionNumber: 1,
    code: "Buổi 1",
    phaseId: "phase-1",
    weekLabel: "Tuần 01",
    title: "Nhập môn Vibe Coding & UI siêu tốc",
    theory:
      "Học cách biến ý tưởng hoặc ảnh chụp mẫu thành giao diện web đẹp bằng cách chia nhỏ prompt theo từng phần giao diện và xuất bản lên đường dẫn thật.",
    nodes: [
      {
        label: "Node 1",
        detail: "Chuyển ý tưởng/ảnh chụp mẫu thành khung giao diện web.",
      },
      {
        label: "Node 2",
        detail:
          "Chia nhỏ prompt để tinh chỉnh từng phần giao diện (hiệu ứng động, đổi Dark/Light mode, tương thích điện thoại).",
      },
      {
        label: "Node 3",
        detail: "Đẩy trang web lên link công khai.",
      },
    ],
    deliverable:
      "Trang Portfolio cá nhân có hiệu ứng động, đổi Dark/Light mode, tương thích điện thoại và chạy trên link công khai.",
  },
  {
    sessionNumber: 2,
    code: "Buổi 2",
    phaseId: "phase-1",
    weekLabel: "Tuần 01",
    title: "Vibe Logic, State & Checkpoint",
    theory:
      'Nắm cách dùng Git/Checkpoint để "quay xe" ngay khi AI sửa hỏng, kết hợp đọc lỗi Console và chụp ảnh màn hình để AI tự Debug.',
    nodes: [
      {
        label: "Node 1",
        detail:
          "Tạo Checkpoint/Git trước khi yêu cầu AI sửa code để sẵn sàng khôi phục khi lỗi.",
      },
      {
        label: "Node 2",
        detail:
          "Xây dựng logic thêm/sửa/lọc việc, bấm giờ và lưu LocalStorage không mất dữ liệu khi F5.",
      },
      {
        label: "Node 3",
        detail: "Đọc lỗi Console và chụp ảnh màn hình gửi AI tự Debug.",
      },
    ],
    deliverable:
      "App Pomodoro & Quản lý bài tập (thêm/sửa/lọc việc, bấm giờ, lưu LocalStorage không mất dữ liệu khi F5).",
  },
  {
    sessionNumber: 3,
    code: "Buổi 3",
    phaseId: "phase-1",
    weekLabel: "Tuần 02",
    title: 'Spec-First Vibe: Viết "Luật" cho AI',
    theory:
      "Không vibe ngẫu hứng mà tạo file ngữ cảnh (PRD.md, .cursorrules) để AI luôn code nhất quán, đúng cấu trúc thư mục và không tự ý xóa tính năng cũ.",
    nodes: [
      {
        label: "Node 1",
        detail: "Viết file ngữ cảnh PRD.md và .cursorrules quy định luật cho AI.",
      },
      {
        label: "Node 2",
        detail:
          "Dựng Game/App từ file PRD.md chuẩn, đảm bảo AI giữ đúng cấu trúc và không xóa tính năng cũ.",
      },
      {
        label: "Node 3",
        detail: "Hoàn thiện âm thanh, bảng điểm và độ khó tăng dần.",
      },
    ],
    deliverable:
      "Game/App học từ vựng tương tác được dựng từ 1 file PRD.md chuẩn, có âm thanh, bảng điểm và độ khó tăng dần.",
  },
  {
    sessionNumber: 4,
    code: "Buổi 4",
    phaseId: "phase-1",
    weekLabel: "Tuần 02",
    title: "Vibe AI API & Dữ liệu chuẩn JSON",
    theory:
      "Kết nối Gemini/OpenRouter API, giấu API Key an toàn trong .env và ép AI trả về JSON chuẩn để đổ thẳng vào giao diện thẻ/bảng.",
    nodes: [
      {
        label: "Node 1",
        detail:
          "Kết nối Gemini/OpenRouter API và cấu hình giấu API Key vào .env.",
      },
      {
        label: "Node 2",
        detail: "Viết prompt ép AI trả về dữ liệu định dạng JSON chuẩn.",
      },
      {
        label: "Node 3",
        detail:
          "Đổ dữ liệu JSON vào giao diện thẻ lật ôn bài và chấm điểm trắc nghiệm.",
      },
    ],
    deliverable:
      "Máy tạo Flashcard & Quiz tự động (dán bài học → AI trả JSON → App tự dựng thẻ lật ôn bài và chấm điểm trắc nghiệm).",
  },
  {
    sessionNumber: 5,
    code: "Buổi 5",
    phaseId: "phase-2",
    weekLabel: "Tuần 03",
    title: "Săn nỗi đau thật & Vibe 3 bản mẫu (A/B/C)",
    theory:
      "Phỏng vấn nhanh hành vi quá khứ để tìm nỗi đau thật; vibe siêu tốc 3 hướng giao diện (Standard / ++ / Wild) cho đúng 1 tính năng lõi để người dùng chọn thử.",
    nodes: [
      {
        label: "Node 1",
        detail:
          "Phỏng vấn nhanh hành vi quá khứ của người dùng để chốt 1 nỗi đau thật và 1 tính năng lõi.",
      },
      {
        label: "Node 2",
        detail:
          "Vibe 3 bản mẫu giao diện A/B/C (Standard / ++ / Wild) chạy được cho tính năng lõi đó.",
      },
      {
        label: "Node 3",
        detail: "Cho người dùng thử nghiệm và ghi chép hành vi chọn thật.",
      },
    ],
    deliverable:
      "Hồ sơ ý tưởng + 3 Micro-Prototype chạy được (A/B/C) và ghi chép hành vi chọn thật của người dùng thử.",
  },
  {
    sessionNumber: 6,
    code: "Buổi 6",
    phaseId: "phase-2",
    weekLabel: "Tuần 03",
    title: "Vibe Backend: Đăng nhập & Database thật",
    theory:
      "Dùng AI thiết kế bảng dữ liệu trên Supabase, nối tính năng Đăng nhập/Đăng ký và bật phân quyền cơ bản (RLS) để không lộ dữ liệu người khác.",
    nodes: [
      {
        label: "Node 1",
        detail: "Dùng AI thiết kế bảng dữ liệu trên Supabase.",
      },
      {
        label: "Node 2",
        detail: "Tích hợp luồng Đăng nhập/Đăng ký và lưu dữ liệu lên đám mây.",
      },
      {
        label: "Node 3",
        detail:
          "Bật phân quyền RLS và kiểm thử đăng nhập trên máy khác để xác nhận giữ nguyên dữ liệu và không lộ dữ liệu người khác.",
      },
    ],
    deliverable:
      "Khung ứng dụng chính thức có Đăng nhập & Lưu dữ liệu đám mây (mở máy khác đăng nhập vẫn giữ nguyên dữ liệu).",
  },
  {
    sessionNumber: 7,
    code: "Buổi 7",
    phaseId: "phase-2",
    weekLabel: "Tuần 04",
    title: "Vibe RAG: Dạy AI đọc tài liệu riêng",
    theory:
      "Dựng luồng tải file PDF/ghi chú lên app, cắt nhỏ tài liệu và tìm kiếm ngữ nghĩa để AI trả lời bám sát nguồn thay vì tự bịa.",
    nodes: [
      {
        label: "Node 1",
        detail: "Dựng luồng tải file PDF/ghi chú lên ứng dụng.",
      },
      {
        label: "Node 2",
        detail: "Xử lý cắt nhỏ tài liệu và tìm kiếm ngữ nghĩa (RAG).",
      },
      {
        label: "Node 3",
        detail:
          "Kết nối AI trả lời bám sát nội dung đã tìm và hiển thị kèm trích dẫn đoạn nguồn.",
      },
    ],
    deliverable:
      "Tính năng Trợ lý đọc tài liệu riêng tích hợp vào sản phẩm, mọi câu trả lời đều kèm trích dẫn đoạn nguồn.",
  },
  {
    sessionNumber: 8,
    code: "Buổi 8",
    phaseId: "phase-2",
    weekLabel: "Tuần 04",
    title: "Vibe Guardrails & Chống bẻ khóa",
    theory:
      "Dựng 2 lớp rào chắn Input/Output trong code để chặn câu hỏi độc hại, chặn lộ System Prompt và xử lý mượt khi AI gặp lỗi mạng hoặc không chắc chắn.",
    nodes: [
      {
        label: "Node 1",
        detail: "Dựng 2 lớp rào chắn Input/Output trong code.",
      },
      {
        label: "Node 2",
        detail:
          "Thiết lập cơ chế chặn câu hỏi độc hại, chặn lộ System Prompt và xử lý mượt khi AI lỗi mạng/không chắc chắn.",
      },
      {
        label: "Node 3",
        detail:
          "Thử nghiệm tấn công với 15 đòn bẻ khóa (Red-team) và ghi log kết quả.",
      },
    ],
    deliverable:
      "Bản MVP hoàn chỉnh + Bảng Log 15 đòn thử bẻ khóa (Red-team) chứng minh app tự chặn được các tình huống gài bẫy.",
  },
  {
    sessionNumber: 9,
    code: "Buổi 9",
    phaseId: "phase-3",
    weekLabel: "Tuần 05",
    title: "Vibe AI Agent & Tool Calling",
    theory:
      "Nâng cấp từ Chatbot trả lời chữ sang Agent biết tự gọi hàm trong code (tính toán, xuất file, tạo lịch, tương tác thẳng với Database).",
    nodes: [
      {
        label: "Node 1",
        detail:
          "Khai báo các hàm công cụ (Tool) trong code như tính toán, xuất file, tạo lịch hoặc ghi Database.",
      },
      {
        label: "Node 2",
        detail:
          "Kết nối cơ chế Tool Calling để AI tự quyết định gọi hàm khi cần.",
      },
      {
        label: "Node 3",
        detail:
          "Kiểm thử luồng AI Agent thực hiện hành động thật và lưu kết quả vào hệ thống.",
      },
    ],
    deliverable:
      "01 tính năng AI Agent hành động thật trong sản phẩm (ví dụ: tự động lập thời khóa biểu và lưu thẳng vào lịch người dùng).",
  },
  {
    sessionNumber: 10,
    code: "Buổi 10",
    phaseId: "phase-3",
    weekLabel: "Tuần 05",
    title: "Vibe UX Người – AI (Streaming & Recovery)",
    theory:
      "Thêm hiệu ứng chữ chạy mượt (Streaming), luồng AI nháp → Người sửa → Lưu, nút Thumbs-up/down và cơ chế khôi phục nhanh khi AI trả lời sai.",
    nodes: [
      {
        label: "Node 1",
        detail: "Tích hợp hiệu ứng chữ chạy mượt (Streaming) cho phản hồi AI.",
      },
      {
        label: "Node 2",
        detail:
          "Xây dựng luồng AI nháp → Người sửa → Lưu, nút Thumbs-up/down và luồng khôi phục nhanh khi AI sai.",
      },
      {
        label: "Node 3",
        detail:
          "Thiết lập hệ thống lưu lịch sử Trace (từng bước AI chạy) vào Database.",
      },
    ],
    deliverable:
      "Giao diện tương tác mượt chuẩn sản phẩm thương mại kèm hệ thống lưu lịch sử Trace (từng bước AI chạy) vào Database.",
  },
  {
    sessionNumber: 11,
    code: "Buổi 11",
    phaseId: "phase-3",
    weekLabel: "Tuần 06",
    title: "Vibe Evals: Viết code tự chấm điểm AI",
    theory:
      "Tạo bộ 25 tình huống test khó (mơ hồ, đa ý, bẫy); dùng AI viết script chấm điểm tự động kết hợp quy tắc cứng (Code) và AI chấm chéo (LLM Judge).",
    nodes: [
      {
        label: "Node 1",
        detail: "Xây dựng bộ 25 tình huống test khó (mơ hồ, đa ý, bẫy).",
      },
      {
        label: "Node 2",
        detail:
          "Viết script chấm điểm tự động kết hợp quy tắc cứng (Code) và AI chấm chéo (LLM Judge).",
      },
      {
        label: "Node 3",
        detail:
          "Chạy kiểm thử và xuất báo cáo Tỷ lệ Đạt (%) để phát hiện lỗi khi sửa prompt hoặc đổi model.",
      },
    ],
    deliverable:
      "Công cụ chạy Eval tự động + Báo cáo Tỷ lệ Đạt (%) giúp phát hiện ngay lỗi khi sửa prompt hoặc đổi model.",
  },
  {
    sessionNumber: 12,
    code: "Buổi 12",
    phaseId: "phase-3",
    weekLabel: "Tuần 06",
    title: "Vibe FinOps: Đo tiền API & Chống spam",
    theory:
      "Ghi log số token/chi phí mỗi lượt chạy (Cost/Job), tối ưu prompt để giảm tiền API và vibe bộ đếm giới hạn lượt dùng (Rate Limit/Credit) chống spam.",
    nodes: [
      {
        label: "Node 1",
        detail:
          "Cài đặt ghi log số token và chi phí cho mỗi lượt chạy (Cost/Job).",
      },
      {
        label: "Node 2",
        detail: "Tối ưu lại prompt để cắt giảm chi phí token.",
      },
      {
        label: "Node 3",
        detail:
          "Tích hợp bộ đếm giới hạn lượt dùng (Rate Limit/Credit) chống spam và đo tỷ lệ giảm chi phí.",
      },
    ],
    deliverable:
      "Bộ đếm Credit/Rate Limiter chạy thật trong app + Bảng so sánh giảm ≥ 30% chi phí token sau khi tối ưu.",
  },
  {
    sessionNumber: 13,
    code: "Buổi 13",
    phaseId: "phase-4",
    weekLabel: "Tuần 07",
    title: "Vibe Onboarding, Retention & Admin Dashboard",
    theory:
      "Tối ưu trải nghiệm 3 phút đầu cho người mới, thêm cơ chế giữ chân (lưu tiến độ/streak) và vibe 1 trang Admin nhỏ theo dõi 5–6 chỉ số báo sớm.",
    nodes: [
      {
        label: "Node 1",
        detail:
          "Thiết kế luồng Onboarding 3 bước tối ưu 3 phút đầu cho người mới.",
      },
      {
        label: "Node 2",
        detail: "Thêm cơ chế giữ chân người dùng (lưu tiến độ/streak).",
      },
      {
        label: "Node 3",
        detail:
          "Vibe trang Admin Dashboard 1 màn hình theo dõi 5–6 chỉ số báo sớm (lượt dùng, tỷ lệ thích/không thích, tốc độ, chi phí).",
      },
    ],
    deliverable:
      "Luồng Onboarding 3 bước + Trang Admin Dashboard 1 màn hình (lượt dùng, tỷ lệ thích/không thích, tốc độ, chi phí).",
  },
  {
    sessionNumber: 14,
    code: "Buổi 14",
    phaseId: "phase-4",
    weekLabel: "Tuần 07",
    title: "Deploy Production & Thử nghiệm người thật",
    theory:
      "Kiểm tra lỗi bảo mật và hiển thị mobile trước khi mở công khai; phát link mời ít nhất 10 bạn/người dùng thật trải nghiệm và đọc log hành vi.",
    nodes: [
      {
        label: "Node 1",
        detail:
          "Rà soát lỗi bảo mật/mobile và triển khai lên môi trường Production.",
      },
      {
        label: "Node 2",
        detail:
          "Phát link mời ít nhất 10 người dùng thật trải nghiệm sản phẩm.",
      },
      {
        label: "Node 3",
        detail:
          "Đọc log hành vi và tổng hợp 10 lỗi hoặc điểm vướng thực tế.",
      },
    ],
    deliverable:
      "Link Production chạy ổn định + Danh sách 10 lỗi/điểm vướng thực tế rút ra từ log người dùng thật.",
  },
  {
    sessionNumber: 15,
    code: "Buổi 15",
    phaseId: "phase-4",
    weekLabel: "Tuần 08",
    title: "Vibe Refactor & Nâng cấp v2.0",
    theory:
      "Biến các lỗi thực tế ở Buổi 14 thành câu test mới, nhờ AI dọn code sạch, sửa triệt để lỗi và chạy lại bộ Eval để chốt bản v2.0.",
    nodes: [
      {
        label: "Node 1",
        detail:
          "Chuyển danh sách lỗi thực tế từ Buổi 14 thành các câu test mới trong bộ Eval.",
      },
      {
        label: "Node 2",
        detail: "Nhờ AI dọn code sạch và sửa triệt để các lỗi đã phát hiện.",
      },
      {
        label: "Node 3",
        detail:
          "Chạy lại bộ Eval để so sánh điểm chất lượng (v1.0 vs v2.0) và quay Video Demo.",
      },
    ],
    deliverable:
      "Phần mềm bản v2.0 mượt mà + Bảng so sánh điểm chất lượng (v1.0 vs v2.0) + Video Demo 60 giây.",
  },
  {
    sessionNumber: 16,
    code: "Buổi 16",
    phaseId: "phase-4",
    weekLabel: "Tuần 08",
    title: "DingDongTech Vibe Demo Day",
    theory:
      'Trình bày theo cấu trúc "Kết luận trước" trong 30 giây đầu, demo sản phẩm trực tiếp trên màn hình lớn và chia sẻ bài học kỹ thuật.',
    nodes: [
      {
        label: "Node 1",
        detail:
          'Chuẩn bị phần mở đầu theo cấu trúc "Kết luận trước" trong 30 giây đầu.',
      },
      {
        label: "Node 2",
        detail:
          "Kiểm tra kịch bản demo sản phẩm chạy Live trên màn hình lớn và tóm tắt bài học kỹ thuật.",
      },
      {
        label: "Node 3",
        detail:
          "Trình bày bài thuyết trình 5 phút và trả lời Hỏi đáp 5 phút trước phụ huynh và hội đồng giám khảo.",
      },
    ],
    deliverable:
      "Sản phẩm AI chạy Live công khai + Bài thuyết trình 5 phút & Hỏi đáp 5 phút trước phụ huynh và hội đồng giám khảo.",
  },
];

export const COURSE_FORMATS: CourseFormatCard[] = [
  {
    id: "offline-hanoi",
    title: "Lớp Trực tiếp tại 02 Cơ sở Hà Nội",
    badge: "Cầu Giấy & Thanh Xuân",
    schedule: "Tối thứ 7 hoặc Chủ nhật (2 buổi / tuần)",
    classSize: "Tối đa 08 – 10 học viên / lớp",
    highlights: [
      "Cơ sở 1: Số 10, Ngõ 10 Nguyễn Văn Huyên, P. Nghĩa Đô, Q. Cầu Giấy, Hà Nội",
      "Cơ sở 2: Ngõ 68 Ngụy Như Kon Tum, P. Nhân Chính, Q. Thanh Xuân, Hà Nội",
      "Thực hành trực tiếp cùng Mentor & tham gia Demo Day tại Lab",
    ],
  },
  {
    id: "online-live",
    title: "Lớp Online Tương tác Trực tiếp",
    badge: "Toàn quốc & Quốc tế",
    schedule: "Linh hoạt tối trong tuần hoặc cuối tuần",
    classSize: "Tối đa 08 học viên / lớp",
    highlights: [
      "Chia sẻ màn hình và sửa lỗi trực tiếp từng bước cùng Mentor",
      "Bài giảng, mã nguồn và video xem lại lưu trên DingDong LMS",
      "Theo dõi tiến độ minh bạch qua từng buổi học",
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
    subtitle: "Cam kết bảo vệ dữ liệu học viên và phụ huynh tại DingDongTech.",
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
