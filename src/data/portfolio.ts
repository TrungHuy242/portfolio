import type {
  PersonalInfo,
  Project,
  ArchiveProject,
  CapabilityBlock,
  JourneyRecord,
  LocalizedString,
} from '@/types';

export const PERSONAL_INFO: PersonalInfo = {
  name: 'Trương Minh Trung Huy',
  shortName: 'Trung Huy',
  phone: '0795508242',
  phoneDisplay: '0795 508 242',
  email: 'huytrung0102@gmail.com',
  facebook: 'https://facebook.com/huytrung',
  github: 'https://github.com/TrungHuy242',
  portfolioUrl: 'https://truongminhtrunghuy.vercel.app',
  city: {
    vi: 'Quận Cẩm Lệ, Đà Nẵng',
    en: 'Cam Le District, Da Nang',
  },
  school: {
    vi: 'Đại học Kiến Trúc Đà Nẵng',
    en: 'Danang Architecture University',
  },
  degree: {
    vi: 'Kỹ sư Công nghệ Thông tin (2022 đến 2027, hoàn thành ĐATN 12/2026)',
    en: 'B.Eng. in Information Technology (2022 to 2027, thesis defended 12/2026)',
  },
};

export const PROJECTS: Project[] = [
  {
    id: '01',
    title: 'LimoGreen Electric Shuttle',
    period: '12/2026',
    role: {
      vi: 'Dự án thương mại thực tế',
      en: 'Commercial web platform',
    },
    metric: {
      vi: 'Đang vận hành cho khách đặt xe tuyến Đà Nẵng, Huế, Quảng Trị',
      en: 'Live booking storefront serving Da Nang, Hue, and Quang Tri',
    },
    description: {
      vi: 'Trang đặt xe điện VinFast VF8 thương mại với cấu trúc dữ liệu LocalBusiness JSON-LD, sơ đồ trang động và luồng gọi xe trực tiếp qua Zalo.',
      en: 'Commercial VinFast VF8 shuttle booking site built with LocalBusiness JSON-LD schema, dynamic sitemaps, and direct Zalo dispatch.',
    },
    tech: ['Next.js 16', 'React 19', 'TypeScript', 'Tailwind CSS v4', 'JSON-LD SEO'],
    highlights: {
      vi: [
        'Xây dựng bằng Next.js 16 App Router và React 19 tối ưu tốc độ tải trên mạng di động',
        'Khai báo dữ liệu có cấu trúc LocalBusiness, tự động tạo robots.ts và sitemap.ts',
        'Gắn đo lường chuyển đổi Facebook Pixel cho nút gọi hotline và chat Zalo',
      ],
      en: [
        'Built on Next.js 16 App Router and React 19 for fast mobile rendering',
        'Structured LocalBusiness JSON-LD metadata alongside generated robots.ts and sitemap.ts',
        'Wired Facebook Pixel conversion events to direct hotline and Zalo booking actions',
      ],
    },
    github: 'https://github.com/TrungHuy242/limogreen',
    liveUrl: 'https://limogreen.vercel.app/',
    screenshot: {
      src: '/images/screens/limogreen-home-desktop.png',
      width: 2880,
      height: 1800,
      alt: {
        vi: 'Giao diện thực tế trang đặt xe điện LimoGreen',
        en: 'Live interface of the LimoGreen electric shuttle website',
      },
    },
    specs: [
      {
        label: { vi: 'Kiến trúc', en: 'Architecture' },
        value: { vi: 'Next.js 16 App Router (SSR/SSG)', en: 'Next.js 16 App Router (SSR/SSG)' },
      },
      {
        label: { vi: 'Triển khai', en: 'Deployment' },
        value: { vi: 'Vercel Edge Network', en: 'Vercel Edge Network' },
      },
    ],
  },
  {
    id: '02',
    title: 'DAU Attendance System',
    period: '08/2026 đến 12/2026',
    role: {
      vi: 'Đồ án tốt nghiệp kỹ sư CNTT',
      en: 'Undergraduate graduation thesis',
    },
    metric: {
      vi: '195 commits, 1.268 bài test đơn vị và 14 bộ kiểm thử Playwright',
      en: '195 commits, 1,268 unit tests, and 14 Playwright E2E suites',
    },
    description: {
      vi: 'Hệ thống điểm danh sự kiện bằng nhận diện khuôn mặt YuNet và SFace 128 chiều kết hợp kiểm tra thực thể sống MediaPipe chống giả mạo bằng ảnh tĩnh.',
      en: 'Event check-in platform pairing 128-D YuNet/SFace facial vectors with MediaPipe blink and head-turn liveness checks.',
    },
    tech: ['FastAPI', 'React 18', 'TypeScript', 'PostgreSQL 16', 'OpenCV', 'MediaPipe', 'Docker'],
    highlights: {
      vi: [
        'Chỉ lưu vector đặc trưng 128 chiều trong PostgreSQL 16, không lưu ảnh khuôn mặt gốc',
        'Phân quyền ba cấp (Admin, Organizer, Participant) kèm bảng nhật ký kiểm toán chỉ ghi thêm',
        'Đạt 600 Pytest backend, 668 Vitest frontend, 14 bộ Playwright E2E, chạy trên VPS qua Docker và Caddy 2',
      ],
      en: [
        'Stores only 128-D facial embeddings in PostgreSQL 16 with zero raw face photos retained',
        'Enforces three additive roles (Admin, Organizer, Participant) with append-only audit logs',
        'Verified by 600 Pytest, 668 Vitest, and 14 Playwright suites; deployed via Docker and Caddy 2',
      ],
    },
    github: 'https://github.com/TrungHuy242/dau-attendance-system',
    liveUrl: 'https://daucheckin.zcloudviet.xyz',
    screenshot: {
      src: '/images/screens/dau-home-desktop.png',
      width: 2880,
      height: 1800,
      alt: {
        vi: 'Cổng tra cứu sự kiện DAU Check-in',
        en: 'DAU Check-in public event portal',
      },
    },
    specs: [
      {
        label: { vi: 'Mô hình AI', en: 'Vision pipeline' },
        value: { vi: 'YuNet + SFace 128-D + MediaPipe', en: 'YuNet + SFace 128-D + MediaPipe' },
      },
      {
        label: { vi: 'Độ phủ kiểm thử', en: 'Test suites' },
        value: { vi: '600 Pytest, 668 Vitest, 14 E2E', en: '600 Pytest, 668 Vitest, 14 E2E' },
      },
    ],
  },
  {
    id: '03',
    title: 'Clinic Appointment System',
    period: '01/2026 đến 05/2026',
    role: {
      vi: 'Scrum Master kiêm lập trình viên Fullstack (nhóm 5 người)',
      en: 'Scrum Master and Fullstack Developer (5-person team)',
    },
    metric: {
      vi: '76 commits và hơn 200 bài kiểm thử tự động phía backend',
      en: '76 commits and over 200 automated backend tests',
    },
    description: {
      vi: 'Ứng dụng đặt lịch khám chuyên khoa, tiếp đón bệnh nhân tại quầy lễ tân và quản lý hồ sơ khám cho phòng khám MediCare Đà Nẵng.',
      en: 'Medical booking, reception check-in, and patient record management platform for MediCare Clinic.',
    },
    tech: ['Django 5 DRF', 'React 18', 'PostgreSQL', 'JWT', 'Docker Compose', 'Nginx'],
    highlights: {
      vi: [
        'Điều phối sprint cho nhóm 5 thành viên và trực tiếp thiết kế lược đồ PostgreSQL',
        'Xây dựng API đặt khung giờ khám, phân quyền JWT cho bệnh nhân, bác sĩ, lễ tân và quản trị',
        'Đóng gói Docker Compose cùng Nginx, triển khai trên Render, Vercel và Neon PostgreSQL',
      ],
      en: [
        'Coordinated sprints for a 5-member team and designed the core PostgreSQL schema',
        'Implemented slot booking APIs and JWT role permissions across patients, doctors, and reception',
        'Containerized with Docker Compose and Nginx; deployed across Render, Vercel, and Neon',
      ],
    },
    github: 'https://github.com/TrungHuy242/clinic-appointment-system',
    liveUrl: 'https://clinic-appointment-system-amber.vercel.app/',
    screenshot: {
      src: '/images/screens/clinic-home-desktop.png',
      width: 2880,
      height: 1800,
      alt: {
        vi: 'Trang chủ hệ thống đặt lịch khám MediCare Clinic',
        en: 'MediCare Clinic online appointment booking interface',
      },
    },
    specs: [
      {
        label: { vi: 'Vai trò nhóm', en: 'Team role' },
        value: { vi: 'Scrum Master (5 thành viên)', en: 'Scrum Master (5 members)' },
      },
      {
        label: { vi: 'Kiểm thử API', en: 'Backend QA' },
        value: { vi: 'Hơn 200 bài test Django DRF', en: '200+ Django DRF tests' },
      },
    ],
  },
  {
    id: '04',
    title: 'Zhong Ruan LMS',
    period: '05/2026 đến 08/2026',
    role: {
      vi: 'Lập trình viên Fullstack',
      en: 'Fullstack Developer',
    },
    metric: {
      vi: '153 commits, phục vụ 4 nhóm vai trò độc lập',
      en: '153 commits across 4 distinct user portals',
    },
    description: {
      vi: 'Hệ thống quản lý đào tạo và học tập cho trung tâm tiếng Trung Zhong Ruan, bao quát từ tuyển sinh, xếp lớp đến giao bài và chấm điểm.',
      en: 'Learning management and academic operations system for Zhong Ruan Chinese Language Center.',
    },
    tech: ['Node.js', 'Express 5', 'Prisma 7', 'PostgreSQL', 'TypeScript', 'React'],
    highlights: {
      vi: [
        'Tách mô-đun nghiệp vụ rõ ràng trên Express 5, TypeScript và Prisma 7 ORM',
        'Cung cấp bốn không gian làm việc riêng cho khách xem khóa học, học viên, giảng viên và admin',
        'Thiết kế sẵn cấu trúc mở rộng cho tính năng chấm phát âm và trợ lý học tập',
      ],
      en: [
        'Structured modular domain services using Express 5, TypeScript, and Prisma 7 ORM',
        'Built four role-specific portals for guests, enrolled students, teachers, and administrators',
        'Prepared extensible service boundaries for pronunciation scoring and study tools',
      ],
    },
    github: 'https://github.com/TrungHuy242/zhong-ruan-lms',
    specs: [
      {
        label: { vi: 'Quy mô mã nguồn', en: 'Repository depth' },
        value: { vi: '153 commits (TypeScript 52%)', en: '153 commits (TypeScript 52%)' },
      },
      {
        label: { vi: 'Tầng dữ liệu', en: 'Data layer' },
        value: { vi: 'PostgreSQL + Prisma 7 ORM', en: 'PostgreSQL + Prisma 7 ORM' },
      },
      {
        label: { vi: 'Phân quyền', en: 'Access roles' },
        value: { vi: 'Guest, Student, Teacher, Admin', en: 'Guest, Student, Teacher, Admin' },
      },
      {
        label: { vi: 'Nghiệp vụ chính', en: 'Core modules' },
        value: { vi: 'Khóa học, lịch lớp, bài tập, điểm số', en: 'Courses, schedules, homework, grades' },
      },
    ],
  },
  {
    id: '05',
    title: 'Chatify Messenger',
    period: '08/2026 đến 09/2026',
    role: {
      vi: 'Lập trình viên Fullstack',
      en: 'Fullstack Developer',
    },
    metric: {
      vi: '61 commits trên kiến trúc MERN và Socket.io',
      en: '61 commits on MERN stack and Socket.io',
    },
    description: {
      vi: 'Ứng dụng nhắn tin thời gian thực hỗ trợ gửi ảnh Cloudinary, theo dõi trạng thái trực tuyến và chặn truy cập tự động bằng Arcjet.',
      en: 'Real-time web messenger supporting live presence, Cloudinary photo sharing, and Arcjet request protection.',
    },
    tech: ['React 19', 'Node.js', 'Express', 'MongoDB', 'Socket.io', 'Zustand', 'Arcjet'],
    highlights: {
      vi: [
        'Truyền nhận tin nhắn hai chiều và danh sách người đang online tức thì qua Socket.io',
        'Xác thực JWT qua cookie HTTP-only kết hợp Arcjet giới hạn tần suất và chống bot',
        'Đồng bộ trạng thái hội thoại phía client bằng Zustand và gửi email qua Resend',
      ],
      en: [
        'Delivers bi-directional messaging and live online presence over Socket.io',
        'Protects HTTP-only JWT cookie sessions with Arcjet rate limiting and bot detection',
        'Manages client chat state in Zustand with transactional email notifications via Resend',
      ],
    },
    github: 'https://github.com/TrungHuy242/Chatify',
    specs: [
      {
        label: { vi: 'Giao thức realtime', en: 'Realtime transport' },
        value: { vi: 'Socket.io WebSocket hai chiều', en: 'Bi-directional Socket.io WebSockets' },
      },
      {
        label: { vi: 'Bảo mật lớp biên', en: 'Edge security' },
        value: { vi: 'Arcjet chống bot + HTTP-only JWT', en: 'Arcjet bot shield + HTTP-only JWT' },
      },
      {
        label: { vi: 'Lưu trữ dữ liệu', en: 'Storage' },
        value: { vi: 'MongoDB Mongoose + Cloudinary CDN', en: 'MongoDB Mongoose + Cloudinary CDN' },
      },
      {
        label: { vi: 'Quản lý state', en: 'Client state' },
        value: { vi: 'React 19 + Zustand + Router v7', en: 'React 19 + Zustand + Router v7' },
      },
    ],
  },
  {
    id: '06',
    title: 'MaskGuard AI',
    period: '11/2025',
    role: {
      vi: 'Lập trình viên AI & Fullstack',
      en: 'AI and Fullstack Developer',
    },
    metric: {
      vi: 'Phân loại 3 trạng thái đeo khẩu trang qua ảnh tĩnh và luồng Webcam',
      en: '3-class mask detection across image uploads and live webcam streams',
    },
    description: {
      vi: 'Ứng dụng thị giác máy tính kết hợp mô hình MobileNetV2 trên FastAPI với giao diện Next.js 16 truyền khung hình trực tiếp qua WebSocket.',
      en: 'Computer vision web app pairing TensorFlow MobileNetV2 on FastAPI with a Next.js 16 WebSocket camera client.',
    },
    tech: ['Next.js 16', 'React 19', 'FastAPI', 'TensorFlow', 'OpenCV', 'WebSocket'],
    highlights: {
      vi: [
        'Nhận diện ba lớp: đeo đúng cách, đeo sai quy cách và không đeo khẩu trang',
        'Xử lý luồng video webcam thời gian thực qua kết nối WebSocket sang FastAPI',
        'Hỗ trợ tải ảnh phân tích hàng loạt kèm khung bao tọa độ khuôn mặt trực quan',
      ],
      en: [
        'Classifies three states: mask worn properly, worn incorrectly, and absent',
        'Streams live webcam frames over WebSocket to a Python FastAPI inference server',
        'Supports direct image uploads with bounding-box confidence overlays',
      ],
    },
    github: 'https://github.com/TrungHuy242/Mask_Face_Detection',
    liveUrl: 'https://mask-face-detection.vercel.app',
    screenshot: {
      src: '/images/screens/maskguard-home-desktop.png',
      width: 2880,
      height: 1800,
      alt: {
        vi: 'Giao diện thực tế ứng dụng MaskGuard AI',
        en: 'Live interface of the MaskGuard AI web application',
      },
    },
    specs: [
      {
        label: { vi: 'Mô hình nhận diện', en: 'Model' },
        value: { vi: 'Keras MobileNetV2 + Haar Cascade', en: 'Keras MobileNetV2 + Haar Cascade' },
      },
      {
        label: { vi: 'Giao tiếp luồng video', en: 'Streaming' },
        value: { vi: 'FastAPI WebSocket', en: 'FastAPI WebSocket' },
      },
    ],
  },
];

