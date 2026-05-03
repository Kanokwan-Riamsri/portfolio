"use client";

import { useEffect, useState } from "react";
import { FaGithub } from "react-icons/fa";
import {
  Menu,
  X,
  Sun,
  Moon,
  Mail,
  FileText,
  Code2,
  Server,
  Database,
  Brain,
  Wrench,
  Compass,
  Sparkles,
  GraduationCap,
  UserRound,
  BriefcaseBusiness,
  FolderCode,
  ExternalLink,
  Award,
  BadgeCheck,
  Rocket,
  Files,
  Eye,
  ShieldCheck,
  Plus,
  Minus,
  RotateCcw,
} from "lucide-react";

type Language = "en" | "th";
type ThemeMode = "dark" | "light";

type PreviewImage = {
  src: string;
  title: string;
  issuer: string;
};

const content = {
  en: {
    top: { languageButton: "TH" },
    menu: {
      about: "About",
      education: "Education",
      skills: "Skills",
      work: "Experience",
      projects: "Projects",
      certificates: "Certificates",
      documents: "Documents",
      contact: "Contact",
    },
    hero: {
      hello: "Hello, I’m",
      title: "Kanokwan Riamsri",
      subtitle:
        "I build practical web applications, dashboards, NLP systems, and user-centered digital products.",
      github: "GitHub",
      contact: "Contact",
    },
    about: {
      title: "About Me",
      p1: "I am a Computer Science student interested in frontend development, fullstack development, AI/NLP, data visualization, and UX/UI design.",
      p2: "I enjoy combining development, data, and user-centered design to create applications that are practical, usable, and helpful for real workflows.",
    },
    education: {
      title: "Education",
      degree: "Bachelor of Science in Computer Science",
      university:
        "Faculty of Science at Sriracha, Kasetsart University Sriracha Campus",
      period: "Jun 2022 – Mar 2026",
      graduation: "Expected Graduation: 2026",
      gpa: "GPA: 3.07",
    },
    skills: "Skills",
    work: "Work Experience",
    projects: "University Projects",
    certificates: "Certificates",
    documents: "Supporting Documents",
    role: "Role",
    contactTitle: "Contact",
    contactText:
      "I am open to junior frontend, fullstack, and web application developer opportunities.",
    buttons: {
      viewRealProjects: "View Real Projects",
      viewPdf: "View PDF",
      demo: "Demo",
      github: "GitHub",
      email: "Email",
      viewFull: "View Full Image",
      close: "Close",
      protected: "Preview protected",
      zoomIn: "Zoom in",
      zoomOut: "Zoom out",
      resetZoom: "Reset zoom",
    },
  },
  th: {
    top: { languageButton: "EN" },
    menu: {
      about: "แนะนำตัว",
      education: "การศึกษา",
      skills: "ทักษะ",
      work: "ประสบการณ์",
      projects: "โปรเจกต์",
      certificates: "ใบเกียรติบัตร",
      documents: "เอกสารรับรอง",
      contact: "ติดต่อ",
    },
    hero: {
      hello: "สวัสดีค่ะ ฉันคือ",
      title: "Kanokwan Riamsri",
      subtitle:
        "ฉันชอบพัฒนาเว็บแอปพลิเคชัน แดชบอร์ด ระบบ NLP และผลิตภัณฑ์ดิจิทัลที่ใช้งานได้จริงและเข้าใจผู้ใช้",
      github: "GitHub",
      contact: "ติดต่อ",
    },
    about: {
      title: "แนะนำตัว",
      p1: "ฉันเป็นนิสิตสาขาวิทยาการคอมพิวเตอร์ สนใจด้าน Frontend Development, Fullstack Development, AI/NLP, Data Visualization และ UX/UI Design",
      p2: "ฉันชอบผสมผสานการพัฒนาเว็บ ข้อมูล และการออกแบบที่ยึดผู้ใช้เป็นศูนย์กลาง เพื่อสร้างระบบที่ใช้งานได้จริง เข้าใจง่าย และช่วยปรับปรุง workflow ได้",
    },
    education: {
      title: "การศึกษา",
      degree: "วิทยาศาสตรบัณฑิต สาขาวิทยาการคอมพิวเตอร์",
      university:
        "คณะวิทยาศาสตร์ ศรีราชา มหาวิทยาลัยเกษตรศาสตร์ วิทยาเขตศรีราชา",
      period: "มิ.ย. 2022 – มี.ค. 2026",
      graduation: "คาดว่าจะสำเร็จการศึกษา: 2026",
      gpa: "เกรดเฉลี่ย: 3.07",
    },
    skills: "ทักษะ",
    work: "ประสบการณ์ทำงาน",
    projects: "โปรเจกต์มหาวิทยาลัย",
    certificates: "ใบเกียรติบัตร",
    documents: "เอกสารรับรอง",
    role: "บทบาท",
    contactTitle: "ช่องทางการติดต่อ",
    contactText:
      "เปิดรับโอกาสงาน Junior Frontend, Fullstack และ Web Application Developer",
    buttons: {
      viewRealProjects: "ดูโปรเจกต์จริงเพิ่มเติม",
      viewPdf: "ดู PDF",
      demo: "Demo",
      github: "GitHub",
      email: "Email",
      viewFull: "ดูรูปเต็ม",
      close: "ปิด",
      protected: "ป้องกันการบันทึกเบื้องต้น",
      zoomIn: "ซูมเข้า",
      zoomOut: "ซูมออก",
      resetZoom: "รีเซ็ตซูม",
    },
  },
};

