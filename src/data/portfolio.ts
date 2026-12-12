import type {
  PersonalInfo,
  Project,
  ArchiveProject,
  Skill,
  Education,
  JourneyMilestone,
  StatItem,
  LocalizedString,
  ProjectCategory,
} from '@/types';

export const PERSONAL_INFO: PersonalInfo = {
  name: 'Trương Minh Trung Huy',
  shortName: 'Trung Huy',
  role: 'Fullstack Developer',
  subtitle: {
    vi: 'Sẵn sàng làm việc • Fresher / Intern Fullstack',
    en: 'Open to Work • Fresher / Intern Fullstack',
  },
  heroTagline: {
    vi: 'Xây dựng hệ thống Web Fullstack hiện đại, kiến trúc Backend vững chắc và tích hợp AI thực chiến — từ thiết kế CSDL, kiểm thử tự động đến triển khai thực tế.',
    en: 'Crafting end-to-end web platforms, scalable backend APIs, and practical AI applications — from database architecture and automated testing to production deployment.',
  },
  phone: '0795508242',
  email: 'huytrung0102@gmail.com',
  facebook: 'https://facebook.com/huytrung',
  github: 'https://github.com/TrungHuy242',
  portfolioUrl: 'https://truongminhtrunghuy.vercel.app',
  location: {
    vi: 'Quận Cẩm Lệ, Đà Nẵng, Việt Nam',
    en: 'Cam Le District, Da Nang, Vietnam',
  },
  bio: {
    vi: 'Mình là Trương Minh Trung Huy — sinh viên năm cuối ngành Công nghệ Thông tin tại Trường Đại học Kiến Trúc Đà Nẵng, định hướng phát triển chuyên sâu ở vị trí Fullstack Developer.',
    en: 'I am Truong Minh Trung Huy — a final-year Information Technology student at Danang Architecture University, focused on building production-grade software as a Fullstack Developer.',
  },
  bioSecondary: {
    vi: 'Qua 26 dự án mã nguồn mở và hơn 750 đóng góp trên GitHub, mình đã trực tiếp xây dựng trọn vẹn vòng đời sản phẩm: từ giao diện hiện đại với React / Next.js & TypeScript, hệ thống RESTful API & Realtime bằng FastAPI, Django REST và Node.js/Express, đến thiết kế cơ sở dữ liệu (PostgreSQL, MySQL, MongoDB, Redis), tích hợp Computer Vision / LLM AI, kiểm thử tự động (1,200+ unit & E2E tests) và triển khai Docker trên VPS & Cloud.',
    en: 'Across 26 public repositories and 750+ GitHub contributions, I have engineered complete product lifecycles: modern React / Next.js & TypeScript frontends, RESTful & real-time backends with FastAPI, Django REST, and Node.js/Express, relational/NoSQL databases (PostgreSQL, MySQL, MongoDB, Redis), Computer Vision & LLM integrations, automated testing (1,200+ unit & E2E tests), and Dockerized VPS/Cloud deployments.',
  },
};

export const KEY_STATS: StatItem[] = [
  {
    value: '26',
    label: {
      vi: 'Public Repositories',
      en: 'Public Repositories',
    },
  },
  {
    value: '750+',
    label: {
      vi: 'GitHub Contributions',
      en: 'GitHub Contributions',
    },
  },
  {
    value: '1,400+',
    label: {
      vi: 'Automated Tests',
      en: 'Automated Tests',
    },
  },
];

export const PROJECT_CATEGORIES: Array<{ id: ProjectCategory; label: LocalizedString }> = [
  { id: 'all', label: { vi: 'Tất cả (6)', en: 'All Featured (6)' } },
  { id: 'fullstack', label: { vi: 'Fullstack Systems', en: 'Fullstack Systems' } },
  { id: 'ai', label: { vi: 'AI & Computer Vision', en: 'AI & Computer Vision' } },
  { id: 'commercial', label: { vi: 'Thương mại thực tế', en: 'Commercial' } },
  { id: 'realtime', label: { vi: 'Realtime App', en: 'Realtime App' } },
];

