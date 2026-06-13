import type { Bi } from "./types";

export type Interest = {
  title: Bi;
  image: string;
  description: Bi;
};

// Restored from the original resume, made bilingual.
export const interests: Interest[] = [
  {
    title: { en: "Gaming", th: "เกม" },
    image: "/about/Dota2.1.jpg",
    description: {
      en: "I really enjoy gaming, especially Dota 2 — it's like a brain workout. It makes me think fast and work well with others, just like coding. The complex play and teamwork have sharpened my planning and problem-solving, which matter a lot in my tech projects.",
      th: "ผมชอบเล่นเกมมาก โดยเฉพาะ Dota 2 มันเหมือนการออกกำลังสมอง ทำให้คิดเร็วและทำงานเป็นทีมได้ดี เหมือนตอนเขียนโค้ด การเล่นที่ซับซ้อนและการทำงานเป็นทีมช่วยพัฒนาการวางแผนและแก้ปัญหาของผม ซึ่งสำคัญมากในงานเทค",
    },
  },
  {
    title: { en: "Music", th: "ดนตรี" },
    image: "/about/bass-guitar.jpg",
    description: {
      en: "Music is a big part of my day, both while working and chilling out. It helps me concentrate and get more creative with my code. I also play the bass to relax and express myself differently. Mixing the structure of coding with the creativity of music helps me in every part of life.",
      th: "ดนตรีเป็นส่วนสำคัญในแต่ละวันของผม ทั้งตอนทำงานและตอนพักผ่อน มันช่วยให้มีสมาธิและสร้างสรรค์มากขึ้นในการเขียนโค้ด ผมเล่นเบสเพื่อผ่อนคลายและแสดงออกในแบบที่ต่างจากการโค้ด การผสมความเป็นระบบของการเขียนโค้ดกับความสร้างสรรค์ของดนตรีช่วยผมได้ในทุกด้านของชีวิต",
    },
  },
  {
    title: { en: "Sports", th: "กีฬา" },
    image: "/about/MuayThai.jpg",
    description: {
      en: "Sports are my go-to break from sitting at a computer. I love basketball and tennis because they're fun and keep me active. I also enjoy watching boxing and Muay Thai to learn about discipline and strategy. They remind me to keep improving and stay competitive, just like in my work.",
      th: "กีฬาคือการพักจากการนั่งหน้าคอมของผม ผมชอบบาสเก็ตบอลและเทนนิสเพราะสนุกและได้ขยับตัว และชอบดูมวยสากลกับมวยไทยเพื่อเรียนรู้เรื่องวินัยและกลยุทธ์ กีฬาเตือนใจให้ผมพัฒนาตัวเองและมีใจสู้อยู่เสมอ เหมือนกับในงาน",
    },
  },
  {
    title: { en: "Tech & Travel", th: "เทคโนโลยีและการเดินทาง" },
    image: "/about/Travel.jpg",
    description: {
      en: "I'm always excited about the newest tech and love seeing how it can solve real problems. Traveling is another passion — it opens my eyes to different ways of life and new ideas. Combining tech and travel keeps me inspired to build technology that understands and improves people's lives.",
      th: "ผมตื่นเต้นกับเทคโนโลยีใหม่ ๆ เสมอ และชอบดูว่ามันแก้ปัญหาจริงได้ยังไง การเดินทางก็เป็นอีกสิ่งที่ผมหลงใหล เพราะเปิดมุมมองชีวิตและไอเดียใหม่ ๆ การผสมเทคโนโลยีกับการเดินทางทำให้ผมมีแรงบันดาลใจสร้างเทคโนโลยีที่เข้าใจและทำให้ชีวิตคนดีขึ้น",
    },
  },
];
