import type { Bi } from "./types";

export type ExperienceProject = {
  name: string;
  highlights: Bi[];
};

export type ExperienceJob = {
  role: Bi;
  company: string;
  period: string;
  location?: Bi;
  projects: ExperienceProject[];
};

// Full career history, restored from the original resume and made bilingual.
export const experience: ExperienceJob[] = [
  {
    role: { en: "Full Stack Developer", th: "นักพัฒนา Full Stack" },
    company: "Betimes Solutions",
    period: "Jun 2025 – Present",
    projects: [
      {
        name: "Mail Merge API",
        highlights: [
          {
            en: "Built a Mail Merge API with .NET 8 that turns JSON data into Word documents automatically",
            th: "สร้าง Mail Merge API ด้วย .NET 8 ที่แปลงข้อมูล JSON เป็นเอกสาร Word ให้อัตโนมัติ",
          },
          {
            en: "Created a flexible config system so templates can be customized without code changes",
            th: "ทำระบบ config ที่ยืดหยุ่น ปรับ template ได้โดยไม่ต้องแก้โค้ด",
          },
          {
            en: "Added repeating sections, HTML content, and image embedding into documents",
            th: "เพิ่มฟีเจอร์ section ซ้ำ เนื้อหา HTML และฝังรูปลงในเอกสาร",
          },
          {
            en: "Built export tools for XML, CSV, Excel, and JSON — whatever format the client needs",
            th: "ทำเครื่องมือ export เป็น XML, CSV, Excel และ JSON ตามที่ลูกค้าต้องการ",
          },
          {
            en: "Made it handle large documents smoothly without eating up memory",
            th: "ทำให้รองรับเอกสารขนาดใหญ่ได้ลื่น ๆ โดยไม่กินแรม",
          },
          {
            en: "Set up Docker containers and automated deployment scripts for easy releases",
            th: "ตั้งค่า Docker และสคริปต์ deploy อัตโนมัติ ให้ปล่อยงานได้ง่าย",
          },
          {
            en: "Created clean API endpoints with full Swagger docs so other devs can integrate easily",
            th: "ทำ API endpoint ที่สะอาดพร้อม Swagger docs ครบ ให้ dev คนอื่นต่อได้ง่าย",
          },
        ],
      },
      {
        name: "ERP Audit Management System",
        highlights: [
          {
            en: "Working on a Government Audit System using Angular 16 and .NET 6",
            th: "ทำระบบตรวจสอบภาครัฐด้วย Angular 16 และ .NET 6",
          },
          {
            en: "Built a document engine that generates official reports with digital signatures",
            th: "สร้าง document engine ที่ออกรายงานทางการพร้อมลายเซ็นดิจิทัล",
          },
          {
            en: "Set up approval workflows where auditors and directors can review and sign off",
            th: "ทำ workflow อนุมัติ ให้ผู้ตรวจสอบและผู้อำนวยการรีวิวและเซ็นได้",
          },
          {
            en: "Created interactive dashboards for tracking audits in real-time",
            th: "ทำ dashboard แบบ interactive ติดตามงานตรวจสอบแบบเรียลไทม์",
          },
          {
            en: "Optimized slow database queries to make the app faster",
            th: "จูน query ฐานข้อมูลที่ช้า ให้แอปเร็วขึ้น",
          },
          {
            en: "Fixed date formatting to work with the Thai Buddhist calendar (trickier than expected!)",
            th: "แก้การจัดรูปแบบวันที่ให้ใช้กับปฏิทินพุทธศักราช (ยากกว่าที่คิด!)",
          },
          {
            en: "Squashed nasty bugs where documents failed when multiple users edited at once",
            th: "ไล่แก้บั๊กที่เอกสารพังเวลาหลายคนแก้พร้อมกัน",
          },
          {
            en: "Implemented secure login with OAuth2 and role-based permissions",
            th: "ทำระบบล็อกอินที่ปลอดภัยด้วย OAuth2 และสิทธิ์ตามบทบาท",
          },
        ],
      },
    ],
  },
  {
    role: { en: "Full Stack Developer", th: "นักพัฒนา Full Stack" },
    company: "TDM Thai Digital Map",
    period: "Jun 2024 – Jun 2025",
    projects: [
      {
        name: "Bangkok Fire & Rescue GIS System",
        highlights: [
          {
            en: "Built and maintained a map-based system for the Bangkok Fire Department using Vue.js and Node.js",
            th: "สร้างและดูแลระบบบนแผนที่ให้สำนักดับเพลิงกรุงเทพฯ ด้วย Vue.js และ Node.js",
          },
          {
            en: "Added interactive maps with Leaflet.js so dispatchers can see incidents in real-time",
            th: "เพิ่มแผนที่ interactive ด้วย Leaflet.js ให้เจ้าหน้าที่เห็นจุดเหตุแบบเรียลไทม์",
          },
          {
            en: "Made map queries faster by optimizing how we store and fetch location data",
            th: "ทำให้ query แผนที่เร็วขึ้น โดยปรับวิธีเก็บและดึงข้อมูลพิกัด",
          },
          {
            en: "Built features to track emergency vehicles and show them on the map live",
            th: "ทำฟีเจอร์ติดตามรถฉุกเฉินและแสดงบนแผนที่แบบสด",
          },
          {
            en: "Created APIs to handle all the map and location data",
            th: "สร้าง API จัดการข้อมูลแผนที่และพิกัดทั้งหมด",
          },
          {
            en: "Connected with external mapping services and kept everything well-documented",
            th: "เชื่อมต่อกับบริการแผนที่ภายนอก และทำ docs ไว้ครบ",
          },
          {
            en: "Kept test coverage at 95% to make sure nothing breaks",
            th: "รักษา test coverage ที่ 95% เพื่อให้มั่นใจว่าไม่มีอะไรพัง",
          },
        ],
      },
    ],
  },
  {
    role: { en: "Developer Trainee", th: "นักพัฒนาฝึกหัด" },
    company: "TechUp Bangkok",
    period: "Nov 2023 – Mar 2024",
    projects: [
      {
        name: "Full Stack Training Program",
        highlights: [
          {
            en: "Learned to build web apps with React, Vue, and other modern frameworks",
            th: "เรียนสร้างเว็บแอปด้วย React, Vue และ framework สมัยใหม่อื่น ๆ",
          },
          {
            en: "Got hands-on with responsive design using Tailwind CSS",
            th: "ฝึกทำ responsive design ด้วย Tailwind CSS",
          },
          {
            en: "Built login systems with proper security (auth tokens, password hashing, etc.)",
            th: "ทำระบบล็อกอินที่ปลอดภัย (auth token, hash รหัสผ่าน ฯลฯ)",
          },
          {
            en: "Worked on microservices projects and learned how to document code properly",
            th: "ทำโปรเจกต์ microservices และเรียนรู้การเขียน docs ให้ดี",
          },
        ],
      },
    ],
  },
  {
    role: { en: "Recruitment Officer", th: "เจ้าหน้าที่สรรหาบุคลากร" },
    company: "Pantheon Inc · Full-time",
    period: "Jul 2022 – Jun 2024",
    location: {
      en: "Bangkok, Thailand",
      th: "กรุงเทพฯ ประเทศไทย",
    },
    projects: [
      {
        name: "Recruitment Operations",
        highlights: [
          {
            en: "Received and reviewed applications, managed interviews, and shortlisted candidates",
            th: "รับและคัดกรองใบสมัคร จัดการสัมภาษณ์ และทำ shortlist ผู้สมัคร",
          },
          {
            en: "Built relationships with clients",
            th: "สร้างความสัมพันธ์กับลูกค้า",
          },
          {
            en: "Used social media to advertise positions and attract candidates",
            th: "ใช้โซเชียลมีเดียประกาศตำแหน่งและดึงดูดผู้สมัคร",
          },
          {
            en: "Headhunting — identifying and approaching suitable candidates already in work",
            th: "Headhunting — หาและทาบทามผู้สมัครที่เหมาะสมซึ่งมีงานทำอยู่แล้ว",
          },
          {
            en: "Used candidate databases to find the right person for each vacancy",
            th: "ใช้ฐานข้อมูลผู้สมัครหาคนที่ใช่สำหรับแต่ละตำแหน่ง",
          },
        ],
      },
    ],
  },
  {
    role: { en: "Guest Service Agent", th: "พนักงานบริการลูกค้า" },
    company: "Maleewana Hotel & Resort",
    period: "Feb 2022 – Jun 2022",
    projects: [
      {
        name: "Hospitality Operations",
        highlights: [
          {
            en: "Worked in customer service — this taught me to think from the user's perspective, which helps a lot in building better software!",
            th: "ทำงานบริการลูกค้า — งานนี้สอนให้คิดจากมุมของผู้ใช้ ซึ่งช่วยเรื่องการสร้างซอฟต์แวร์ที่ดีขึ้นมาก!",
          },
        ],
      },
    ],
  },
];