export const PROJECTS: Project[] = [
  {
    id: '01',
    title: 'DAU Attendance System',
    category: 'ai',
    period: '08/2026 — 12/2026',
    role: {
      vi: 'Đồ án Tốt nghiệp • AI & Fullstack Developer',
      en: 'Graduation Thesis • AI & Fullstack Developer',
    },
    badge: {
      vi: '195 Commits • 1,268+ Tests',
      en: '195 Commits • 1,268+ Tests',
    },
    description: {
      vi: 'Hệ thống điểm danh và check-in sự kiện thông minh bằng nhận diện khuôn mặt thời gian thực kèm chống giả mạo (Liveness Anti-Spoofing).',
      en: 'Smart event check-in & attendance platform powered by real-time facial recognition and liveness anti-spoofing.',
    },
    tech: [
      'React 18',
      'TypeScript',
      'FastAPI',
      'PostgreSQL 16',
      'OpenCV (YuNet/SFace)',
      'MediaPipe',
      'Docker',
      'Playwright',
    ],
    highlights: {
      vi: [
        'Trích xuất đặc trưng khuôn mặt 128 chiều bằng YuNet + SFace (Privacy-by-design, không lưu ảnh gốc) kết hợp MediaPipe kiểm tra thực thể sống (chớp mắt, quay đầu).',
        'Thiết kế 3 phân quyền (Admin, Organizer, Participant), đăng ký khách mời qua QR/Link và nhật ký kiểm toán bất biến trên PostgreSQL 16.',
        'Đảm bảo độ tin cậy với 600 Pytest backend, 668 Vitest frontend, 14 bộ Playwright E2E; đóng gói Docker + Caddy 2 HTTPS trên VPS.',
      ],
      en: [
        'Engineered privacy-by-design 128-D facial embeddings (YuNet + SFace, zero raw photo storage) with MediaPipe blink/head-turn liveness anti-spoofing.',
        'Built 3-tier role workflows (Admin, Organizer, Participant), QR/link guest onboarding, and append-only PostgreSQL 16 audit logs.',
        'Verified with 600 Pytest, 668 Vitest, and 14 Playwright E2E suites; containerized with Docker + Caddy 2 HTTPS on VPS.',
      ],
    },
    github: 'https://github.com/TrungHuy242/dau-attendance-system',
    liveUrl: 'https://daucheckin.zcloudviet.xyz',
    image: '/images/projects/dau-attendance.svg',
    gridClass: 'col-span-12 md:col-span-7',
  },
  {
    id: '02',
    title: 'Clinic Appointment System',
    category: 'fullstack',
    period: '01/2026 — 05/2026',
    role: {
      vi: 'Scrum Master & Fullstack Developer',
      en: 'Scrum Master & Fullstack Developer',
    },
    badge: {
      vi: 'Nhóm 5 người • 200+ Backend Tests',
      en: '5-Member Team • 200+ Backend Tests',
    },
    description: {
      vi: 'Nền tảng đặt lịch khám chuyên khoa, tiếp đón lễ tân và quản lý hồ sơ bệnh nhân trực tuyến (MediCare Clinic).',
      en: 'End-to-end medical appointment booking, reception check-in, and patient record management platform (MediCare Clinic).',
    },
    tech: ['React 18', 'Django 5 DRF', 'PostgreSQL', 'JWT', 'Docker Compose', 'Nginx'],
    highlights: {
      vi: [
        'Điều phối nhóm 5 thành viên theo Scrum, trực tiếp thiết kế CSDL PostgreSQL và kiến trúc RESTful API với Django 5.0.',
        'Xây dựng luồng đặt lịch theo bác sĩ/khung giờ, quầy lễ tân check-in, phân quyền đa vai trò và quản lý danh mục khám.',
        'Viết hơn 200 bài kiểm thử backend tự động, cấu hình Docker Compose + Nginx và triển khai trên Render, Vercel & Neon.',
      ],
      en: [
        'Led a 5-member Scrum team while architecting the PostgreSQL database and RESTful APIs with Django 5.0 REST Framework.',
        'Implemented doctor/time-slot booking, reception check-in workflows, role-based access control, and catalog audit logs.',
        'Backed by 200+ automated backend tests; containerized with Docker Compose + Nginx and deployed on Render, Vercel & Neon.',
      ],
    },
    github: 'https://github.com/TrungHuy242/clinic-appointment-system',
    liveUrl: 'https://clinic-appointment-system-amber.vercel.app/',
    image: '/images/projects/clinic-system.svg',
    gridClass: 'col-span-12 md:col-span-5',
  },
  {
    id: '03',
    title: 'LimoGreen Electric Shuttle',
    category: 'commercial',
    period: '12/2026',
    role: {
      vi: 'Dự án Thương mại • Frontend & SEO Engineer',
      en: 'Commercial Project • Frontend & SEO Engineer',
    },
    badge: {
      vi: 'Sản phẩm Thương mại Thực tế',
      en: 'Live Commercial Product',
    },
    description: {
      vi: 'Website thương mại đặt xe điện VinFast VF8 cao cấp tuyến Đà Nẵng – Huế – Quảng Trị, tối ưu tốc độ tải và SEO địa phương.',
      en: 'High-converting commercial booking web platform for VinFast VF8 electric shuttle service across Da Nang – Hue – Quang Tri.',
    },
    tech: ['Next.js 16', 'React 19', 'TypeScript', 'Tailwind CSS v4', 'JSON-LD SEO', 'Vercel'],
    highlights: {
      vi: [
        'Phát triển bằng Next.js 16 App Router & React 19 cho tốc độ phản hồi tức thì và trải nghiệm mượt trên thiết bị di động.',
        'Triển khai chuẩn SEO thực chiến: LocalBusiness JSON-LD Schema, OpenGraph metadata, tự động sinh sitemap.ts & robots.ts.',
        'Tích hợp Facebook Pixel đo lường chuyển đổi cùng luồng đặt xe nhanh qua Hotline và Zalo cho khách hàng thực tế.',
      ],
      en: [
        'Built on Next.js 16 App Router and React 19 for sub-second mobile performance and refined responsive UX.',
        'Engineered technical Local SEO with LocalBusiness JSON-LD structured data, dynamic sitemap.ts, and robots.ts.',
        'Integrated Facebook Pixel conversion tracking with direct Zalo and hotline booking funnels for live customers.',
      ],
    },
    github: 'https://github.com/TrungHuy242/limogreen',
    liveUrl: 'https://limogreen.vercel.app/',
    image: '/images/projects/limogreen.svg',
    gridClass: 'col-span-12 md:col-span-5',
  },
  {
    id: '04',
    title: 'Zhong Ruan LMS',
    category: 'fullstack',
    period: '05/2026 — 08/2026',
    role: {
      vi: 'Fullstack Developer',
      en: 'Fullstack Developer',
    },
    badge: {
      vi: '153 Commits • 4 Phân quyền',
      en: '153 Commits • 4 User Roles',
    },
    description: {
      vi: 'Hệ thống quản lý học tập (LMS) và cổng vận hành đào tạo toàn diện cho Trung tâm Tiếng Trung Zhong Ruan.',
      en: 'Comprehensive Learning Management System (LMS) and academic operations portal for Zhong Ruan Chinese Language Center.',
    },
    tech: ['ReactJS', 'TypeScript', 'Node.js', 'Express 5', 'Prisma 7', 'PostgreSQL'],
    highlights: {
      vi: [
        'Kiến trúc backend modular với Node.js, Express 5, Prisma 7 ORM và PostgreSQL được phát triển xuyên suốt 153 commits.',
        'Đáp ứng đầy đủ nghiệp vụ cho 4 vai trò (Guest, Học viên, Giảng viên, Admin): tuyển sinh, quản lý khóa/lớp, bài tập và điểm số.',
        'Thiết kế cấu trúc mở rộng sẵn sàng tích hợp chấm điểm phát âm và trợ lý học tập bằng AI.',
      ],
      en: [
        'Architected a modular backend with Node.js, Express 5, Prisma 7 ORM, and PostgreSQL across 153 commits.',
        'Delivered dedicated workflows for 4 roles (Guest, Student, Teacher, Admin) covering enrollment, classes, and progress tracking.',
        'Structured extensible domain modules ready for AI pronunciation scoring and study-assistant integration.',
      ],
    },
    github: 'https://github.com/TrungHuy242/zhong-ruan-lms',
    image: '/images/projects/zhong-ruan-lms.svg',
    gridClass: 'col-span-12 md:col-span-7',
  },
  {
    id: '05',
    title: 'Chatify Realtime Messenger',
    category: 'realtime',
    period: '08/2026 — 09/2026',
    role: {
      vi: 'Fullstack Developer',
      en: 'Fullstack Developer',
    },
    badge: {
      vi: '61 Commits • Socket.io & Arcjet',
      en: '61 Commits • Socket.io & Arcjet',
    },
    description: {
      vi: 'Ứng dụng nhắn tin thời gian thực với tính năng chia sẻ ảnh, theo dõi trạng thái online và lớp bảo mật chống bot.',
      en: 'Full-featured real-time messaging application with live presence, media sharing, and automated bot/rate-limit protection.',
    },
    tech: [
      'React 19',
      'Node.js',
      'Express',
      'MongoDB',
      'Socket.io',
      'Zustand',
      'Arcjet',
      'Cloudinary',
    ],
    highlights: {
      vi: [
        'Xử lý truyền tải tin nhắn tức thì, chia sẻ ảnh qua Cloudinary và cập nhật trạng thái người dùng online bằng Socket.io.',
        'Xác thực an toàn với JWT qua HTTP-only Cookie kết hợp Arcjet chống bot, spoofing và giới hạn tốc độ truy cập.',
        'Tối ưu quản lý state phía client bằng Zustand trên React 19 và tự động hóa email thông báo qua Resend.',
      ],
      en: [
        'Powered low-latency bi-directional messaging, live online presence, and Cloudinary image uploads via Socket.io.',
        'Secured sessions using HTTP-only JWT cookies protected by Arcjet bot detection, anti-spoofing, and rate limiting.',
        'Managed reactive UI state cleanly with Zustand on React 19 alongside transactional email delivery via Resend.',
      ],
    },
    github: 'https://github.com/TrungHuy242/Chatify',
    image: '/images/projects/chatify.svg',
    gridClass: 'col-span-12 md:col-span-6',
  },
  {
    id: '06',
    title: 'FB Pulse Tracker AI',
    category: 'ai',
    period: '06/2026',
    role: {
      vi: 'Fullstack & AI Engineer',
      en: 'Fullstack & AI Engineer',
    },
    badge: {
      vi: '58 Commits • Gemini 2.0 & ECharts',
      en: '58 Commits • Gemini 2.0 & ECharts',
    },
    description: {
      vi: 'Công cụ phân tích sắc thái cảm xúc bình luận mạng xã hội và lập kế hoạch chiến dịch thông minh bằng Google Gemini AI.',
      en: 'Social comment sentiment/intent analytics dashboard and AI campaign planner powered by Google Gemini 2.0 Flash.',
    },
    tech: [
      'React 19',
      'TypeScript',
      'Ant Design 6',
      'ECharts',
      'Firebase',
      'Gemini 2.0 API',
      'Playwright',
    ],
    highlights: {
      vi: [
        'Nhập dữ liệu ZIP từ Facebook, tự động phân tích sentiment & ý định khách hàng qua Gemini 2.0 Flash (kèm rule-based fallback).',
        'Trực quan hóa dữ liệu chuyên sâu bằng ECharts và hỗ trợ xuất báo cáo đa định dạng CSV, JSON, Excel (XLSX).',
        'Vận hành trên Firebase Auth (Whitelist), Firestore, Cloud Functions Node.js 20 và kiểm thử E2E bằng Playwright.',
      ],
      en: [
        'Ingested Facebook ZIP exports to classify comment sentiment and intent via Gemini 2.0 Flash with rule-based fallbacks.',
        'Built interactive ECharts analytics views with one-click multi-format report exports (CSV, JSON, XLSX).',
        'Deployed on Firebase Auth whitelist, Firestore, and Node.js 20 Cloud Functions with Playwright E2E coverage.',
      ],
    },
    github: 'https://github.com/TrungHuy242/FB-Pulse-Tracker',
    image: '/images/projects/fb-pulse-tracker.svg',
    gridClass: 'col-span-12 md:col-span-6',
  },
];