const universityProjects = [
  {
    title: {
      en: "Service Providers Evaluation System (SPES)",
      th: "Service Providers Evaluation System (SPES)",
    },
    type: {
      en: "Fullstack Web Application",
      th: "เว็บแอปพลิเคชันแบบ Fullstack",
    },
    role: {
      en: "Fullstack Developer",
      th: "Fullstack Developer",
    },
    image: "/spes-preview.jpeg",
    description: {
      en: "A digital evaluation system for collecting anonymous feedback via QR Code, analyzing results, and visualizing insights through role-based dashboards.",
      th: "ระบบประเมินผลแบบดิจิทัลสำหรับเก็บความคิดเห็นแบบไม่ระบุตัวตนผ่าน QR Code วิเคราะห์ผลการประเมิน และแสดงข้อมูลผ่านแดชบอร์ดตามบทบาทผู้ใช้งาน",
    },
    highlights: {
      en: [
        "Implemented role-based access control for Admin, Teacher, and Student users",
        "Built QR Code-based anonymous evaluation flow",
        "Created dashboards for scores, trends, and sentiment insights",
        "Integrated sentiment analysis for feedback classification",
        "Enabled CSV export and real-time data visualization",
      ],
      th: [
        "พัฒนาระบบกำหนดสิทธิ์ตามบทบาทสำหรับ Admin, Teacher และ Student",
        "สร้างขั้นตอนการประเมินแบบไม่ระบุตัวตนผ่าน QR Code",
        "พัฒนาแดชบอร์ดแสดงคะแนน แนวโน้ม และผลวิเคราะห์ความคิดเห็น",
        "เชื่อมต่อระบบ Sentiment Analysis เพื่อจำแนกความคิดเห็น",
        "รองรับการแสดงผลแบบเรียลไทม์และส่งออกข้อมูลเป็น CSV",
      ],
    },
    tech: ["Next.js", "TypeScript", "Prisma", "PostgreSQL", "Vercel"],
    links: {
      demo: "https://spes-src-ku.vercel.app/login",
      github: "https://github.com/Kanokwan-Riamsri/spes",
    },
  },
  {
    title: {
      en: "Thai NLP Question Answering System",
      th: "ระบบถามตอบภาษาไทยด้วย NLP",
    },
    type: {
      en: "AI / NLP Application",
      th: "แอปพลิเคชัน AI / NLP",
    },
    role: {
      en: "NLP Developer",
      th: "NLP Developer",
    },
    image: "/nlp-preview.jpeg",
    description: {
      en: "A Thai question-answering system using semantic search with SentenceTransformers and FAISS to retrieve relevant answers from text data.",
      th: "ระบบถามตอบภาษาไทยที่ใช้ Semantic Search ร่วมกับ SentenceTransformers และ FAISS เพื่อค้นหาคำตอบที่เกี่ยวข้องจากข้อมูลข้อความ",
    },
    highlights: {
      en: [
        "Built semantic search pipeline using vector embeddings",
        "Used FAISS for fast similarity search",
        "Fine-tuned embedding model for Thai language understanding",
        "Deployed interactive demo on Hugging Face Spaces",
      ],
      th: [
        "พัฒนา pipeline สำหรับ Semantic Search ด้วย vector embeddings",
        "ใช้ FAISS เพื่อค้นหาข้อความที่ใกล้เคียงได้อย่างรวดเร็ว",
        "Fine-tune embedding model เพื่อรองรับความเข้าใจภาษาไทย",
        "Deploy demo แบบโต้ตอบบน Hugging Face Spaces",
      ],
    },
    tech: ["Python", "SentenceTransformers", "FAISS", "Gradio", "Hugging Face"],
    links: {
      demo: "https://huggingface.co/spaces/kanokwan-riamsri/thai-nlp-qa",
      github: "https://github.com/Kanokwan-Riamsri/NLP-Project",
    },
  },
  {
    title: {
      en: "Data Analysis Dashboard",
      th: "แดชบอร์ดวิเคราะห์ข้อมูล",
    },
    type: {
      en: "Power BI + DAX",
      th: "Power BI + DAX",
    },
    role: {
      en: "Dashboard Designer",
      th: "Dashboard Designer",
    },
    image: "/powerbi-preview.png",
    description: {
      en: "An interactive dashboard for analyzing KPIs, trends, and business insights using Power BI and DAX calculations.",
      th: "แดชบอร์ดแบบโต้ตอบสำหรับวิเคราะห์ KPI แนวโน้ม และ insight ทางธุรกิจ โดยใช้ Power BI และการคำนวณด้วย DAX",
    },
    highlights: {
      en: [
        "Created interactive dashboard pages",
        "Used DAX to calculate key metrics",
        "Designed charts to support data-driven decisions",
      ],
      th: [
        "สร้างแดชบอร์ดแบบโต้ตอบหลายหน้า",
        "ใช้ DAX ในการคำนวณตัวชี้วัดสำคัญ",
        "ออกแบบกราฟเพื่อสนับสนุนการตัดสินใจด้วยข้อมูล",
      ],
    },
    tech: ["Power BI", "DAX", "Data Visualization"],
    links: {
      demo: "/powerbi-dashboard.pdf",
      github: "",
    },
  },
];

const workExperiences = [
  {
    title: {
      en: "UX/UI Designer Internship Projects",
      th: "โปรเจกต์ UX/UI จากการฝึกงาน",
    },
    company: {
      en: "Internet Thailand Public Company Limited (INET)",
      th: "บริษัท อินเทอร์เน็ตประเทศไทย จำกัด (มหาชน) (INET)",
    },
    period: {
      en: "May 2025 – Oct 2025",
      th: "พ.ค. 2025 – ต.ค. 2025",
    },
    role: {
      en: "UX/UI Designer Intern",
      th: "UX/UI Designer Intern",
    },
    image: "/uxui-preview.png",
    description: {
      en: "Real UX/UI projects from internship at INET, including UX design for Friendly content management system and UI design for HR Management system.",
      th: "โปรเจกต์ UX/UI จริงจากการฝึกงานที่ INET โดยมีทั้งงาน UX ของระบบ Friendly และงาน UI ของระบบ HR Management",
    },
    highlights: {
      en: [
        "Worked on real company projects in an Agile environment",
        "Designed UX for Friendly content management system",
        "Created Empathy Map, Persona, User Flow, wireframes, and prototypes",
        "Conducted usability testing (SUS score: 74.8)",
        "Designed UI and design system for HR Management system",
      ],
      th: [
        "ทำงานกับโปรเจกต์จริงขององค์กรในรูปแบบ Agile",
        "ออกแบบ UX สำหรับระบบ Friendly content management system",
        "จัดทำ Empathy Map, Persona, User Flow, Wireframe และ Prototype",
        "ทดสอบการใช้งานจริง โดยได้คะแนน SUS 74.8",
        "ออกแบบ UI และ Design System สำหรับระบบ HR Management",
      ],
    },
    tech: [
      "Figma",
      "Design Thinking",
      "User Research",
      "User Flow",
      "Prototype",
      "Usability Testing",
    ],
    links: {
      detail: "/uxui-internship",
    },
  },
];