export const ARCHIVE_PROJECTS: ArchiveProject[] = [
  {
    id: '07',
    title: 'FB Pulse Tracker AI',
    period: '06/2026',
    summary: {
      vi: 'Phân tích sắc thái bình luận từ tệp ZIP Facebook bằng Gemini 2.0 Flash, vẽ biểu đồ ECharts và xuất Excel',
      en: 'Facebook ZIP comment sentiment analyzer using Gemini 2.0 Flash, ECharts, Firebase, and XLSX export',
    },
    stack: 'React 19, TypeScript, Firebase, Gemini 2.0, Playwright',
    github: 'https://github.com/TrungHuy242/FB-Pulse-Tracker',
  },
  {
    id: '08',
    title: 'Locket Web & Photobooth PWA',
    period: '12/2026',
    summary: {
      vi: 'Ứng dụng PWA cho Locket tích hợp phòng chụp WebGL 20 bộ lọc màu và chuyển mã video HEVC sang H.264',
      en: 'Locket PWA client featuring a 20-filter WebGL photobooth and FastAPI FFmpeg HEVC transcoding',
    },
    stack: 'FastAPI, React 18 PWA, WebGL, FFmpeg, Docker',
    github: 'https://github.com/TrungHuy242/locket-web',
  },
  {
    id: '09',
    title: 'MMO Automation Store',
    period: '07/2026',
    summary: {
      vi: 'Cửa hàng tài nguyên số tự động 24/7 dùng webhook VietQR, mã hóa kho hàng AES-256 và gửi qua Telegram',
      en: 'Automated digital goods store with VietQR webhook payments, AES-256 encryption, and Telegram delivery',
    },
    stack: 'Node.js, React, PostgreSQL, Prisma, VietQR, Nginx',
    github: 'https://github.com/TrungHuy242/mmo_store',
  },
  {
    id: '10',
    title: 'Fullstack JWT Auth Core',
    period: '05/2026',
    summary: {
      vi: 'Bộ khung xác thực tái sử dụng gồm JWT xoay vòng, OAuth Google/Facebook và nhật ký hoạt động xuất Excel',
      en: 'Reusable authentication core with rotating JWTs, Google/Facebook OAuth, RBAC, and Excel audit exports',
    },
    stack: 'Express, Prisma, MySQL, OAuth2, React, Docker',
    github: 'https://github.com/TrungHuy242/jwt-auth-service',
  },
  {
    id: '11',
    title: 'Nike Performance Store',
    period: '04/2026',
    summary: {
      vi: 'Cửa hàng thương mại điện tử bán giày thể thao tích hợp quản trị đơn hàng và thanh toán VNPay',
      en: 'Sneaker e-commerce storefront and order management dashboard integrated with VNPay checkout',
    },
    stack: 'Next.js 16, TypeScript, Prisma 7, MySQL, VNPay',
    github: 'https://github.com/TrungHuy242/nike-store',
  },
  {
    id: '12',
    title: 'Shoe Store & Gemini Assistant',
    period: '11/2025',
    summary: {
      vi: 'Website bán giày có trợ lý tư vấn tiếng Việt dùng Gemini AI và bảng thống kê doanh thu, mã giảm giá',
      en: 'Shoe storefront pairing a Vietnamese Gemini shopping chatbot with admin revenue analytics',
    },
    stack: 'Django 5 DRF, React, MySQL, JWT, Gemini API',
    github: 'https://github.com/TrungHuy242/shoe-ecommerce',
  },
  {
    id: '13',
    title: 'StudyFlow Cross-Platform',
    period: '04/2026',
    summary: {
      vi: 'Ứng dụng lập kế hoạch học tập đa nền tảng đồng bộ đám mây Supabase và lưu trữ cục bộ SQLite',
      en: 'Cross-platform study planner for Android, iOS, and Web synced with Supabase and local SQLite',
    },
    stack: 'Flutter, Dart, Supabase, SQLite, GoRouter',
    github: 'https://github.com/TrungHuy242/StudyFlow',
  },
  {
    id: '14',
    title: 'URL Shortener & Click Stats',
    period: '05/2026',
    summary: {
      vi: 'Dịch vụ rút gọn liên kết dùng bộ đệm Redis và bảng thống kê lượt nhấp theo thiết bị, quốc gia',
      en: 'Link shortener backed by Redis caching, rate limiting, and device/country click analytics',
    },
    stack: 'Node.js, Express 5, PostgreSQL, Redis, React',
    github: 'https://github.com/TrungHuy242/url_short_link',
    liveUrl: 'https://url-short-link.vercel.app',
  },
];