export const ARCHIVE_PROJECTS: ArchiveProject[] = [
  {
    title: 'Locket Web & Photobooth PWA',
    period: '12/2026',
    summary: {
      vi: 'Web/PWA client cho Locket tích hợp Photobooth WebGL 20 bộ lọc màu, 15 khung Hàn Quốc, chuyển mã video HEVC→H.264 bằng FFmpeg.',
      en: 'Locket web/PWA client featuring a 20-filter WebGL photobooth, 15 frames, and FastAPI FFmpeg HEVC-to-H.264 transcoding.',
    },
    tech: ['FastAPI', 'React 18 PWA', 'WebGL', 'FFmpeg', 'Docker'],
    github: 'https://github.com/TrungHuy242/locket-web',
  },
  {
    title: 'MMO Automation Store',
    period: '07/2026',
    summary: {
      vi: 'Nền tảng bán tài nguyên số tự động 24/7, tích hợp thanh toán VietQR (Casso Webhook), mã hóa AES-256 và giao hàng qua Email/Telegram.',
      en: '24/7 digital goods platform with automated VietQR webhook payments, AES-256 encrypted inventory, and Email/Telegram delivery.',
    },
    tech: ['Node.js', 'React', 'PostgreSQL', 'Prisma', 'VietQR', 'Docker'],
    github: 'https://github.com/TrungHuy242/mmo_store',
  },
  {
    title: 'Fullstack JWT Auth Core',
    period: '05/2026',
    summary: {
      vi: 'Hệ thống xác thực tái sử dụng: JWT Access/Refresh, OAuth Google & Facebook, phân quyền, nhật ký hoạt động xuất Excel.',
      en: 'Reusable authentication core with JWT rotation, Google/Facebook OAuth, RBAC, and Excel-exportable audit logs.',
    },
    tech: ['Node.js', 'Express', 'Prisma', 'MySQL', 'OAuth2', 'Docker'],
    github: 'https://github.com/TrungHuy242/jwt-auth-service',
  },
  {
    title: 'MaskGuard AI — Face Mask Detection',
    period: '11/2025',
    summary: {
      vi: 'Ứng dụng AI nhận diện 3 trạng thái đeo khẩu trang qua ảnh tải lên và Webcam thời gian thực bằng MobileNetV2 & WebSocket.',
      en: 'Real-time webcam and image mask classification (3 states) powered by TensorFlow MobileNetV2, FastAPI, and WebSockets.',
    },
    tech: ['Next.js 16', 'FastAPI', 'TensorFlow', 'OpenCV', 'WebSocket'],
    github: 'https://github.com/TrungHuy242/Mask_Face_Detection',
    liveUrl: 'https://mask-face-detection.vercel.app',
  },
  {
    title: 'Nike Performance Store',
    period: '04/2026',
    summary: {
      vi: 'Website thương mại điện tử bán giày với Next.js 16 App Router, Prisma 7, quản trị đơn hàng và tích hợp cổng thanh toán VNPay.',
      en: 'Sneaker e-commerce storefront & admin portal built with Next.js 16, Prisma 7, MySQL, custom session auth, and VNPay checkout.',
    },
    tech: ['Next.js 16', 'TypeScript', 'Prisma 7', 'MySQL', 'VNPay', 'Docker'],
    github: 'https://github.com/TrungHuy242/nike-store',
  },
  {
    title: 'Shoe E-Commerce & Gemini Chatbot',
    period: '11/2025',
    summary: {
      vi: 'Hệ thống bán giày trực tuyến kết hợp trợ lý tư vấn tiếng Việt bằng Google Gemini AI và trang quản trị doanh thu/huấn luyện intent.',
      en: 'Fullstack shoe store featuring a Vietnamese Google Gemini shopping assistant, coupon engine, and revenue analytics dashboard.',
    },
    tech: ['Django 5 DRF', 'React', 'MySQL', 'JWT', 'Gemini AI'],
    github: 'https://github.com/TrungHuy242/shoe-ecommerce',
  },
  {
    title: 'StudyFlow Cross-Platform MVP',
    period: '04/2026',
    summary: {
      vi: 'Ứng dụng quản lý kế hoạch học tập đa nền tảng (Android, iOS, Web) đồng bộ đám mây Supabase và lưu trữ ngoại tuyến SQLite.',
      en: 'Cross-platform study planner (Android, iOS, Web) built with Flutter, Supabase cloud sync, local SQLite, and FL Chart.',
    },
    tech: ['Flutter', 'Dart', 'Supabase', 'SQLite', 'GoRouter'],
    github: 'https://github.com/TrungHuy242/StudyFlow',
  },
  {
    title: 'URL Shortener & Click Analytics',
    period: '05/2026',
    summary: {
      vi: 'Dịch vụ rút gọn liên kết tích hợp Redis cache tốc độ cao, giới hạn tần suất và thống kê thiết bị/quốc gia theo thời gian thực.',
      en: 'High-speed link shortener with Redis caching, rate limiting, and geolocation/device click analytics dashboard.',
    },
    tech: ['Node.js', 'Express 5', 'PostgreSQL', 'Redis', 'React'],
    github: 'https://github.com/TrungHuy242/url_short_link',
    liveUrl: 'https://url-short-link.vercel.app',
  },
];

