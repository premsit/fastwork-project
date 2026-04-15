export const siteContent = {
  navigation: {
    logo: "DevFreelance",
    links: [
      { label: "Home", href: "#hero" },
      { label: "Skills", href: "#skills" },
      { label: "Projects", href: "#projects" },
      { label: "Contact", href: "#contact" },
    ],
    cta: "Hire Me",
  },
  hero: {
    badge: "Available for new projects",
    title: "Full-stack Developer",
    subtitle: "Crafting Digital Excellence",
    description: "ช่วยธุรกิจของคุณเติบโตด้วยซอฟต์แวร์คุณภาพสูง ทันสมัย และปรับแต่งได้ตามต้องการ เชี่ยวชาญ Next.js, TypeScript และระบบ Cloud Scalable",
    primaryCta: "ดูผลงานของผม",
    secondaryCta: "คุยรายละเอียดงาน",
  },
  skills: {
    title: "My Tech Stack",
    description: "เครื่องมือและเทคโนโลยีที่ผมเลือกใช้เพื่อให้มั่นใจว่าโปรเจกต์ของคุณจะรวดเร็ว ปลอดภัย และขยายตัวได้",
    categories: [
      {
        title: "Frontend Dev",
        subtitle: "Modern & Reactive UIs",
        icon: "Globe",
        items: ["React", "Next.js", "Tailwind CSS", "TypeScript", "Framer Motion"],
      },
      {
        title: "Backend & API",
        subtitle: "Robust & Scalable Systems",
        icon: "Cpu",
        items: ["Node.js", "PostgreSQL", "Prisma", "GraphQL", "Firebase"],
      },
      {
        title: "Mobile & DevOps",
        subtitle: "Cross-platform Solutions",
        icon: "Code2",
        items: ["React Native", "Docker", "Vercel", "CI/CD", "Git"],
      },
    ],
  },
  contact: {
    title: "เริ่มโปรเจกต์ของคุณวันนี้",
    description: "ยินดีให้คำปรึกษาฟรี! ไม่ว่าจะเป็นโปรเจกต์ใหม่ หรือพัฒนาต่อยอดจากเดิม",
    email: "contact@devfreelance.com",
    line: "@devfreelance",
    form: {
      nameLabel: "ชื่อของคุณ",
      emailLabel: "อีเมล",
      subjectLabel: "หัวข้อ",
      messageLabel: "รายละเอียดโปรเจกต์",
      buttonText: "ส่งข้อความ",
    },
  },
  footer: {
    text: "DevFreelance. Built with Next.js & Tailwind CSS.",
  },
};