export const CAPABILITY_BLOCKS: CapabilityBlock[] = [
  {
    title: {
      vi: 'Kiến trúc Backend & API',
      en: 'Backend & API Engineering',
    },
    summary: {
      vi: 'Thiết kế dịch vụ RESTful và WebSocket hai chiều, phân quyền chặt chẽ, tối ưu truy vấn ORM và bảo vệ biên chống bot.',
      en: 'Designing RESTful and bi-directional WebSocket services, strict role permissions, ORM query layers, and rate-limited edges.',
    },
    items: [
      'Python 3.12, FastAPI, Django 5 REST Framework',
      'Node.js, Express 5, TypeScript, Socket.io',
      'Prisma 7, SQLAlchemy 2, Alembic, JWT, OAuth2, Arcjet',
    ],
  },
  {
    title: {
      vi: 'Giao diện Web & Đa nền tảng',
      en: 'Frontend & Cross-Platform UI',
    },
    summary: {
      vi: 'Xây dựng ứng dụng khách tốc độ cao, chuẩn SEO kỹ thuật và dễ thao tác trên cả máy tính lẫn điện thoại.',
      en: 'Building responsive client interfaces with technical SEO, typed state management, and keyboard accessibility.',
    },
    items: ['React 18/19, Next.js 16 App Router, Vite', 'Tailwind CSS v4, Ant Design, Zustand, TanStack Query', 'Flutter, Dart'],
  },
  {
    title: {
      vi: 'Cơ sở dữ liệu & Bộ đệm',
      en: 'Databases & Storage',
    },
    summary: {
      vi: 'Mô hình hóa dữ liệu quan hệ, nhật ký kiểm toán bất biến và lưu trữ tệp đám mây.',
      en: 'Relational schema design, append-only audit logs, caching, and cloud object storage.',
    },
    items: ['PostgreSQL 16, MySQL, MariaDB', 'MongoDB, Redis, SQLite', 'Supabase, Firebase, Cloudinary'],
  },
  {
    title: {
      vi: 'AI Thực chiến & Thị giác máy tính',
      en: 'Applied AI & Computer Vision',
    },
    summary: {
      vi: 'Đưa mô hình nhận diện khuôn mặt, chống giả mạo và LLM vào luồng nghiệp vụ thực tế.',
      en: 'Integrating facial recognition, liveness anti-spoofing, and LLM pipelines into real workflows.',
    },
    items: ['OpenCV (YuNet, SFace 128-D), MediaPipe', 'TensorFlow, Keras MobileNetV2', 'Google Gemini API, FFmpeg'],
  },
  {
    title: {
      vi: 'Kiểm thử tự động & Hạ tầng',
      en: 'Automated QA & Deployment',
    },
    summary: {
      vi: 'Kiểm soát hồi quy bằng kiểm thử đơn vị, E2E và đóng gói container triển khai trên VPS.',
      en: 'Preventing regressions through automated test suites and containerized Linux deployments.',
    },
    items: ['Pytest, Vitest, Playwright E2E, Robot Framework', 'Docker, Docker Compose, Nginx, Caddy 2', 'GitHub Actions, Linux VPS, Vercel, Render'],
  },
];