export const SKILLS: Skill[] = [
  // Languages
  { name: 'TYPESCRIPT', fullName: 'TypeScript', category: 'language', featured: true },
  { name: 'PYTHON', fullName: 'Python 3.12', category: 'language', featured: true },
  { name: 'JAVASCRIPT', fullName: 'JavaScript (ES6+)', category: 'language', featured: true },
  { name: 'SQL', fullName: 'SQL (PostgreSQL / MySQL)', category: 'language' },
  { name: 'DART', fullName: 'Dart', category: 'language' },

  // Frontend & Mobile
  { name: 'REACT 19', fullName: 'React 18 / 19', category: 'frontend', featured: true },
  { name: 'NEXT.JS 16', fullName: 'Next.js 16 (App Router)', category: 'frontend', featured: true },
  { name: 'TAILWIND V4', fullName: 'Tailwind CSS v4', category: 'frontend', featured: true },
  { name: 'ANT DESIGN', fullName: 'Ant Design v5 / v6', category: 'frontend' },
  { name: 'ZUSTAND', fullName: 'Zustand & TanStack Query', category: 'frontend' },
  { name: 'FLUTTER', fullName: 'Flutter Cross-Platform', category: 'frontend' },

  // Backend & Architecture
  { name: 'FASTAPI', fullName: 'FastAPI (Async Python)', category: 'backend', featured: true },
  {
    name: 'DJANGO DRF',
    fullName: 'Django 5 & REST Framework',
    category: 'backend',
    featured: true,
  },
  {
    name: 'NODE / EXPRESS',
    fullName: 'Node.js & Express 5',
    category: 'backend',
    featured: true,
  },
  { name: 'PRISMA / ORM', fullName: 'Prisma 7 & SQLAlchemy 2', category: 'backend' },
  { name: 'SOCKET.IO', fullName: 'WebSocket & Socket.io', category: 'backend' },
  { name: 'JWT / OAUTH2', fullName: 'JWT, OAuth2 & Arcjet Security', category: 'backend' },

  // AI, Computer Vision & Databases
  {
    name: 'POSTGRESQL',
    fullName: 'PostgreSQL 16 & Neon',
    category: 'ai_data',
    featured: true,
  },
  { name: 'MYSQL / MONGO', fullName: 'MySQL, MariaDB & MongoDB', category: 'ai_data' },
  { name: 'REDIS', fullName: 'Redis Caching', category: 'ai_data' },
  {
    name: 'OPENCV / AI',
    fullName: 'OpenCV (YuNet/SFace) & MediaPipe',
    category: 'ai_data',
    featured: true,
  },
  { name: 'GEMINI / LLM', fullName: 'Google Gemini & TensorFlow', category: 'ai_data' },
  { name: 'SUPABASE', fullName: 'Supabase & Firebase', category: 'ai_data' },

  // DevOps & Automated Testing
  { name: 'DOCKER', fullName: 'Docker & Docker Compose', category: 'devops', featured: true },
  {
    name: 'PYTEST / VITEST',
    fullName: 'Pytest & Vitest (1,200+ Tests)',
    category: 'devops',
    featured: true,
  },
  { name: 'PLAYWRIGHT', fullName: 'Playwright E2E Testing', category: 'devops' },
  { name: 'NGINX / CADDY', fullName: 'Nginx & Caddy 2 Reverse Proxy', category: 'devops' },
  { name: 'GIT / CI-CD', fullName: 'Git, GitHub Actions, VPS & Vercel', category: 'devops' },
];

