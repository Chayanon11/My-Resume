import type { ResumeCase } from "./types";

export const cases: ResumeCase[] = [
  {
    index: "001",
    slug: "fire-rescue-gis",
    kind: "work",
    title: {
      en: "Bangkok Fire & Rescue MIS / GIS",
      th: "ระบบ MIS / GIS ดับเพลิงกรุงเทพฯ",
    },
    org: "TDM Thai Digital Map",
    role: { en: "MIS / GIS Developer", th: "นักพัฒนา MIS / GIS" },
    period: "2024 – 2025",
    summary: {
      en: "A map-based operations system for the Bangkok Fire Department. Dispatchers see incidents and emergency vehicles live on a map, and station staff get reports without touching a spreadsheet.",
      th: "ระบบปฏิบัติการบนแผนที่ให้สำนักดับเพลิงกรุงเทพฯ เจ้าหน้าที่เห็นจุดเหตุและรถฉุกเฉินแบบเรียลไทม์ ส่วนงานสถานีก็ได้รายงานโดยไม่ต้องนั่งทำ spreadsheet เอง",
    },
    problem: {
      en: "Operational data — incidents, vehicles, equipment, community records — lived in scattered files. People who needed it most were not technical, and getting a weekly report meant manual digging.",
      th: "ข้อมูลปฏิบัติการ ทั้งจุดเหตุ รถ อุปกรณ์ และข้อมูลชุมชน กระจัดกระจายอยู่หลายไฟล์ คนที่ต้องใช้ก็ไม่ใช่สายเทคนิค จะเอารายงานรายสัปดาห์ทีต้องไปนั่งคุ้ยข้อมูลเอง",
    },
    built: [
      {
        en: "Interactive incident map with Leaflet — dispatchers see what's happening in real time",
        th: "แผนที่จุดเหตุแบบ interactive ด้วย Leaflet เจ้าหน้าที่เห็นสถานการณ์แบบเรียลไทม์",
      },
      {
        en: "Live emergency-vehicle tracking on the map",
        th: "ระบบติดตามรถฉุกเฉินสด ๆ บนแผนที่",
      },
      {
        en: "Weekly equipment report for fire stations, generated from PostgreSQL",
        th: "รายงานอุปกรณ์รายสัปดาห์ของสถานีดับเพลิง ดึงจาก PostgreSQL อัตโนมัติ",
      },
      {
        en: "Community database APIs with search, edit flow, and clean tables",
        th: "API ฐานข้อมูลชุมชน ค้นหาได้ แก้ไขได้ ตารางดูง่าย",
      },
      {
        en: "CSV / PDF export so reports go straight to the people who need them",
        th: "Export เป็น CSV / PDF ส่งรายงานถึงมือคนใช้ได้เลย",
      },
    ],
    stack: ["Vue.js", "Node.js", "Express", "PostgreSQL", "Leaflet"],
    impact: [
      {
        en: "Dispatchers stopped guessing — operational data became visible on one map",
        th: "เจ้าหน้าที่ไม่ต้องเดาอีกต่อไป ข้อมูลปฏิบัติการเห็นครบบนแผนที่เดียว",
      },
      {
        en: "Map queries got noticeably faster after restructuring how location data is stored and fetched",
        th: "Query แผนที่เร็วขึ้นชัดเจน หลังจัดโครงสร้างการเก็บและดึงข้อมูลพิกัดใหม่",
      },
      {
        en: "Kept test coverage at 95% so changes didn't break live operations",
        th: "รักษา test coverage ที่ 95% เพื่อให้แก้ของได้โดยไม่พังระบบที่ใช้งานจริงอยู่",
      },
    ],
    decisions: [
      {
        title: {
          en: "Separate summary data from raw logs",
          th: "แยกข้อมูลสรุปออกจาก log ดิบ",
        },
        reason: {
          en: "The report UI needed both a chart-like overview and searchable detail. Splitting summaryPercentage from logsData kept rendering simple on both sides.",
          th: "หน้ารายงานต้องมีทั้งภาพรวมแบบ chart และรายละเอียดที่ค้นหาได้ การแยก summaryPercentage ออกจาก logsData ทำให้ render ง่ายทั้งสองฝั่ง",
        },
      },
      {
        title: {
          en: "Design tables before polishing the map UI",
          th: "ออกแบบตารางข้อมูลก่อนค่อยขัด UI แผนที่",
        },
        reason: {
          en: "Once the equipment and community tables had predictable relationships, every screen on top of them became straightforward.",
          th: "พอตารางอุปกรณ์กับข้อมูลชุมชนมีความสัมพันธ์ที่คาดเดาได้ หน้าจอทุกหน้าที่สร้างทับลงไปก็กลายเป็นเรื่องง่าย",
        },
      },
    ],
    signal: {
      en: "Operational data system for a real-world public service workflow.",
      th: "ระบบข้อมูลปฏิบัติการสำหรับงานบริการสาธารณะที่ใช้จริง",
    },
  },
  {
    index: "002",
    slug: "mailmerge-api",
    kind: "work",
    title: {
      en: "Mail Merge Document API",
      th: "Mail Merge Document API",
    },
    org: "Betimes Solutions",
    role: { en: "Full-stack Developer", th: "นักพัฒนา Full-stack" },
    period: "2025 – Present",
    summary: {
      en: "A .NET 8 API that turns JSON data into finished Word documents — repeating sections, embedded images, HTML content — then exports to whatever format the client needs.",
      th: "API ตัวเดียวที่รับ JSON เข้ามาแล้วคายเอกสาร Word สำเร็จรูปออกไป รองรับ section ซ้ำ ฝังรูป ใส่ HTML ได้ แล้ว export เป็นฟอร์แมตไหนก็ได้ที่ลูกค้าต้องการ",
    },
    problem: {
      en: "Enterprises generate the same document layouts over and over with different data. Doing it by hand is slow, and hard-coding each template means every change needs a developer.",
      th: "องค์กรต้องสร้างเอกสารหน้าตาเดิม ๆ ซ้ำ ๆ แค่เปลี่ยนข้อมูล ทำมือก็ช้า hard-code template ก็แย่ เพราะแก้อะไรนิดเดียวต้องเรียก dev ทุกครั้ง",
    },
    built: [
      {
        en: "Mail Merge engine on .NET 8 — JSON in, Word document out",
        th: "เครื่องยนต์ Mail Merge บน .NET 8 — ยัด JSON เข้า ได้ Word ออก",
      },
      {
        en: "Config-driven templates, so customizing a document needs zero code changes",
        th: "Template ปรับผ่าน config ได้เลย ไม่ต้องแก้โค้ดสักบรรทัด",
      },
      {
        en: "Repeating sections, HTML content, and image embedding inside documents",
        th: "รองรับ section ซ้ำ เนื้อหา HTML และฝังรูปลงในเอกสาร",
      },
      {
        en: "Export tools for XML, CSV, Excel, and JSON",
        th: "เครื่องมือ export เป็น XML, CSV, Excel และ JSON",
      },
      {
        en: "Streaming-friendly processing so large documents don't eat memory",
        th: "ประมวลผลแบบไม่กินแรม ต่อให้เอกสารใหญ่ก็ไหลลื่น",
      },
      {
        en: "Docker containers, deployment scripts, and full Swagger docs for easy integration",
        th: "Docker, สคริปต์ deploy อัตโนมัติ และ Swagger docs ครบ ให้ทีมอื่นต่อได้ง่าย",
      },
    ],
    stack: [".NET 8", "C#", "Docker", "Swagger / OpenAPI"],
    impact: [
      {
        en: "Template changes went from developer tickets to config edits",
        th: "การแก้ template เปลี่ยนจากการเปิด ticket หา dev เป็นแก้ config เอง",
      },
      {
        en: "One engine handles four export formats instead of four separate tools",
        th: "เครื่องยนต์เดียว export ได้ 4 ฟอร์แมต ไม่ต้องมี 4 เครื่องมือแยกกัน",
      },
    ],
    decisions: [
      {
        title: {
          en: "Make templates config-driven, not code-driven",
          th: "ให้ template ขับเคลื่อนด้วย config ไม่ใช่โค้ด",
        },
        reason: {
          en: "Clients change document layouts more often than they change requirements. Config keeps that loop out of the codebase.",
          th: "ลูกค้าเปลี่ยน layout เอกสารบ่อยกว่าเปลี่ยน requirement การใช้ config ทำให้รอบแก้พวกนี้ไม่ต้องแตะ codebase เลย",
        },
      },
    ],
    signal: {
      en: "Document automation that non-developers can reconfigure.",
      th: "ระบบเอกสารอัตโนมัติที่คนไม่ใช่ dev ก็ปรับเองได้",
    },
  },
  {
    index: "003",
    slug: "erp-audit",
    kind: "work",
    title: {
      en: "Government ERP Audit System",
      th: "ระบบตรวจสอบ ERP ภาครัฐ",
    },
    org: "Betimes Solutions",
    role: { en: "Full-stack Developer", th: "นักพัฒนา Full-stack" },
    period: "2025 – Present",
    summary: {
      en: "An audit management platform for a government agency — official reports with digital signatures, approval workflows, and real-time dashboards. Built with Angular 16 and .NET 6.",
      th: "แพลตฟอร์มจัดการงานตรวจสอบของหน่วยงานรัฐ มีรายงานทางการพร้อมลายเซ็นดิจิทัล ขั้นตอนอนุมัติ และ dashboard เรียลไทม์ สร้างด้วย Angular 16 กับ .NET 6",
    },
    problem: {
      en: "Audit reports needed official signatures, multi-step approvals, and Thai Buddhist calendar dates — and the existing flow was slow, manual, and broke when several people edited at once.",
      th: "รายงานตรวจสอบต้องมีลายเซ็นทางการ อนุมัติหลายขั้น และใช้วันที่แบบ พ.ศ. แต่ flow เดิมช้า ทำมือ แถมพังเวลามีหลายคนแก้เอกสารพร้อมกัน",
    },
    built: [
      {
        en: "Document engine that generates official reports with digital signatures",
        th: "เครื่องยนต์เอกสารที่สร้างรายงานทางการพร้อมลายเซ็นดิจิทัล",
      },
      {
        en: "Approval workflows — auditors and directors review and sign off in the system",
        th: "Workflow อนุมัติ ให้ผู้ตรวจสอบและผู้อำนวยการรีวิวและเซ็นในระบบได้เลย",
      },
      {
        en: "Interactive dashboards for tracking audits in real time",
        th: "Dashboard แบบ interactive ติดตามงานตรวจสอบแบบเรียลไทม์",
      },
      {
        en: "OAuth2 login with role-based permissions",
        th: "ระบบล็อกอิน OAuth2 พร้อมสิทธิ์ตามบทบาท",
      },
      {
        en: "Thai Buddhist calendar support (trickier than it sounds)",
        th: "รองรับปฏิทินพุทธศักราช (ยากกว่าที่คิดเยอะ)",
      },
    ],
    stack: ["Angular 16", ".NET 6", "SQL Server", "OAuth2"],
    impact: [
      {
        en: "Optimized slow database queries — the heaviest screens got noticeably faster",
        th: "จูน query ที่ช้า หน้าจอที่หนักสุดเร็วขึ้นชัดเจน",
      },
      {
        en: "Fixed concurrent-edit failures, so documents stopped breaking when multiple users worked together",
        th: "แก้บั๊กเอกสารพังตอนหลายคนแก้พร้อมกันได้สำเร็จ",
      },
    ],
    decisions: [
      {
        title: {
          en: "Treat the Buddhist calendar as a first-class format, not a display hack",
          th: "มองปฏิทิน พ.ศ. เป็นฟอร์แมตหลัก ไม่ใช่ hack ตอนแสดงผล",
        },
        reason: {
          en: "Date math, sorting, and official documents all needed consistent Buddhist-era handling — patching it only at render time kept causing edge cases.",
          th: "ทั้งการคำนวณวันที่ การเรียงลำดับ และเอกสารทางการต้องใช้ พ.ศ. ให้สม่ำเสมอ ถ้าแปะแก้แค่ตอน render จะเจอ edge case ไม่จบสิ้น",
        },
      },
    ],
    signal: {
      en: "Government-grade workflows: signatures, approvals, and audit trails.",
      th: "Workflow ระดับราชการ ทั้งลายเซ็น การอนุมัติ และ audit trail",
    },
  },
  {
    index: "004",
    slug: "polygon-map-tool",
    kind: "project",
    title: {
      en: "Vue 3 Polygon Mapping Tool",
      th: "เครื่องมือวาด Polygon บนแผนที่",
    },
    org: "Personal project",
    role: { en: "Solo Developer", th: "ทำเองทั้งหมด" },
    period: "2024",
    image: "/work/map-tools-drawning.png",
    summary: {
      en: "A map tool for drawing, editing, and managing polygons on both 2D and 3D maps — Leaflet for 2D, Cesium for 3D, GeoJSON export, no backend needed.",
      th: "เครื่องมือวาด แก้ไข และจัดการ polygon ได้ทั้งบนแผนที่ 2D และ 3D ใช้ Leaflet สำหรับ 2D และ Cesium สำหรับ 3D export เป็น GeoJSON ได้ โดยไม่ต้องมี backend เลย",
    },
    problem: {
      en: "Drawing area boundaries on a map usually needs heavyweight GIS software. I wanted something that runs in a browser tab and still exports standard GeoJSON.",
      th: "ปกติการวาดขอบเขตพื้นที่บนแผนที่ต้องใช้โปรแกรม GIS ตัวใหญ่ ผมอยากได้อะไรที่เปิดในแท็บเบราว์เซอร์ได้เลย แต่ยัง export GeoJSON มาตรฐานได้",
    },
    built: [
      {
        en: "Polygon drawing and editing on 2D (Leaflet + OpenStreetMap) and 3D (Cesium)",
        th: "วาดและแก้ไข polygon ได้ทั้งแบบ 2D (Leaflet + OpenStreetMap) และ 3D (Cesium)",
      },
      {
        en: "Customizable polygon properties and multiple base map styles",
        th: "ปรับ property ของ polygon ได้ และเลือก base map ได้หลายสไตล์",
      },
      {
        en: "GeoJSON export and localStorage persistence — fully serverless",
        th: "Export เป็น GeoJSON และเก็บข้อมูลใน localStorage ไม่ต้องมีเซิร์ฟเวอร์",
      },
    ],
    stack: ["Vue 3", "Leaflet", "Cesium", "GeoJSON"],
    impact: [
      {
        en: "A working GIS utility with zero infrastructure cost",
        th: "ได้เครื่องมือ GIS ที่ใช้งานจริงโดยไม่มีค่า infrastructure เลย",
      },
    ],
    decisions: [
      {
        title: {
          en: "localStorage over a database",
          th: "ใช้ localStorage แทนฐานข้อมูล",
        },
        reason: {
          en: "The tool is single-user by nature. Skipping the backend made it free to host and instant to load.",
          th: "เครื่องมือนี้ใช้คนเดียวโดยธรรมชาติ การตัด backend ออกทำให้ host ฟรีและโหลดไวมาก",
        },
      },
    ],
    signal: {
      en: "2D + 3D GIS in the browser, no server required.",
      th: "GIS ทั้ง 2D และ 3D ในเบราว์เซอร์ โดยไม่ต้องมีเซิร์ฟเวอร์",
    },
    links: [
      { label: "Live demo", href: "https://zippy-marshmallow-995683.netlify.app/" },
    ],
  },
  {
    index: "005",
    slug: "ai-recruit",
    kind: "project",
    title: {
      en: "AI Recruit Platform",
      th: "แพลตฟอร์ม AI Recruit",
    },
    org: "Personal project",
    role: { en: "Solo Developer", th: "ทำเองทั้งหมด" },
    period: "2025",
    image: "/work/job-board-ai.png",
    summary: {
      en: "A full-stack recruitment platform — job posting, applicant tracking, candidate search, and secure resume uploads. Next.js 16 on the front, Rust (Axum) + PostgreSQL on the back, deployed with real CI/CD.",
      th: "แพลตฟอร์มสรรหาคนแบบ full-stack มีลงประกาศงาน ติดตามผู้สมัคร ค้นหา candidate และอัปโหลดเรซูเม่อย่างปลอดภัย หน้าบ้าน Next.js 16 หลังบ้าน Rust (Axum) + PostgreSQL พร้อม CI/CD จริงจัง",
    },
    problem: {
      en: "I used to work as a recruiter, so I knew the pain points firsthand — and wanted to test whether I could build the whole pipeline myself, including a backend in a new language.",
      th: "ผมเคยทำงานเป็น recruiter มาก่อน เลยรู้ pain point จริง ๆ และอยากพิสูจน์ว่าตัวเองสร้างทั้ง pipeline ได้คนเดียว รวมถึงเขียน backend ด้วยภาษาใหม่",
    },
    built: [
      {
        en: "Job posting, applicant management, and candidate search for both sides of the market",
        th: "ระบบลงประกาศงาน จัดการผู้สมัคร และค้นหา candidate ใช้ได้ทั้งฝั่งบริษัทและคนหางาน",
      },
      {
        en: "Secure resume uploads with pre-signed URLs to Amazon S3, delivered via CloudFront",
        th: "อัปโหลดเรซูเม่ปลอดภัยด้วย pre-signed URL ขึ้น Amazon S3 ส่งผ่าน CloudFront",
      },
      {
        en: "Rust (Axum) API with SQLx, PostgreSQL, Redis, and JWT/OAuth authentication",
        th: "API ด้วย Rust (Axum) ใช้ SQLx, PostgreSQL, Redis และ JWT/OAuth",
      },
      {
        en: "Docker Compose dev environment (MinIO, Mailhog) and CI/CD via GitHub Actions",
        th: "Dev environment ด้วย Docker Compose (MinIO, Mailhog) และ CI/CD ผ่าน GitHub Actions",
      },
    ],
    stack: [
      "Next.js 16",
      "React 19",
      "TypeScript",
      "Rust (Axum)",
      "PostgreSQL",
      "Redis",
      "AWS S3 / CloudFront",
      "Docker Compose",
      "GitHub Actions",
    ],
    impact: [
      {
        en: "Shipped a production-shaped system solo — web on Vercel, API on Railway",
        th: "ปล่อยระบบหน้าตาเหมือนของจริงได้คนเดียว เว็บอยู่ Vercel ส่วน API อยู่ Railway",
      },
      {
        en: "Learned Rust well enough to ship an authenticated, file-handling API with it",
        th: "เรียน Rust จนใช้ส่ง API จริงที่มี auth และจัดการไฟล์ได้",
      },
    ],
    decisions: [
      {
        title: {
          en: "Pre-signed URLs instead of proxying file uploads",
          th: "ใช้ pre-signed URL แทนการ proxy ไฟล์ผ่าน API",
        },
        reason: {
          en: "Resumes go straight from the browser to S3 — the API stays small, fast, and never holds file bytes in memory.",
          th: "เรซูเม่วิ่งจากเบราว์เซอร์ตรงเข้า S3 เลย ทำให้ API เบา เร็ว และไม่ต้องถือไฟล์ไว้ในแรม",
        },
      },
    ],
    signal: {
      en: "Domain knowledge from recruiting + a new backend language, shipped end-to-end.",
      th: "เอาความรู้จากงาน recruiter เดิมมารวมกับภาษา backend ใหม่ แล้วส่งงานจบครบวงจร",
    },
    links: [
      { label: "Live demo", href: "https://job-board-ai-azure.vercel.app/" },
    ],
  },
  {
    index: "006",
    slug: "pos-system",
    kind: "project",
    title: {
      en: "POS Cashier System",
      th: "ระบบ POS แคชเชียร์",
    },
    org: "Personal project",
    role: { en: "Solo Developer", th: "ทำเองทั้งหมด" },
    period: "2024",
    image: "/work/POS-Cashier.png",
    credentials: "Login: 1111",
    summary: {
      en: "A point-of-sale system that runs both in the browser and as a desktop app — same codebase, Next.js 14 plus Electron. Login, product management, and sales flow included.",
      th: "ระบบขายหน้าร้านที่รันได้ทั้งบนเบราว์เซอร์และเป็นแอป desktop จาก codebase เดียวกัน ใช้ Next.js 14 คู่กับ Electron มีล็อกอิน จัดการสินค้า และ flow การขายครบ",
    },
    problem: {
      en: "Small shops want one tool that works at the counter (desktop) and in the back office (browser) without buying two systems.",
      th: "ร้านเล็ก ๆ อยากได้เครื่องมือเดียวที่ใช้ได้ทั้งหน้าเคาน์เตอร์ (desktop) และหลังร้าน (เบราว์เซอร์) โดยไม่ต้องซื้อสองระบบ",
    },
    built: [
      {
        en: "Single Next.js 14 + TypeScript codebase shipped as web and Electron desktop app",
        th: "Codebase เดียว Next.js 14 + TypeScript ส่งออกได้ทั้งเว็บและแอป desktop ผ่าน Electron",
      },
      {
        en: "Login and role-based access for cashiers",
        th: "ระบบล็อกอินและสิทธิ์การใช้งานสำหรับแคชเชียร์",
      },
      {
        en: "Product and sales management screens",
        th: "หน้าจัดการสินค้าและการขาย",
      },
    ],
    stack: ["Next.js 14", "TypeScript", "Tailwind CSS", "Electron"],
    impact: [
      {
        en: "Proved one codebase can serve two runtimes without forking the UI",
        th: "พิสูจน์ว่า codebase เดียวรองรับสองแพลตฟอร์มได้โดยไม่ต้องแยก UI",
      },
    ],
    decisions: [
      {
        title: {
          en: "Web-first, desktop-wrapped",
          th: "ทำเว็บให้ดีก่อน แล้วค่อยห่อเป็น desktop",
        },
        reason: {
          en: "Keeping all business logic in the web layer means Electron is just packaging — nothing to maintain twice.",
          th: "เก็บ business logic ไว้ฝั่งเว็บทั้งหมด ทำให้ Electron เป็นแค่เปลือกห่อ ไม่ต้องดูแลของซ้ำสองที่",
        },
      },
    ],
    signal: {
      en: "One codebase, two platforms — browser and desktop.",
      th: "Codebase เดียว ใช้ได้สองแพลตฟอร์ม ทั้งเบราว์เซอร์และ desktop",
    },
    links: [{ label: "Live demo", href: "https://cozy-naiad-830c4d.netlify.app" }],
  },
  {
    index: "007",
    slug: "neatly-hotel",
    kind: "project",
    title: {
      en: "Neatly Hotel Booking",
      th: "Neatly Hotel จองโรงแรม",
    },
    org: "Personal project",
    role: { en: "Full-stack Developer", th: "นักพัฒนา Full-stack" },
    period: "2024",
    image: "/work/neatly-hotel-preview.png",
    credentials: "username: admin123 · password: 123456",
    summary: {
      en: "A hotel booking website where guests browse rooms, view hotel info, and book — with an admin side for managing rooms. Built with Next.js, Prisma, and Supabase.",
      th: "เว็บจองโรงแรมที่ลูกค้าเลือกห้อง ดูข้อมูลโรงแรม และจองได้ พร้อมฝั่ง admin ไว้จัดการห้อง สร้างด้วย Next.js, Prisma และ Supabase",
    },
    problem: {
      en: "A booking site has two very different users — guests who just want to book fast, and admins who manage inventory. Both needed a clean flow on top of the same data.",
      th: "เว็บจองมีผู้ใช้สองแบบที่ต่างกันมาก ลูกค้าที่อยากจองเร็ว ๆ กับ admin ที่ต้องจัดการห้อง ทั้งคู่ต้องมี flow ที่สะอาดบนข้อมูลชุดเดียวกัน",
    },
    built: [
      {
        en: "Room browsing, hotel info pages, and a booking flow for guests",
        th: "หน้าเลือกห้อง ข้อมูลโรงแรม และ flow การจองสำหรับลูกค้า",
      },
      {
        en: "Admin dashboard for managing rooms and bookings",
        th: "Dashboard ฝั่ง admin ไว้จัดการห้องและการจอง",
      },
      {
        en: "PostgreSQL data modeled through Prisma on Supabase",
        th: "ออกแบบข้อมูล PostgreSQL ผ่าน Prisma บน Supabase",
      },
    ],
    stack: ["Next.js", "Tailwind CSS", "Prisma", "Supabase", "PostgreSQL"],
    impact: [
      {
        en: "A complete two-sided booking product from data model to UI",
        th: "ได้ผลิตภัณฑ์จองสองฝั่งครบ ตั้งแต่ data model จนถึง UI",
      },
    ],
    decisions: [
      {
        title: {
          en: "Model rooms and bookings before building screens",
          th: "ออกแบบข้อมูลห้องและการจองก่อนทำหน้าจอ",
        },
        reason: {
          en: "Getting the relationships right in Prisma first meant the guest and admin views could share the same queries cleanly.",
          th: "จัดความสัมพันธ์ใน Prisma ให้ถูกก่อน ทำให้หน้าลูกค้ากับ admin ใช้ query ร่วมกันได้อย่างสะอาด",
        },
      },
    ],
    signal: {
      en: "Two-sided booking platform with a real admin workflow.",
      th: "แพลตฟอร์มจองสองฝั่ง พร้อม workflow ฝั่ง admin จริง",
    },
    links: [
      {
        label: "Live demo",
        href: "https://grand-final-project-neatly-hotel-teal.vercel.app/",
      },
    ],
  },
  {
    index: "008",
    slug: "taxi-booking",
    kind: "project",
    title: {
      en: "Taxi Booking App",
      th: "แอปเรียกแท็กซี่",
    },
    org: "Personal project",
    role: { en: "Solo Developer", th: "ทำเองทั้งหมด" },
    period: "2024",
    image: "/work/taxi.png",
    summary: {
      en: "A taxi booking app with an interactive map and real-time booking features, built with Next.js 14, TypeScript, and Mapbox.",
      th: "แอปเรียกแท็กซี่ที่มีแผนที่ interactive และฟีเจอร์จองแบบเรียลไทม์ สร้างด้วย Next.js 14, TypeScript และ Mapbox",
    },
    problem: {
      en: "A ride-booking UX lives or dies on the map — picking pickup/drop-off has to feel instant and obvious.",
      th: "UX ของแอปเรียกรถอยู่ที่แผนที่เป็นหลัก การเลือกจุดรับ-ส่งต้องรู้สึกไวและเข้าใจง่ายทันที",
    },
    built: [
      {
        en: "Interactive Mapbox map for choosing pickup and drop-off",
        th: "แผนที่ Mapbox แบบ interactive ไว้เลือกจุดรับและจุดส่ง",
      },
      {
        en: "Real-time booking flow on Next.js 14 + TypeScript",
        th: "Flow การจองแบบเรียลไทม์บน Next.js 14 + TypeScript",
      },
    ],
    stack: ["Next.js 14", "TypeScript", "Tailwind CSS", "Mapbox"],
    impact: [
      {
        en: "A map-first booking experience that feels responsive",
        th: "ประสบการณ์จองที่เอาแผนที่นำ และรู้สึกตอบสนองไว",
      },
    ],
    decisions: [
      {
        title: {
          en: "Mapbox over a generic map library",
          th: "เลือก Mapbox แทน map library ทั่วไป",
        },
        reason: {
          en: "Smooth pan/zoom and custom markers matter more than anything else in a booking flow.",
          th: "การ pan/zoom ที่ลื่นและ marker ที่ปรับเองได้สำคัญที่สุดใน flow การจอง",
        },
      },
    ],
    signal: {
      en: "Map-first, real-time booking UX.",
      th: "UX การจองแบบเรียลไทม์ที่เอาแผนที่นำ",
    },
    links: [
      { label: "Live demo", href: "https://taxi-booking-nextjs-nu.vercel.app/" },
    ],
  },
  {
    index: "009",
    slug: "x-clone",
    kind: "project",
    title: {
      en: "X (Twitter) Clone",
      th: "X (Twitter) Clone",
    },
    org: "Personal project",
    role: { en: "Full-stack Developer", th: "นักพัฒนา Full-stack" },
    period: "2024",
    image: "/work/x-clone.png",
    summary: {
      en: "A full-stack social media clone with authentication, image uploads, and real-time interactions, built on Next.js.",
      th: "โซเชียลมีเดียแบบ full-stack มีระบบล็อกอิน อัปโหลดรูป และ interaction แบบเรียลไทม์ สร้างบน Next.js",
    },
    problem: {
      en: "I wanted to prove I could put the hard full-stack pieces together — auth, file handling, and live updates — in one app.",
      th: "ผมอยากพิสูจน์ว่าประกอบชิ้นส่วน full-stack ที่ยาก ๆ ทั้ง auth จัดการไฟล์ และอัปเดตสด เข้าด้วยกันในแอปเดียวได้",
    },
    built: [
      {
        en: "Authentication and user sessions",
        th: "ระบบล็อกอินและ session ผู้ใช้",
      },
      {
        en: "Image upload and handling",
        th: "อัปโหลดและจัดการรูปภาพ",
      },
      {
        en: "Real-time post and interaction updates",
        th: "อัปเดตโพสต์และ interaction แบบเรียลไทม์",
      },
    ],
    stack: ["Next.js", "Authentication", "Image Upload", "Real-time"],
    impact: [
      {
        en: "Demonstrated end-to-end full-stack capability in one product",
        th: "โชว์ความสามารถ full-stack ครบวงจรในผลิตภัณฑ์เดียว",
      },
    ],
    decisions: [
      {
        title: {
          en: "Build the hard parts, not just the feed",
          th: "ทำส่วนที่ยาก ไม่ใช่แค่หน้า feed",
        },
        reason: {
          en: "Auth and real-time are where social apps actually get tricky, so that's where I spent the effort.",
          th: "auth กับ real-time คือจุดที่แอปโซเชียลยากจริง ผมเลยทุ่มแรงไปตรงนั้น",
        },
      },
    ],
    signal: {
      en: "Auth, uploads, and real-time in one full-stack build.",
      th: "auth อัปโหลด และ real-time ในงาน full-stack เดียว",
    },
    links: [{ label: "Live demo", href: "https://x-next-two.vercel.app/" }],
  },
  {
    index: "010",
    slug: "todo-list",
    kind: "project",
    title: {
      en: "Todo List App",
      th: "แอป Todo List",
    },
    org: "Personal project",
    role: { en: "Solo Developer", th: "ทำเองทั้งหมด" },
    period: "2024",
    image: "/work/todoList.png",
    summary: {
      en: "A task management app with full create/update/delete, built on Next.js, Prisma, and MongoDB.",
      th: "แอปจัดการงานที่สร้าง/แก้ไข/ลบ ได้ครบ สร้างบน Next.js, Prisma และ MongoDB",
    },
    problem: {
      en: "A clean CRUD app is the best way to get a data layer right end-to-end — so I used a todo list to practice Prisma on MongoDB.",
      th: "แอป CRUD ที่สะอาดคือวิธีที่ดีที่สุดในการทำ data layer ให้ครบวงจร ผมเลยใช้ todo list ฝึก Prisma บน MongoDB",
    },
    built: [
      {
        en: "Create, update, and delete tasks with persistence",
        th: "สร้าง แก้ไข และลบงาน พร้อมบันทึกข้อมูล",
      },
      {
        en: "Prisma schema on MongoDB",
        th: "Prisma schema บน MongoDB",
      },
    ],
    stack: ["Next.js", "Tailwind CSS", "Prisma", "MongoDB"],
    impact: [
      {
        en: "A tidy reference for CRUD + Prisma + a document database",
        th: "ตัวอย่างที่เรียบร้อยของ CRUD + Prisma + document database",
      },
    ],
    decisions: [
      {
        title: {
          en: "Prisma on MongoDB to learn the document model",
          th: "ใช้ Prisma บน MongoDB เพื่อเรียนรู้ document model",
        },
        reason: {
          en: "I wanted to see how Prisma's typed queries map onto a non-relational store.",
          th: "ผมอยากดูว่า query แบบมี type ของ Prisma map ลงบน store ที่ไม่ใช่ relational ยังไง",
        },
      },
    ],
    signal: {
      en: "Clean CRUD with a typed data layer.",
      th: "CRUD ที่สะอาดพร้อม data layer ที่มี type",
    },
    links: [{ label: "Live demo", href: "https://todo-list-zeta-blue.vercel.app/" }],
  },
  {
    index: "011",
    slug: "google-clone",
    kind: "project",
    title: {
      en: "Google Search Clone",
      th: "Google Search Clone",
    },
    org: "Personal project",
    role: { en: "Solo Developer", th: "ทำเองทั้งหมด" },
    period: "2024",
    image: "/work/GoogleSearch.png",
    summary: {
      en: "A Google Search clone for web and image search, powered by the Google API and built with Next.js.",
      th: "Google Search clone ที่ค้นเว็บและรูปได้ ใช้ Google API และสร้างด้วย Next.js",
    },
    problem: {
      en: "I wanted to practice working with a real external API and rendering both web and image result layouts cleanly.",
      th: "ผมอยากฝึกทำงานกับ API ภายนอกจริง และ render ผลลัพธ์ทั้งแบบเว็บและแบบรูปให้สะอาด",
    },
    built: [
      {
        en: "Web and image search backed by the Google API",
        th: "ค้นหาเว็บและรูปด้วย Google API",
      },
      {
        en: "Result layouts with pagination",
        th: "หน้าแสดงผลลัพธ์พร้อม pagination",
      },
    ],
    stack: ["Next.js", "Tailwind CSS", "Google API"],
    impact: [
      {
        en: "Hands-on practice integrating a real third-party search API",
        th: "ได้ฝึกต่อ API ค้นหาของบริษัทอื่นจริง ๆ",
      },
    ],
    decisions: [
      {
        title: {
          en: "Keep search state in the URL",
          th: "เก็บ state การค้นหาไว้ใน URL",
        },
        reason: {
          en: "Shareable, refresh-safe result pages come for free when the query lives in the URL.",
          th: "หน้าแชร์ได้และ refresh ไม่หลุด ได้มาฟรี ๆ เมื่อเก็บ query ไว้ใน URL",
        },
      },
    ],
    signal: {
      en: "Real external API, clean result rendering.",
      th: "ต่อ API ภายนอกจริง render ผลลัพธ์สะอาด",
    },
    links: [{ label: "Live demo", href: "https://google-next-pied-mu.vercel.app/" }],
  },
  {
    index: "012",
    slug: "price-calculator",
    kind: "project",
    title: {
      en: "Product Price Calculator",
      th: "เครื่องคิดราคาสินค้า",
    },
    org: "Personal project",
    role: { en: "Solo Developer", th: "ทำเองทั้งหมด" },
    period: "2023",
    image: "/work/product-calculator-preview.png",
    summary: {
      en: "A product price calculator built with vanilla HTML, CSS, and JavaScript — a simple, effective utility.",
      th: "เครื่องคิดราคาสินค้าที่สร้างด้วย HTML, CSS, JavaScript ล้วน ๆ เครื่องมือเรียบ ๆ ที่ใช้ได้จริง",
    },
    problem: {
      en: "Early on I wanted to nail the fundamentals — DOM, events, and math — without a framework getting in the way.",
      th: "ช่วงแรก ๆ ผมอยากแม่นพื้นฐาน ทั้ง DOM, event และการคำนวณ โดยไม่มี framework มาขวาง",
    },
    built: [
      {
        en: "Price calculation logic in plain JavaScript",
        th: "ตรรกะการคิดราคาด้วย JavaScript ล้วน",
      },
      {
        en: "Responsive layout with hand-written CSS",
        th: "Layout แบบ responsive ด้วย CSS ที่เขียนเอง",
      },
    ],
    stack: ["HTML5", "CSS3", "JavaScript"],
    impact: [
      {
        en: "Solid fundamentals before reaching for frameworks",
        th: "พื้นฐานแน่นก่อนจะไปจับ framework",
      },
    ],
    decisions: [
      {
        title: {
          en: "No framework on purpose",
          th: "ตั้งใจไม่ใช้ framework",
        },
        reason: {
          en: "For a tiny utility, vanilla JS is faster to ship and forces you to understand what's really happening.",
          th: "สำหรับเครื่องมือเล็ก ๆ vanilla JS ส่งงานได้เร็วกว่า และบังคับให้เข้าใจว่าจริง ๆ มันทำงานยังไง",
        },
      },
    ],
    signal: {
      en: "Fundamentals-first, framework-free utility.",
      th: "เครื่องมือที่เน้นพื้นฐาน ไม่พึ่ง framework",
    },
    links: [
      {
        label: "Live demo",
        href: "https://product-price-calculator-chi.vercel.app/",
      },
    ],
  },
];

export function getCase(slug: string): ResumeCase | undefined {
  return cases.find((c) => c.slug === slug);
}