export const JOURNEY_RECORDS: JourneyRecord[] = [
  {
    period: '08/2026 đến 12/2026',
    title: {
      vi: 'Hoàn thành Đồ án Tốt nghiệp hệ thống điểm danh khuôn mặt AI',
      en: 'Completed Graduation Thesis on AI facial recognition attendance',
    },
    place: {
      vi: 'Đại học Kiến Trúc Đà Nẵng',
      en: 'Danang Architecture University',
    },
    detail: {
      vi: 'Phát triển trọn vẹn từ thuật toán chống giả mạo MediaPipe đến 1.282 bài kiểm thử tự động và triển khai VPS.',
      en: 'Engineered full pipeline from MediaPipe anti-spoofing to 1,282 automated test suites and VPS deployment.',
    },
  },
  {
    period: '12/2025 đến 05/2026',
    title: {
      vi: 'Scrum Master nhóm 5 thành viên xây dựng hệ thống phòng khám',
      en: 'Scrum Master for a 5-member team building MediCare Clinic',
    },
    place: {
      vi: 'Học phần Công nghệ Phần mềm',
      en: 'Software Engineering Capstone',
    },
    detail: {
      vi: 'Phân rã backlog, review pull request trên GitHub, thiết kế CSDL PostgreSQL và viết hơn 200 bài test Django.',
      en: 'Managed sprint backlog, reviewed GitHub pull requests, designed PostgreSQL tables, and wrote 200+ Django tests.',
    },
  },
  {
    period: '2022 đến 2027',
    title: {
      vi: 'Sinh viên chuyên ngành Công nghệ Thông tin',
      en: 'Undergraduate in Information Technology',
    },
    place: {
      vi: 'Đại học Kiến Trúc Đà Nẵng',
      en: 'Danang Architecture University',
    },
    detail: {
      vi: 'Tích lũy 26 kho mã nguồn mở và hơn 750 đóng góp trên GitHub xoay quanh Web Fullstack, kiểm thử và AI.',
      en: 'Built 26 public repositories and 750+ GitHub contributions spanning fullstack web, automated QA, and AI.',
    },
  },
];

export const NAV_LINKS: Array<{ label: LocalizedString; href: string }> = [
  { label: { vi: 'Dự án', en: 'Projects' }, href: '#projects' },
  { label: { vi: 'Kho mã nguồn', en: 'Index' }, href: '#archive' },
  { label: { vi: 'Năng lực', en: 'Capabilities' }, href: '#skills' },
];

export const WEB3FORMS_KEY = import.meta.env.VITE_WEB3FORMS_KEY?.trim() ?? '';