const certificates = [
  {
    title: {
      en: "Low-Code Application Development with Google AppSheet",
      th: "Low-Code Application Development with Google AppSheet",
    },
    issuer: {
      en: "Faculty of Science at Sriracha, Kasetsart University",
      th: "คณะวิทยาศาสตร์ ศรีราชา มหาวิทยาลัยเกษตรศาสตร์",
    },
    image: "/certificate-1.jpg",
    description: {
      en: "Completed low-code application development training using Google AppSheet.",
      th: "ผ่านการอบรมการพัฒนาแอปพลิเคชันแบบ Low-code ด้วย Google AppSheet",
    },
  },
  {
    title: {
      en: "LINK Certified Network Cabling for Engineering",
      th: "LINK Certified Network Cabling for Engineering",
    },
    issuer: {
      en: "LINK Asia Limited",
      th: "LINK Asia Limited",
    },
    image: "/certificate-2.jpg",
    description: {
      en: "Certificate of attendance for network cabling fundamentals and engineering practice.",
      th: "ใบรับรองการเข้าร่วมอบรมด้านระบบสายสัญญาณเครือข่ายสำหรับงานวิศวกรรม",
    },
  },
  {
    title: {
      en: "Web Application Design and Cloud Skills",
      th: "ทักษะการออกแบบเว็บแอปพลิเคชัน",
    },
    issuer: {
      en: "Faculty of Science at Sriracha, Kasetsart University",
      th: "คณะวิทยาศาสตร์ ศรีราชา มหาวิทยาลัยเกษตรศาสตร์",
    },
    image: "/certificate-3.jpg",
    description: {
      en: "Completed FutureTech training in web application design and cloud skills for the digital era.",
      th: "ผ่านการอบรม FutureTech ด้านการออกแบบเว็บแอปพลิเคชันและทักษะคลาวด์สำหรับยุคดิจิทัล",
    },
  },
  {
    title: {
      en: "Introduction to Statistical Methods with MATLAB",
      th: "Introduction to Statistical Methods with MATLAB",
    },
    issuer: {
      en: "MathWorks Training Services",
      th: "MathWorks Training Services",
    },
    image: "/certificate-4.jpg",
    description: {
      en: "Completed self-paced training in statistical methods using MATLAB.",
      th: "ผ่านการอบรมออนไลน์ด้วยตนเองด้านสถิติด้วย MATLAB",
    },
  },
  {
    title: {
      en: "Cloud Processing Skills",
      th: "ทักษะการประมวลผลคลาวด์",
    },
    issuer: {
      en: "Faculty of Science at Sriracha, Kasetsart University",
      th: "คณะวิทยาศาสตร์ ศรีราชา มหาวิทยาลัยเกษตรศาสตร์",
    },
    image: "/certificate-5.jpg",
    description: {
      en: "Completed FutureTech training in cloud processing skills.",
      th: "ผ่านการอบรม FutureTech ด้านทักษะการประมวลผลคลาวด์",
    },
  },
];

const documents = [
  {
    title: {
      en: "Internship Certificate",
      th: "ใบรับรองการฝึกงาน",
    },
    issuer: {
      en: "Internet Thailand Public Company Limited (INET)",
      th: "บริษัท อินเทอร์เน็ตประเทศไทย จำกัด (มหาชน) (INET)",
    },
    image: "/internship-certificate.jpg",
    description: {
      en: "Official document confirming UX/UI Designer internship completion at INET.",
      th: "เอกสารรับรองการสำเร็จการฝึกงานในตำแหน่ง UX/UI Designer Intern ที่ INET",
    },
  },
  {
    title: {
      en: "Education Certificate",
      th: "ใบรับรองการศึกษา",
    },
    issuer: {
      en: "Kasetsart University Sriracha Campus",
      th: "มหาวิทยาลัยเกษตรศาสตร์ วิทยาเขตศรีราชา",
    },
    image: "/education-certificate.jpg",
    description: {
      en: "Official academic document confirming Computer Science study status and degree completion process.",
      th: "เอกสารรับรองสถานภาพการศึกษา สาขาวิทยาการคอมพิวเตอร์ และอยู่ระหว่างการอนุมัติปริญญา",
    },
  },
];

const skills = [
  {
    category: "Frontend",
    icon: Code2,
    items: [
      "React 19",
      "Next.js 16",
      "TypeScript",
      "Tailwind CSS 4",
      "Radix UI",
      "Lucide React",
      "Recharts",
      "Zod",
    ],
  },
  {
    category: "Backend",
    icon: Server,
    items: [
      "Next.js API Routes",
      "Node.js",
      "TypeScript",
      "Prisma ORM",
      "bcryptjs",
      "QRCode",
      "PDF-lib",
      "PDFKit",
      "Resend",
      "Sharp",
      "Rate Limiting",
    ],
  },
  {
    category: "Database",
    icon: Database,
    items: [
      "PostgreSQL",
      "MySQL",
      "Prisma",
      "Prisma Adapter PG",
    ],
  },
  {
    category: "AI / NLP",
    icon: Brain,
    items: [
      "Python",
      "Gradio",
      "SentenceTransformers",
      "FAISS",
      "PyTorch",
      "Pandas",
      "NumPy",
      "Semantic Search",
      "Sentiment Analysis",
    ],
  },
  {
    category: "Tools",
    icon: Wrench,
    items: [
      "Git",
      "Vercel",
      "Hugging Face Spaces",
      "Power BI",
      "Figma",
      "Draw.io",
      "Canva",
      "Microsoft Excel",
    ],
  },
  {
    category: "Methodology",
    icon: Compass,
    items: [
      "Agile / Scrum",
      "Design Thinking",
      "User Research",
      "Usability Testing",
      "Data Visualization",
    ],
  },
  {
    category: "AI-Assisted Workflow",
    icon: Sparkles,
    items: [
      "ChatGPT",
      "Claude",
      "NotebookLM",
      "DeepSeek",
      "AI-assisted debugging",
      "Code explanation",
      "Code review support",
    ],
  },
];