export const EDUCATION: Education = {
  school: {
    vi: 'Trường Đại học Kiến Trúc Đà Nẵng (DAU)',
    en: 'Danang Architecture University (DAU)',
  },
  major: {
    vi: 'Kỹ sư Công nghệ Thông tin',
    en: 'B.Eng. in Information Technology',
  },
  period: '2022 — 2027',
  status: {
    vi: 'Sinh viên năm cuối • Đã hoàn thành Đồ án Tốt nghiệp (12/2026)',
    en: 'Final-Year Student • Completed Graduation Thesis (12/2026)',
  },
};

export const JOURNEY_MILESTONES: JourneyMilestone[] = [
  {
    period: '08/2026 — 12/2026',
    type: 'thesis',
    badge: {
      vi: 'Đồ án Tốt nghiệp',
      en: 'Graduation Thesis',
    },
    title: {
      vi: 'Nghiên cứu & Phát triển Hệ thống Điểm danh Khuôn mặt AI (DAU Check-in)',
      en: 'Engineered AI Facial Recognition Attendance Platform (DAU Check-in)',
    },
    organization: {
      vi: 'Trường Đại học Kiến Trúc Đà Nẵng',
      en: 'Danang Architecture University',
    },
    description: {
      vi: 'Thiết kế và triển khai trọn vẹn hệ thống điểm danh sự kiện kết hợp Computer Vision (YuNet, SFace 128-D, MediaPipe chống giả mạo khuôn mặt) với kiến trúc FastAPI + React TypeScript + PostgreSQL 16. Xây dựng hơn 1,268 bài kiểm thử tự động (Pytest, Vitest, Playwright) và vận hành thực tế qua Docker + Caddy HTTPS trên VPS.',
      en: 'Architected and deployed an end-to-end event attendance platform combining Computer Vision (YuNet, 128-D SFace embeddings, MediaPipe anti-spoofing) with FastAPI, React TypeScript, and PostgreSQL 16. Authored 1,268+ automated tests and deployed on VPS via Docker & Caddy 2.',
    },
    metrics: ['195 Commits', '600 Pytest', '668 Vitest', '14 Playwright Suites'],
    link: 'https://github.com/TrungHuy242/dau-attendance-system',
  },
  {
    period: '05/2026 — 12/2026',
    type: 'commercial',
    badge: {
      vi: 'Sản phẩm Thực tế & Fullstack',
      en: 'Commercial & Fullstack Engineering',
    },
    title: {
      vi: 'Phát triển Web Thương mại LimoGreen & Loạt Hệ thống Fullstack Chuyên sâu',
      en: 'Delivered LimoGreen Commercial Web & Production-Ready Fullstack Systems',
    },
    organization: {
      vi: 'Dự án Thực tế & Open Source trên GitHub (750+ Contributions)',
      en: 'Freelance / Real-World Web & Open Source (750+ Contributions)',
    },
    description: {
      vi: 'Xây dựng landing page thương mại thực tế cho dịch vụ xe điện LimoGreen (Next.js 16, chuẩn LocalBusiness JSON-LD SEO), đồng thời hoàn thiện hàng loạt hệ thống quy mô lớn: Zhong Ruan LMS (153 commits, Express 5 + Prisma 7), ứng dụng chat realtime Chatify (Socket.io + Arcjet), công cụ phân tích AI FB Pulse Tracker (Gemini 2.0) và Locket Web PWA.',
      en: 'Launched the commercial booking site for LimoGreen electric shuttle service (Next.js 16, JSON-LD Local SEO) alongside deep fullstack platforms: Zhong Ruan LMS (153 commits), Chatify Messenger (Socket.io + Arcjet), FB Pulse Tracker (Gemini 2.0), and Locket Web PWA.',
    },
    metrics: ['Next.js 16 SEO', '153-Commit LMS', 'Socket.io Realtime', 'Gemini 2.0 AI'],
    link: 'https://limogreen.vercel.app/',
  },
  {
    period: '12/2025 — 05/2026',
    type: 'leadership',
    badge: {
      vi: 'Scrum Master / Team Lead',
      en: 'Scrum Master / Team Lead',
    },
    title: {
      vi: 'Scrum Master & Fullstack Lead — Dự án Hệ thống Đặt lịch Phòng khám',
      en: 'Scrum Master & Fullstack Lead — Clinic Appointment System',
    },
    organization: {
      vi: 'Nhóm 5 thành viên • Học phần Công nghệ Phần mềm (DAU)',
      en: '5-Member Engineering Team • Software Engineering Project (DAU)',
    },
    description: {
      vi: 'Dẫn dắt nhóm 5 thành viên theo mô hình Agile/Scrum: lập kế hoạch sprint, phân công task, review code và đảm bảo tiến độ bàn giao. Trực tiếp thiết kế lược đồ CSDL PostgreSQL, xây dựng lõi xác thực/phân quyền trên Django 5 REST Framework, đạt hơn 200 bài test tự động và triển khai CI/CD lên Cloud.',
      en: 'Led a 5-member student team using Agile/Scrum: managed sprint planning, code reviews, and integration milestones. Designed the PostgreSQL schema, built core RBAC APIs in Django 5 REST Framework with 200+ automated tests, and deployed fullstack to cloud.',
    },
    metrics: ['5-Member Team', 'Django 5 + React 18', '200+ Automated Tests'],
    link: 'https://clinic-appointment-system-amber.vercel.app/',
  },
  {
    period: '2022 — 2027',
    type: 'education',
    badge: {
      vi: 'Đào tạo Đại học',
      en: 'University Education',
    },
    title: {
      vi: 'Chuyên ngành Công nghệ Thông tin',
      en: 'Bachelor of Engineering in Information Technology',
    },
    organization: {
      vi: 'Trường Đại học Kiến Trúc Đà Nẵng',
      en: 'Danang Architecture University',
    },
    description: {
      vi: 'Xây dựng nền tảng vững chắc về Cấu trúc dữ liệu & Giải thuật, Lập trình hướng đối tượng, Cơ sở dữ liệu, Mạng máy tính, Công nghệ phần mềm, Trí tuệ nhân tạo và Kiểm thử tự động (Robot Framework, Playwright, Pytest).',
      en: 'Built strong foundations in Data Structures & Algorithms, OOP, Relational Databases, Computer Networks, Software Engineering, Artificial Intelligence, and Automated QA Testing.',
    },
    metrics: ['26 Public Repos', 'Fullstack & AI Track'],
  },
];

export const NAV_LINKS: Array<{ label: LocalizedString; href: string }> = [
  { label: { vi: 'Giới thiệu', en: 'About' }, href: '#about' },
  { label: { vi: 'Dự án', en: 'Projects' }, href: '#projects' },
  { label: { vi: 'Hành trình', en: 'Journey' }, href: '#experience' },
  { label: { vi: 'Kỹ năng', en: 'Skills' }, href: '#skills' },
  { label: { vi: 'Liên hệ', en: 'Contact' }, href: '#contact' },
];

// Public Web3Forms access key. Configure it in .env.local as VITE_WEB3FORMS_KEY.
export const WEB3FORMS_KEY = import.meta.env.VITE_WEB3FORMS_KEY?.trim() ?? '';