const floatingTechBadges = [
  { label: "React", className: "left-[-28px] top-6 sm:left-[-54px] sm:top-10" },
  { label: "Next.js", className: "right-[-32px] top-10 sm:right-[-64px] sm:top-14" },
  { label: "NLP", className: "bottom-12 left-[-22px] sm:bottom-16 sm:left-[-50px]" },
  { label: "UX/UI", className: "bottom-8 right-[-26px] sm:bottom-12 sm:right-[-58px]" },
];

export default function Home() {
  const [language, setLanguage] = useState<Language>("en");
  const [theme, setTheme] = useState<ThemeMode>("dark");
  const [menuOpen, setMenuOpen] = useState(false);
  const [previewImage, setPreviewImage] = useState<PreviewImage | null>(null);
  const [previewZoom, setPreviewZoom] = useState(1);

  useEffect(() => {
    const elements = document.querySelectorAll(".reveal-section");

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );

    elements.forEach((element) => observer.observe(element));

    return () => observer.disconnect();
  }, []);

  const t = content[language];
  const isDark = theme === "dark";

  const pageClass = isDark
    ? "bg-[#0f172a] text-slate-100"
    : "bg-[#f8fafc] text-slate-950";

  const cardClass = isDark
    ? "border-white/10 bg-[#172033]/90 shadow-2xl shadow-black/20"
    : "border-slate-200 bg-white shadow-xl shadow-slate-200/70";

  const textMuted = isDark ? "text-slate-300" : "text-slate-700";
  const textSoft = isDark ? "text-slate-400" : "text-slate-500";
  const imageBg = isDark ? "bg-[#111827]" : "bg-slate-100";
  const accentText = "text-sky-400";
  const accentBg = "bg-sky-500";
  const accentHover = "hover:bg-sky-400";

  const chipClass = isDark
    ? "border border-sky-300/20 bg-sky-300/10 text-slate-200"
    : "border border-sky-200 bg-sky-50 text-slate-700";

  const outlineButton = isDark
    ? "border-white/15 hover:border-sky-300/50 hover:bg-sky-300/10"
    : "border-slate-300 hover:border-sky-400 hover:bg-sky-50";

  const controlClass = isDark
    ? "border-white/15 bg-[#172033]/90 text-slate-100 hover:bg-white/10"
    : "border-slate-200 bg-white/90 text-slate-900 hover:bg-slate-100";

  const menuItems = [
    { label: t.menu.about, href: "#about", icon: UserRound },
    { label: t.menu.education, href: "#education", icon: GraduationCap },
    { label: t.menu.skills, href: "#skills", icon: Sparkles },
    { label: t.menu.work, href: "#work", icon: BriefcaseBusiness },
    { label: t.menu.projects, href: "#projects", icon: FolderCode },
    { label: t.menu.certificates, href: "#certificates", icon: Award },
    { label: t.menu.documents, href: "#documents", icon: Files },
    { label: t.menu.contact, href: "#contact", icon: Mail },
  ];

  const openPreview = (item: PreviewImage) => {
    setPreviewImage(item);
    setPreviewZoom(1);
  };

  const closePreview = () => {
    setPreviewImage(null);
    setPreviewZoom(1);
  };

  const protectedImageProps = {
    draggable: false,
    onContextMenu: (event: React.MouseEvent<HTMLImageElement>) =>
      event.preventDefault(),
  };

  return (
    <main
      className={`min-h-screen overflow-x-hidden transition-colors duration-500 ${pageClass}`}
      onContextMenu={(event) => {
        const target = event.target as HTMLElement;
        if (target.tagName === "IMG") event.preventDefault();
      }}
    >
      <style jsx global>{`
        @keyframes fadeUp {
          from {
            opacity: 0;
            transform: translateY(28px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes float {
          0%,
          100% {
            transform: translateY(0);
          }
          50% {
            transform: translateY(-12px);
          }
        }

        @keyframes typing {
          0%,
          25% {
            content: "Frontend Developer";
          }
          26%,
          50% {
            content: "Junior Fullstack Developer";
          }
          51%,
          75% {
            content: "Web Application Developer";
          }
          76%,
          100% {
            content: "Fullstack Developer";
          }
        }

        @keyframes blink {
          50% {
            opacity: 0;
          }
        }

        @keyframes gradientMove {
          0% {
            background-position: 0% 50%;
          }
          50% {
            background-position: 100% 50%;
          }
          100% {
            background-position: 0% 50%;
          }
        }

        @keyframes softPulse {
          0%,
          100% {
            opacity: 0.32;
            transform: scale(1);
          }
          50% {
            opacity: 0.55;
            transform: scale(1.06);
          }
        }

        .fade-up {
          animation: fadeUp 0.85s ease both;
        }

        .float-slow {
          animation: float 4s ease-in-out infinite;
        }

        .typing-text::before {
          content: "Frontend Developer";
          animation: typing 9s infinite;
        }

        .typing-cursor {
          animation: blink 0.8s infinite;
        }

        .animated-gradient {
          background-size: 220% 220%;
          animation: gradientMove 7s ease infinite;
        }

        .soft-pulse {
          animation: softPulse 5s ease-in-out infinite;
        }

        @keyframes badgeFloat {
          0%,
          100% {
            transform: translateY(0) rotate(-2deg);
          }
          50% {
            transform: translateY(-10px) rotate(2deg);
          }
        }

        @keyframes shine {
          0% {
            transform: translateX(-120%);
          }
          100% {
            transform: translateX(120%);
          }
        }

        .reveal-section {
          opacity: 0;
          transform: translateY(34px);
          transition: opacity 0.75s ease, transform 0.75s ease;
        }

        .reveal-section.is-visible {
          opacity: 1;
          transform: translateY(0);
        }

        .floating-badge {
          animation: badgeFloat 4.5s ease-in-out infinite;
        }

        .shine-card::after {
          content: "";
          position: absolute;
          inset: 0;
          background: linear-gradient(
            110deg,
            transparent 20%,
            rgba(255, 255, 255, 0.12) 45%,
            transparent 70%
          );
          transform: translateX(-120%);
          pointer-events: none;
        }

        .shine-card:hover::after {
          animation: shine 0.9s ease;
        }

        .protected-image {
          -webkit-user-drag: none;
          user-select: none;
          -webkit-user-select: none;
          -webkit-touch-callout: none;
        }

        @media (prefers-reduced-motion: reduce) {
          .fade-up,
          .float-slow,
          .animated-gradient,
          .soft-pulse,
          .floating-badge,
          .typing-text::before,
          .typing-cursor {
            animation: none;
          }

          .reveal-section {
            opacity: 1;
            transform: none;
          }
        }

        html {
          scroll-behavior: smooth;
        }
      `}</style>

      <div className="pointer-events-none fixed inset-0 -z-10 bg-[radial-gradient(circle_at_top_left,_rgba(56,189,248,0.22),_transparent_34%),radial-gradient(circle_at_bottom_right,_rgba(148,163,184,0.22),_transparent_36%)]" />
      <div className="soft-pulse pointer-events-none fixed left-[-120px] top-32 -z-10 h-72 w-72 rounded-full bg-sky-400/20 blur-3xl" />
      <div className="soft-pulse pointer-events-none fixed bottom-[-120px] right-[-120px] -z-10 h-80 w-80 rounded-full bg-indigo-300/20 blur-3xl" />

      <div
        className={`fixed left-0 right-0 top-0 z-50 border-b backdrop-blur-xl ${
          isDark
            ? "border-white/10 bg-[#0f172a]/85"
            : "border-slate-200 bg-white/85"
        }`}
      >
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-4 sm:px-6 lg:px-8">
          <a
            href="#"
            className="rounded-full bg-gradient-to-r from-sky-500 via-blue-500 to-slate-500 px-4 py-2 text-sm font-bold text-white shadow-lg shadow-sky-500/20"
          >
            Portfolio
          </a>

          <div className="flex items-center gap-2">
            <button
              onClick={() => setLanguage(language === "en" ? "th" : "en")}
              className={`rounded-full border px-4 py-2 text-xs font-semibold transition ${controlClass}`}
            >
              {t.top.languageButton}
            </button>

            <button
              onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
              className={`rounded-full border p-2 transition hover:rotate-12 ${controlClass}`}
              aria-label="Toggle theme"
            >
              {theme === "dark" ? (
                <Sun className="h-4 w-4" />
              ) : (
                <Moon className="h-4 w-4" />
              )}
            </button>

            <button
              onClick={() => setMenuOpen(!menuOpen)}
              className={`rounded-full border p-2 transition ${controlClass}`}
              aria-label="Open menu"
            >
              {menuOpen ? (
                <X className="h-5 w-5" />
              ) : (
                <Menu className="h-5 w-5" />
              )}
            </button>
          </div>
        </div>

        {menuOpen && (
          <div className="mx-auto mb-4 max-w-6xl px-4 sm:px-6 lg:px-8">
            <div className={`fade-up grid gap-2 rounded-3xl border p-3 ${cardClass}`}>
              {menuItems.map((item) => {
                const Icon = item.icon;
                return (
                  <a
                    key={item.href}
                    href={item.href}
                    onClick={() => setMenuOpen(false)}
                    className={`flex items-center gap-3 rounded-2xl px-4 py-3 text-sm transition ${
                      isDark ? "hover:bg-white/5" : "hover:bg-slate-100"
                    }`}
                  >
                    <Icon className="h-4 w-4 text-sky-400" />
                    {item.label}
                  </a>
                );
              })}
            </div>
          </div>
        )}
      </div>

      <section className="mx-auto w-full max-w-6xl px-4 pb-10 pt-24 sm:px-6 sm:pb-14 lg:px-8 lg:pb-20">
        <section className="fade-up flex min-h-[86vh] flex-col items-center justify-center text-center">
          <div className="relative float-slow mb-8 w-full max-w-[210px] sm:max-w-[250px]">
            <div className="animated-gradient rounded-full bg-gradient-to-br from-sky-500 via-blue-500 to-slate-500 p-1 shadow-2xl shadow-sky-500/20">
              <div
                className={`rounded-full p-3 ${
                  isDark ? "bg-[#0f172a]" : "bg-white"
                }`}
              >
                <img
                  src="/profile.jpg"
                  alt="Kanokwan Riamsri profile"
                  className="protected-image aspect-square w-full rounded-full object-cover"
                  {...protectedImageProps}
                />
              </div>
            </div>

            {floatingTechBadges.map((badge, index) => (
              <span
                key={badge.label}
                className={`floating-badge absolute hidden rounded-full border border-sky-300/20 bg-sky-300/10 px-3 py-1 text-xs font-semibold text-sky-300 shadow-lg backdrop-blur sm:inline-flex ${badge.className}`}
                style={{ animationDelay: `${index * 0.35}s` }}
              >
                {badge.label}
              </span>
            ))}
          </div>

          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-sky-300/20 bg-sky-300/10 px-4 py-2 text-sm text-sky-300">
            <Rocket className="h-4 w-4" />
            {t.hero.hello}
          </div>

          <h1 className="animated-gradient mb-4 bg-gradient-to-r from-sky-400 via-blue-400 to-slate-300 bg-clip-text text-4xl font-black leading-tight text-transparent sm:text-5xl md:text-6xl">
            {t.hero.title}
          </h1>

          <div className="mb-6 min-h-[38px] text-xl font-bold text-sky-400 sm:text-2xl">
            <span className="typing-text" />
            <span className="typing-cursor">|</span>
          </div>

          <p
            className={`mx-auto max-w-2xl text-base leading-7 sm:text-lg ${textMuted}`}
          >
            {t.hero.subtitle}
          </p>

          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <a
              href="https://github.com/Kanokwan-Riamsri"
              target="_blank"
              rel="noopener noreferrer"
              className={`inline-flex items-center gap-2 rounded-full px-5 py-2 text-sm font-semibold text-white transition hover:-translate-y-0.5 ${accentBg} ${accentHover}`}
            >
              <FaGithub className="h-4 w-4" />
              {t.hero.github}
            </a>

            <a
              href="mailto:kanokwan.riam@gmail.com"
              className={`inline-flex items-center gap-2 rounded-full border px-5 py-2 text-sm transition hover:-translate-y-0.5 ${outlineButton}`}
            >
              <Mail className="h-4 w-4" />
              {t.hero.contact}
            </a>
          </div>
        </section>

        <section
          id="about"
          className={`reveal-section mb-16 rounded-3xl border p-6 sm:p-8 lg:mb-20 ${cardClass}`}
        >
          <div className="mb-4 flex items-center gap-3">
            <UserRound className="h-7 w-7 text-sky-400" />
            <h2 className="text-3xl font-bold">{t.about.title}</h2>
          </div>
          <p className={`mb-4 text-sm leading-7 sm:text-base ${textMuted}`}>
            {t.about.p1}
          </p>
          <p className={`text-sm leading-7 sm:text-base ${textMuted}`}>
            {t.about.p2}
          </p>
        </section>

        <section
          id="education"
          className={`reveal-section mb-16 rounded-3xl border p-6 sm:p-8 lg:mb-20 ${cardClass}`}
        >
          <div className="mb-4 flex items-center gap-3">
            <GraduationCap className="h-7 w-7 text-sky-400" />
            <h2 className="text-3xl font-bold">{t.education.title}</h2>
          </div>
          <div className="flex flex-col justify-between gap-3 md:flex-row">
            <div>
              <h3 className="text-lg font-semibold">{t.education.degree}</h3>
              <p className={`mt-1 text-sm leading-6 sm:text-base ${textMuted}`}>
                {t.education.university}
              </p>
            </div>
            <p className={`shrink-0 text-sm ${textSoft}`}>
              {t.education.period}
            </p>
          </div>
          <ul
            className={`mt-4 list-disc space-y-1 pl-5 text-sm sm:text-base ${textMuted}`}
          >
            <li>{t.education.graduation}</li>
            <li>{t.education.gpa}</li>
          </ul>
        </section>

        <section id="skills" className="reveal-section mb-16 lg:mb-20">
          <div className="mb-10 text-center">
            <p className="mb-2 text-sm font-semibold text-sky-400">
              Tech Stack
            </p>
            <h2 className="animated-gradient bg-gradient-to-r from-sky-400 via-blue-400 to-slate-300 bg-clip-text text-4xl font-black text-transparent">
              {t.skills}
            </h2>
          </div>
          <div className="grid gap-5 md:grid-cols-2">
            {skills.map((skill) => {
              const Icon = skill.icon;
              return (
                <div
                  key={skill.category}
                  className={`shine-card group relative overflow-hidden rounded-3xl border p-5 transition duration-300 hover:-translate-y-1 hover:shadow-2xl sm:p-6 ${cardClass}`}
                >
                  <div className="mb-5 flex items-center gap-3">
                    <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-sky-300/10 transition group-hover:scale-110">
                      <Icon className="h-6 w-6 text-sky-400" />
                    </div>
                    <h3 className="text-xl font-bold text-sky-400">
                      {skill.category}
                    </h3>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {skill.items.map((item) => (
                      <span
                        key={item}
                        className={`rounded-full px-3 py-1.5 text-xs sm:text-sm ${chipClass}`}
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        <section id="work" className="reveal-section mb-16 lg:mb-20">
          <div className="mb-8 flex items-center gap-3">
            <BriefcaseBusiness className="h-7 w-7 text-sky-400" />
            <h2 className="text-3xl font-bold">{t.work}</h2>
          </div>
          {workExperiences.map((work) => (
            <article
              key={work.title.en}
              className={`shine-card group relative overflow-hidden rounded-3xl border transition duration-300 hover:-translate-y-1 hover:shadow-2xl ${cardClass}`}
            >
              <div className={`p-3 sm:p-4 ${imageBg}`}>
                <img
                  src={work.image}
                  alt={`${work.title[language]} preview`}
                  className="protected-image h-auto max-h-[520px] w-full rounded-2xl object-contain transition duration-500 group-hover:scale-[1.015]"
                  {...protectedImageProps}
                />
              </div>
              <div className="p-6 sm:p-8">
                <p className={accentText}>{work.role[language]}</p>
                <h3 className="mt-2 text-2xl font-bold">
                  {work.title[language]}
                </h3>
                <p className={`mt-1 text-sm sm:text-base ${textSoft}`}>
                  {work.company[language]} • {work.period[language]}
                </p>
                <p
                  className={`mb-5 mt-5 text-sm leading-7 sm:text-base ${textMuted}`}
                >
                  {work.description[language]}
                </p>
                <ul
                  className={`mb-5 list-disc space-y-2 pl-5 text-sm leading-6 sm:text-base ${textMuted}`}
                >
                  {work.highlights[language].map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
                <div className="mb-5 flex flex-wrap gap-2">
                  {work.tech.map((tech) => (
                    <span
                      key={tech}
                      className={`rounded-full px-3 py-1 text-xs ${chipClass}`}
                    >
                      {tech}
                    </span>
                  ))}
                </div>
                <a
                  href={work.links.detail}
                  className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm text-white transition hover:-translate-y-0.5 ${accentBg} ${accentHover}`}
                >
                  <ExternalLink className="h-4 w-4" />
                  {t.buttons.viewRealProjects}
                </a>
              </div>
            </article>
          ))}
        </section>

        <section id="projects" className="reveal-section mb-16 lg:mb-20">
          <div className="mb-8 flex items-center gap-3">
            <FolderCode className="h-7 w-7 text-sky-400" />
            <h2 className="text-3xl font-bold">{t.projects}</h2>
          </div>
          <div className="grid gap-8">
            {universityProjects.map((project) => (
              <article
                key={project.title.en}
                className={`shine-card group relative overflow-hidden rounded-3xl border transition duration-300 hover:-translate-y-1 hover:shadow-2xl ${cardClass}`}
              >
                <div className={`p-3 sm:p-4 ${imageBg}`}>
                  <img
                    src={project.image}
                    alt={`${project.title[language]} preview`}
                    className="protected-image h-auto max-h-[520px] w-full rounded-2xl object-contain transition duration-500 group-hover:scale-[1.015]"
                    {...protectedImageProps}
                  />
                </div>
                <div className="p-6 sm:p-8">
                  <p className={accentText}>{project.type[language]}</p>
                  <h3 className="mt-2 text-2xl font-bold">
                    {project.title[language]}
                  </h3>
                  <p className={`mt-2 text-sm ${textSoft}`}>
                    {t.role}: {project.role[language]}
                  </p>
                  <p
                    className={`mb-5 mt-5 text-sm leading-7 sm:text-base ${textMuted}`}
                  >
                    {project.description[language]}
                  </p>
                  <ul
                    className={`mb-5 list-disc space-y-2 pl-5 text-sm leading-6 sm:text-base ${textMuted}`}
                  >
                    {project.highlights[language].map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                  <div className="mb-5 flex flex-wrap gap-2">
                    {project.tech.map((tech) => (
                      <span
                        key={tech}
                        className={`rounded-full px-3 py-1 text-xs ${chipClass}`}
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                  <div className="flex flex-wrap gap-3">
                    {project.links.demo && (
                      <a
                        href={project.links.demo}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm text-white transition hover:-translate-y-0.5 ${accentBg} ${accentHover}`}
                      >
                        <ExternalLink className="h-4 w-4" />
                        {project.links.demo.endsWith(".pdf")
                          ? t.buttons.viewPdf
                          : t.buttons.demo}
                      </a>
                    )}
                    {project.links.github && (
                      <a
                        href={project.links.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={`inline-flex items-center gap-2 rounded-full border px-4 py-2 text-sm transition hover:-translate-y-0.5 ${outlineButton}`}
                      >
                        <FaGithub className="h-4 w-4" />
                        {t.buttons.github}
                      </a>
                    )}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section id="certificates" className="reveal-section mb-16 lg:mb-20">
          <div className="mb-8 flex items-center gap-3">
            <Award className="h-7 w-7 text-sky-400" />
            <h2 className="text-3xl font-bold">{t.certificates}</h2>
          </div>
          <div className="grid gap-6 md:grid-cols-2">
            {certificates.map((certificate) => (
              <article
                key={certificate.image}
                className={`shine-card group relative overflow-hidden rounded-3xl border transition duration-300 hover:-translate-y-1 hover:shadow-2xl ${cardClass}`}
              >
                <button
                  type="button"
                  onClick={() =>
                    openPreview({
                      src: certificate.image,
                      title: certificate.title[language],
                      issuer: certificate.issuer[language],
                    })
                  }
                  className={`group block w-full p-3 text-left ${imageBg}`}
                  aria-label={`Open ${certificate.title[language]}`}
                >
                  <div className="relative overflow-hidden rounded-2xl">
                    <img
                      src={certificate.image}
                      alt={certificate.title[language]}
                      className="protected-image h-auto max-h-[360px] w-full object-contain transition duration-300 group-hover:scale-[1.02]"
                      {...protectedImageProps}
                    />
                    <div className="absolute inset-0 flex items-center justify-center bg-slate-950/0 opacity-0 transition duration-300 group-hover:bg-slate-950/35 group-hover:opacity-100">
                      <span className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-sm font-semibold text-slate-900 shadow-xl">
                        <Eye className="h-4 w-4" />
                        {t.buttons.viewFull}
                      </span>
                    </div>
                  </div>
                </button>
                <div className="p-6">
                  <div className="mb-3 flex flex-wrap items-center gap-2">
                    <BadgeCheck className="h-5 w-5 text-sky-400" />
                    <p className={accentText}>
                      {certificate.issuer[language]}
                    </p>
                  </div>
                  <h3 className="text-xl font-bold">
                    {certificate.title[language]}
                  </h3>
                  <p className={`mt-3 text-sm leading-6 ${textMuted}`}>
                    {certificate.description[language]}
                  </p>
                  <button
                    type="button"
                    onClick={() =>
                      openPreview({
                        src: certificate.image,
                        title: certificate.title[language],
                        issuer: certificate.issuer[language],
                      })
                    }
                    className={`mt-5 inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm text-white transition hover:-translate-y-0.5 ${accentBg} ${accentHover}`}
                  >
                    <Eye className="h-4 w-4" />
                    {t.buttons.viewFull}
                  </button>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section id="documents" className="reveal-section mb-16 lg:mb-20">
          <div className="mb-8 flex items-center gap-3">
            <Files className="h-7 w-7 text-sky-400" />
            <h2 className="text-3xl font-bold">{t.documents}</h2>
          </div>
          <div className="grid gap-6 md:grid-cols-2">
            {documents.map((document) => (
              <article
                key={document.image}
                className={`shine-card group relative overflow-hidden rounded-3xl border transition duration-300 hover:-translate-y-1 hover:shadow-2xl ${cardClass}`}
              >
                <button
                  type="button"
                  onClick={() =>
                    openPreview({
                      src: document.image,
                      title: document.title[language],
                      issuer: document.issuer[language],
                    })
                  }
                  className={`group block w-full p-3 text-left ${imageBg}`}
                  aria-label={`Open ${document.title[language]}`}
                >
                  <div className="relative overflow-hidden rounded-2xl">
                    <img
                      src={document.image}
                      alt={document.title[language]}
                      className="protected-image h-auto max-h-[380px] w-full object-contain transition duration-300 group-hover:scale-[1.02]"
                      {...protectedImageProps}
                    />
                    <div className="absolute inset-0 flex items-center justify-center bg-slate-950/0 opacity-0 transition duration-300 group-hover:bg-slate-950/35 group-hover:opacity-100">
                      <span className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-sm font-semibold text-slate-900 shadow-xl">
                        <Eye className="h-4 w-4" />
                        {t.buttons.viewFull}
                      </span>
                    </div>
                  </div>
                </button>
                <div className="p-6">
                  <div className="mb-3 flex flex-wrap items-center gap-2">
                    <FileText className="h-5 w-5 text-sky-400" />
                    <p className={accentText}>{document.issuer[language]}</p>
                  </div>
                  <h3 className="text-xl font-bold">
                    {document.title[language]}
                  </h3>
                  <p className={`mt-3 text-sm leading-6 ${textMuted}`}>
                    {document.description[language]}
                  </p>
                  <button
                    type="button"
                    onClick={() =>
                      openPreview({
                        src: document.image,
                        title: document.title[language],
                        issuer: document.issuer[language],
                      })
                    }
                    className={`mt-5 inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm text-white transition hover:-translate-y-0.5 ${accentBg} ${accentHover}`}
                  >
                    <Eye className="h-4 w-4" />
                    {t.buttons.viewFull}
                  </button>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section
          id="contact"
          className={`reveal-section rounded-3xl border p-6 sm:p-8 ${cardClass}`}
        >
          <div className="mb-4 flex items-center gap-3">
            <Mail className="h-7 w-7 text-sky-400" />
            <h2 className="text-3xl font-bold">{t.contactTitle}</h2>
          </div>
          <p className={`mb-6 text-sm leading-7 sm:text-base ${textMuted}`}>
            {t.contactText}
          </p>
          <div className="flex flex-wrap gap-3">
            <a
              href="mailto:kanokwan.riam@gmail.com"
              className={`inline-flex items-center gap-2 rounded-full px-5 py-2 text-sm font-semibold text-white transition hover:-translate-y-0.5 ${accentBg} ${accentHover}`}
            >
              <Mail className="h-4 w-4" />
              {t.buttons.email}
            </a>
            <a
              href="https://github.com/Kanokwan-Riamsri"
              target="_blank"
              rel="noopener noreferrer"
              className={`inline-flex items-center gap-2 rounded-full border px-5 py-2 text-sm transition hover:-translate-y-0.5 ${outlineButton}`}
            >
              <FaGithub className="h-4 w-4" />
              GitHub
            </a>
          </div>
        </section>
      </section>

      {previewImage && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-slate-950/90 p-3 backdrop-blur-md sm:p-6"
          onClick={closePreview}
          role="dialog"
          aria-modal="true"
        >
          <div
            className="relative flex max-h-[92vh] w-full max-w-7xl flex-col overflow-hidden rounded-3xl border border-white/10 bg-slate-900 shadow-2xl"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="flex flex-col gap-4 border-b border-white/10 p-4 sm:flex-row sm:items-start sm:justify-between sm:p-5">
              <div className="min-w-0">
                <p className="mb-1 flex items-center gap-2 text-xs text-sky-300 sm:text-sm">
                  <ShieldCheck className="h-4 w-4 shrink-0" />
                  {t.buttons.protected}
                </p>
                <h3 className="truncate text-base font-bold text-white sm:text-xl">
                  {previewImage.title}
                </h3>
                <p className="mt-1 line-clamp-2 text-xs text-slate-400 sm:text-sm">
                  {previewImage.issuer}
                </p>
              </div>

              <div className="flex shrink-0 flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={() =>
                    setPreviewZoom((zoom) => Math.max(0.6, zoom - 0.2))
                  }
                  className="rounded-full border border-white/10 bg-white/10 p-2 text-white transition hover:bg-white/20"
                  aria-label={t.buttons.zoomOut}
                >
                  <Minus className="h-5 w-5" />
                </button>

                <span className="min-w-16 rounded-full border border-white/10 bg-white/10 px-3 py-2 text-center text-xs text-white">
                  {Math.round(previewZoom * 100)}%
                </span>

                <button
                  type="button"
                  onClick={() =>
                    setPreviewZoom((zoom) => Math.min(3, zoom + 0.2))
                  }
                  className="rounded-full border border-white/10 bg-white/10 p-2 text-white transition hover:bg-white/20"
                  aria-label={t.buttons.zoomIn}
                >
                  <Plus className="h-5 w-5" />
                </button>

                <button
                  type="button"
                  onClick={() => setPreviewZoom(1)}
                  className="rounded-full border border-white/10 bg-white/10 p-2 text-white transition hover:bg-white/20"
                  aria-label={t.buttons.resetZoom}
                >
                  <RotateCcw className="h-5 w-5" />
                </button>

                <button
                  type="button"
                  onClick={closePreview}
                  className="rounded-full border border-white/10 bg-white/10 p-2 text-white transition hover:bg-white/20"
                  aria-label={t.buttons.close}
                >
                  <X className="h-5 w-5" />
                </button>
              </div>
            </div>

            <div className="flex min-h-0 flex-1 items-center justify-center overflow-auto p-3 sm:p-5">
              <img
                src={previewImage.src}
                alt={previewImage.title}
                className="protected-image max-h-[72vh] w-auto max-w-full select-none rounded-2xl object-contain transition-transform duration-200"
                style={{
                  transform: `scale(${previewZoom})`,
                  transformOrigin: "center",
                }}
                {...protectedImageProps}
              />
            </div>
          </div>
        </div>
      )}
    </main>
  );
}