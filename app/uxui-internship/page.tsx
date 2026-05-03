"use client";

import { useEffect, useState } from "react";
import {
  ArrowLeft,
  BriefcaseBusiness,
  CalendarDays,
  Building2,
  Search,
  Map,
  UserRound,
  GitBranch,
  LayoutTemplate,
  MousePointerClick,
  ClipboardCheck,
  Layers,
  Eye,
  X,
  ShieldCheck,
  CheckCircle2,
  Menu,
  Sun,
  Moon,
  Sparkles,
  Target,
  ClipboardList,
  Palette,
  Clock,
  RefreshCw,
  Users,
  Plus,
  Minus,
  RotateCcw,
} from "lucide-react";

type Language = "en" | "th";
type ThemeMode = "dark" | "light";

type PreviewImage = {
  src: string;
  title: string;
};

const content = {
  en: {
    top: {
      languageButton: "TH",
      portfolio: "Portfolio",
      page: "UX/UI Internship",
    },
    nav: {
      overview: "Overview",
      timeline: "Timeline",
      ux: "UX Work",
      testing: "Usability Test",
      ui: "UI Work",
      result: "Result",
    },
    hero: {
      label: "Real Internship Projects",
      title: "UX/UI Designer Internship Projects",
      description:
        "Real UX/UI work from my internship at INET. I worked on Friendly content management system, HR Management system, and Farm Management system, covering UX research, user flow, wireframe, prototype, usability testing, UI screens, and design system.",
      uxButton: "View UX Work",
      uiButton: "View UI Work",
    },
    summary: {
      title: "Internship Summary",
      role: "UX/UI Designer Intern",
      company: "Company",
      period: "Period",
      project: "Main project",
      process: "Process",
      meeting: "Weekly meeting",
      companyValue: "Internet Thailand Public Company Limited (INET)",
      periodValue: "May 2025 – Oct 2025",
      projectValue: "Friendly content management system",
      processValue: "Agile workflow + Design Thinking",
      meetingValue: "Every Friday at 4:00 PM",
    },
    overview: {
      title: "Friendly Project",
      description:
        "Friendly is a platform designed to help organizations manage online communication in one place, including content planning, content creation, review and approval, publishing, and team management.",
      problems: "Key Problems",
      goals: "Project Goals",
      workStyle: "Work Style",
      problemItems: [
        "Admins manage multiple social platforms separately.",
        "Posting the same content repeatedly takes time.",
        "Team permission management lacks a central system.",
        "Content review before publishing is not systematic.",
      ],
      goalItems: [
        "Reduce repetitive posting work for admins.",
        "Centralize content management and scheduling.",
        "Support team permission and collaboration.",
        "Allow content draft, review, edit, and publish flow.",
      ],
      workStyleItems: [
        "Worked in an Agile environment.",
        "Joined weekly progress meetings every Friday at 4:00 PM.",
        "Received feedback from team members and improved design iterations.",
      ],
    },
    timeline: {
      eyebrow: "Internship Plan",
      title: "Internship Timeline",
      description:
        "The work was structured into training, UX project work, usability testing, and UI design for enterprise systems.",
    },
    ux: {
      eyebrow: "Part 1",
      title: "UX Work: Friendly System",
      description:
        "I followed the Design Thinking process to understand users, define problems, explore solutions, create wireframes and prototypes, and validate the design through usability testing.",
    },
    testing: {
      eyebrow: "Validation",
      title: "Usability Test",
      description:
        "A usability test was conducted to evaluate whether users could understand the main workflow, content posting flow, and permission management flow.",
      score: "SUS Score",
      level: "Good usability",
      tested: "What was tested",
      image: "Testing Evidence",
      items: [
        "Understanding of main workflow",
        "Ease of content posting flow",
        "Clarity of permission management",
        "Overall usability and user confidence",
      ],
    },
    ui: {
      eyebrow: "Part 2",
      title: "UI Work: Enterprise Systems",
      description:
        "I designed UI screens and design system elements for real internal systems, focusing on consistency, readability, responsive layout, and practical enterprise use.",
    },
    result: {
      eyebrow: "Outcome",
      title: "Result",
    },
    buttons: {
      back: "Back to Portfolio",
      viewFull: "View Full Image",
      protected: "Preview protected",
      close: "Close",
      zoomIn: "Zoom in",
      zoomOut: "Zoom out",
      resetZoom: "Reset zoom",
    },
  },
  th: {
    top: {
      languageButton: "EN",
      portfolio: "Portfolio",
      page: "UX/UI Internship",
    },
    nav: {
      overview: "ภาพรวม",
      timeline: "ไทม์ไลน์",
      ux: "งาน UX",
      testing: "Usability Test",
      ui: "งาน UI",
      result: "ผลลัพธ์",
    },
    hero: {
      label: "โปรเจกต์จริงจากการฝึกงาน",
      title: "UX/UI Designer Internship Projects",
      description:
        "ผลงาน UX/UI จริงจากการฝึกงานที่ INET โดยทำงานกับระบบ Friendly, HR Management และ Farm Management ครอบคลุมงาน UX Research, User Flow, Wireframe, Prototype, Usability Testing, UI Screens และ Design System",
      uxButton: "ดูงาน UX",
      uiButton: "ดูงาน UI",
    },
    summary: {
      title: "สรุปการฝึกงาน",
      role: "UX/UI Designer Intern",
      company: "บริษัท",
      period: "ระยะเวลา",
      project: "โปรเจกต์หลัก",
      process: "รูปแบบการทำงาน",
      meeting: "ประชุมความคืบหน้า",
      companyValue: "บริษัท อินเทอร์เน็ตประเทศไทย จำกัด (มหาชน) (INET)",
      periodValue: "พ.ค. 2025 – ต.ค. 2025",
      projectValue: "ระบบจัดการคอนเทนต์ Friendly",
      processValue: "Agile workflow + Design Thinking",
      meetingValue: "ทุกวันศุกร์ เวลา 16:00 น.",
    },
    overview: {
      title: "ภาพรวมโปรเจกต์ Friendly",
      description:
        "Friendly เป็นแพลตฟอร์มที่ช่วยให้องค์กรจัดการการสื่อสารออนไลน์ได้ในที่เดียว ตั้งแต่การวางแผนโพสต์ การสร้างคอนเทนต์ การตรวจสอบและอนุมัติ การเผยแพร่ และการจัดการทีม",
      problems: "ปัญหาหลัก",
      goals: "เป้าหมายของโปรเจกต์",
      workStyle: "รูปแบบการทำงาน",
      problemItems: [
        "แอดมินต้องจัดการหลายแพลตฟอร์มแยกกัน",
        "การโพสต์คอนเทนต์ซ้ำหลายช่องทางใช้เวลานาน",
        "การจัดการสิทธิ์ผู้ใช้และทีมยังไม่มีระบบกลาง",
        "การตรวจสอบคอนเทนต์ก่อนเผยแพร่ยังไม่เป็นระบบ",
      ],
      goalItems: [
        "ลดงานซ้ำซ้อนของแอดมินในการโพสต์คอนเทนต์",
        "รวมการจัดการคอนเทนต์และการตั้งเวลาไว้ในระบบเดียว",
        "รองรับการจัดการสิทธิ์และการทำงานร่วมกันของทีม",
        "รองรับการร่าง ตรวจสอบ แก้ไข และเผยแพร่คอนเทนต์",
      ],
      workStyleItems: [
        "ทำงานในรูปแบบ Agile",
        "มีการประชุมความคืบหน้าของงานทุกวันศุกร์ เวลา 16:00 น.",
        "รับ feedback จากทีมและนำไปปรับปรุงงานออกแบบเป็นรอบ ๆ",
      ],
    },
    timeline: {
      eyebrow: "แผนการฝึกงาน",
      title: "Timeline การฝึกงาน",
      description:
        "ลำดับงานถูกแบ่งเป็นช่วง Training, งาน UX, Usability Testing และงาน UI เพื่อให้เห็นภาพการทำงานจริงอย่างเป็นระบบ",
    },
    ux: {
      eyebrow: "ส่วนที่ 1",
      title: "งาน UX: ระบบ Friendly",
      description:
        "ใช้กระบวนการ Design Thinking เพื่อทำความเข้าใจผู้ใช้ ระบุปัญหา ออกแบบแนวทางแก้ไข ทำ Wireframe / Prototype และทดสอบการใช้งาน",
    },
    testing: {
      eyebrow: "การทดสอบ",
      title: "Usability Test",
      description:
        "ทำ Usability Test เพื่อประเมินว่าผู้ใช้เข้าใจ workflow หลัก การโพสต์คอนเทนต์ และการจัดการสิทธิ์ได้ดีแค่ไหน",
      score: "คะแนน SUS",
      level: "อยู่ในระดับ Good",
      tested: "สิ่งที่ทดสอบ",
      image: "หลักฐานการทดสอบ",
      items: [
        "ความเข้าใจ workflow หลัก",
        "ความง่ายของขั้นตอนการโพสต์คอนเทนต์",
        "ความชัดเจนของการจัดการสิทธิ์",
        "ความมั่นใจและประสบการณ์โดยรวมของผู้ใช้",
      ],
    },
    ui: {
      eyebrow: "ส่วนที่ 2",
      title: "งาน UI: Enterprise Systems",
      description:
        "ออกแบบหน้าจอ UI และ Design System สำหรับระบบภายในองค์กร โดยเน้นความสม่ำเสมอ อ่านง่าย รองรับหลายขนาดหน้าจอ และเหมาะกับงานจริง",
    },
    result: {
      eyebrow: "ผลลัพธ์",
      title: "Result",
    },
    buttons: {
      back: "กลับไปหน้า Portfolio",
      viewFull: "ดูรูปเต็ม",
      protected: "ป้องกันการบันทึกเบื้องต้น",
      close: "ปิด",
      zoomIn: "ซูมเข้า",
      zoomOut: "ซูมออก",
      resetZoom: "รีเซ็ตซูม",
    },
  },
};

const projectInfo = [
  {
    icon: Building2,
    label: { en: "Company", th: "บริษัท" },
    value: {
      en: "Internet Thailand Public Company Limited (INET)",
      th: "บริษัท อินเทอร์เน็ตประเทศไทย จำกัด (มหาชน) (INET)",
    },
  },
  {
    icon: BriefcaseBusiness,
    label: { en: "Role", th: "ตำแหน่ง" },
    value: { en: "UX/UI Designer Intern", th: "UX/UI Designer Intern" },
  },
  {
    icon: CalendarDays,
    label: { en: "Period", th: "ระยะเวลา" },
    value: { en: "May 2025 – Oct 2025", th: "พ.ค. 2025 – ต.ค. 2025" },
  },
];

const timelineItems = [
  {
    month: { en: "May", th: "พ.ค." },
    type: { en: "Training", th: "Training" },
    title: { en: "UX Design Training", th: "UX Design Training" },
    description: {
      en: "Learned UX process, research methods, user flow, and wireframe basics.",
      th: "เรียนรู้กระบวนการ UX, วิธีทำ research, user flow และพื้นฐาน wireframe",
    },
    icon: Sparkles,
  },
  {
    month: { en: "Jun", th: "มิ.ย." },
    type: { en: "Training", th: "Training" },
    title: { en: "UI Design Training", th: "UI Design Training" },
    description: {
      en: "Practiced UI design, visual consistency, components, and layout structure.",
      th: "ฝึกออกแบบ UI, ความสม่ำเสมอของหน้าจอ, components และ layout",
    },
    icon: Palette,
  },
  {
    month: { en: "Jun – Jul", th: "มิ.ย. – ก.ค." },
    type: { en: "Project UX", th: "Project UX" },
    title: { en: "Friendly Phase 1", th: "Friendly Phase 1" },
    description: {
      en: "Worked on user research, requirement gathering, and early workflow design.",
      th: "ทำ user research, เก็บ requirement และออกแบบ workflow ช่วงแรก",
    },
    icon: Search,
  },
  {
    month: { en: "Jul – Aug", th: "ก.ค. – ส.ค." },
    type: { en: "Project UX", th: "Project UX" },
    title: { en: "Friendly Phase 2", th: "Friendly Phase 2" },
    description: {
      en: "Created user flow, wireframes, prototype, and improved design based on feedback.",
      th: "ทำ user flow, wireframe, prototype และปรับดีไซน์ตาม feedback",
    },
    icon: GitBranch,
  },
  {
    month: { en: "Every Friday", th: "ทุกวันศุกร์" },
    type: { en: "Agile Meeting", th: "Agile Meeting" },
    title: { en: "Weekly Progress Meeting", th: "ประชุมความคืบหน้างาน" },
    description: {
      en: "Presented weekly progress and received feedback every Friday at 4:00 PM.",
      th: "รายงานความคืบหน้าและรับ feedback ทุกวันศุกร์ เวลา 16:00 น.",
    },
    icon: RefreshCw,
  },
  {
    month: { en: "Sep", th: "ก.ย." },
    type: { en: "Validation", th: "Validation" },
    title: { en: "Usability Testing", th: "Usability Testing" },
    description: {
      en: "Validated Friendly workflow with users and summarized SUS score.",
      th: "ทดสอบ workflow ของ Friendly กับผู้ใช้และสรุปคะแนน SUS",
    },
    icon: ClipboardList,
  },
  {
    month: { en: "Aug – Sep", th: "ส.ค. – ก.ย." },
    type: { en: "Project UI", th: "Project UI" },
    title: { en: "HR Management", th: "HR Management" },
    description: {
      en: "Designed enterprise UI screens and design system elements for HR workflow.",
      th: "ออกแบบ UI และส่วนประกอบ design system สำหรับระบบ HR",
    },
    icon: Layers,
  },
  {
    month: { en: "Sep", th: "ก.ย." },
    type: { en: "Project UI", th: "Project UI" },
    title: { en: "Farm Management", th: "Farm Management" },
    description: {
      en: "Contributed UI design for Farm Management system.",
      th: "มีส่วนร่วมออกแบบ UI สำหรับระบบ Farm Management",
    },
    icon: Palette,
  },
];

const uxProcess = [
  {
    step: "01",
    title: { en: "User Research & Observation", th: "User Research & Observation" },
    icon: Search,
    image: "/ux-research.png",
    description: {
      en: "Collected requirements with Project Owner, Project Manager, Business Analyst, and UX Designer. Observed real users to understand workflow problems and expectations.",
      th: "เก็บ Requirement ร่วมกับ Project Owner, Project Manager, Business Analyst และ UX Designer รวมถึง Observe ผู้ใช้จริง เพื่อเข้าใจปัญหาและความคาดหวังในการทำงาน",
    },
    highlights: {
      en: ["Requirement gathering", "User observation", "Pain points"],
      th: ["Requirement gathering", "User observation", "Pain points"],
    },
  },
  {
    step: "02",
    title: { en: "Empathy Map", th: "Empathy Map" },
    icon: Map,
    image: "/ux-empathy-map.png",
    description: {
      en: "Created an Empathy Map to summarize what users think, feel, hear, see, say, do, pain points, and expected gains.",
      th: "จัดทำ Empathy Map เพื่อสรุปสิ่งที่ผู้ใช้คิด รู้สึก ได้ยิน มองเห็น พูดและทำ รวมถึง Pain และ Gain ของผู้ใช้",
    },
    highlights: {
      en: ["Think & Feel", "Pain / Gain", "User expectations"],
      th: ["Think & Feel", "Pain / Gain", "User expectations"],
    },
  },
  {
    step: "03",
    title: { en: "Persona", th: "Persona" },
    icon: UserRound,
    image: "/ux-persona.png",
    description: {
      en: "Created a persona representing a Social Media Admin who manages multiple platforms and needs a faster, clearer, and less repetitive workflow.",
      th: "สร้าง Persona แทนกลุ่มผู้ใช้ Social Media Admin ที่ต้องจัดการหลายแพลตฟอร์ม และต้องการ workflow ที่เร็ว ชัดเจน และลดงานซ้ำซ้อน",
    },
    highlights: {
      en: ["Target user profile", "Goals and needs", "Daily behavior"],
      th: ["Target user profile", "Goals and needs", "Daily behavior"],
    },
  },
  {
    step: "04",
    title: {
      en: "Information Architecture & User Flow",
      th: "Information Architecture & User Flow",
    },
    icon: GitBranch,
    image: "/ux-user-flow.png",
    description: {
      en: "Designed the structure and flow of the system, including login, registration, brand management, content posting, and permission management.",
      th: "ออกแบบโครงสร้างข้อมูลและขั้นตอนการใช้งานของระบบ เช่น Login, Registration, Brand Management, Content Posting และ Permission Management",
    },
    highlights: {
      en: ["Information Architecture", "User Flow", "Permission workflow"],
      th: ["Information Architecture", "User Flow", "Permission workflow"],
    },
  },
  {
    step: "05",
    title: { en: "Wireframe & Prototype", th: "Wireframe & Prototype" },
    icon: LayoutTemplate,
    image: "/ux-wireframe.png",
    description: {
      en: "Created low-fidelity and high-fidelity wireframes to visualize layout, content structure, and user interactions before final UI design.",
      th: "ออกแบบ Low-fidelity และ High-fidelity Wireframe เพื่อแสดงโครงสร้างหน้าจอ เนื้อหา และ interaction ก่อนเข้าสู่การออกแบบ UI",
    },
    highlights: {
      en: ["Low-fidelity wireframe", "High-fidelity wireframe", "Prototype"],
      th: ["Low-fidelity wireframe", "High-fidelity wireframe", "Prototype"],
    },
  },
];

const uiWorks = [
  {
    title: {
      en: "Friendly Content Management System",
      th: "Friendly Content Management System",
    },
    image: "/ui-friendly.png",
    description: {
      en: "Designed UI screens for a content management platform that helps teams create, schedule, review, and publish social media content in one place.",
      th: "ออกแบบหน้าจอ UI สำหรับระบบจัดการคอนเทนต์ที่ช่วยให้ทีมสร้าง ตั้งเวลา ตรวจสอบ และเผยแพร่คอนเทนต์โซเชียลมีเดียได้ในที่เดียว",
    },
    tags: ["Content Management", "Scheduling", "Dashboard"],
  },
  {
    title: { en: "HR Management System", th: "HR Management System" },
    image: "/ui-hr-management.png",
    description: {
      en: "Designed UI screens and layout for HR workflow, templates, notifications, dashboard, and management features.",
      th: "ออกแบบหน้าจอ UI และ layout สำหรับ workflow งาน HR เช่น templates, notifications, dashboard และฟีเจอร์จัดการข้อมูล",
    },
    tags: ["HR System", "Dashboard", "Notification"],
  },
  {
    title: { en: "Design System", th: "Design System" },
    image: "/ui-design-system.png",
    description: {
      en: "Built visual foundations such as color palette, typography, components, layout rules, and consistency guidelines.",
      th: "จัดทำพื้นฐานงานออกแบบ เช่น color palette, typography, components, layout rules และแนวทางความสม่ำเสมอของระบบ",
    },
    tags: ["Components", "Typography", "Color Palette"],
  },
  {
    title: { en: "Farm Management System", th: "Farm Management System" },
    image: "/ui-farm-management.png",
    description: {
      en: "Contributed to UI design work for Farm Management system during the internship period.",
      th: "มีส่วนร่วมในการออกแบบ UI สำหรับระบบ Farm Management ในช่วงฝึกงาน",
    },
    tags: ["Enterprise UI", "Management System", "UI Design"],
  },
];

const outcomes = {
  en: [
    "Worked on real enterprise UX/UI projects, not a mock case study.",
    "Worked in an Agile environment with weekly progress meetings.",
    "Designed UX workflow for Friendly content management system.",
    "Created Empathy Map, Persona, Information Architecture, User Flow, Wireframes, and Prototype.",
    "Conducted usability testing with SUS score 74.8.",
    "Designed UI screens and design system for HR Management and Farm Management systems.",
  ],
  th: [
    "ทำงานกับโปรเจกต์จริงขององค์กร ไม่ใช่ case study จำลอง",
    "ทำงานในรูปแบบ Agile และมีการประชุมความคืบหน้าทุกสัปดาห์",
    "ออกแบบ UX workflow สำหรับระบบ Friendly content management system",
    "จัดทำ Empathy Map, Persona, Information Architecture, User Flow, Wireframes และ Prototype",
    "ทำ Usability Testing และได้คะแนน SUS 74.8",
    "ออกแบบ UI Screens และ Design System สำหรับระบบ HR Management และ Farm Management",
  ],
};

export default function UXUIInternshipPage() {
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

  const openPreview = (image: PreviewImage) => {
    setPreviewImage(image);
    setPreviewZoom(1);
  };

  const closePreview = () => {
    setPreviewImage(null);
    setPreviewZoom(1);
  };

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
    { label: t.nav.overview, href: "#overview", icon: Target },
    { label: t.nav.timeline, href: "#timeline", icon: CalendarDays },
    { label: t.nav.ux, href: "#ux", icon: Search },
    { label: t.nav.testing, href: "#testing", icon: ClipboardList },
    { label: t.nav.ui, href: "#ui", icon: Layers },
    { label: t.nav.result, href: "#result", icon: ClipboardCheck },
  ];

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
            transform: translateY(-10px);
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

        .animated-gradient {
          background-size: 220% 220%;
          animation: gradientMove 7s ease infinite;
        }

        .soft-pulse {
          animation: softPulse 5s ease-in-out infinite;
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
          .soft-pulse {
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

      <header
        className={`fixed left-0 right-0 top-0 z-50 border-b backdrop-blur-xl ${
          isDark
            ? "border-white/10 bg-[#0f172a]/85"
            : "border-slate-200 bg-white/85"
        }`}
      >
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-4 sm:px-6 lg:px-8">
          <a
            href="/"
            className="rounded-full bg-gradient-to-r from-sky-500 via-blue-500 to-slate-500 px-4 py-2 text-sm font-bold text-white shadow-lg shadow-sky-500/20"
          >
            {t.top.portfolio}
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
              {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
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
      </header>

      <section className="mx-auto w-full max-w-6xl px-4 pb-10 pt-28 sm:px-6 sm:pb-14 lg:px-8 lg:pb-20">
        <nav className="fade-up mb-10 flex flex-wrap items-center justify-between gap-4">
          <a
            href="/"
            className={`inline-flex items-center gap-2 rounded-full border px-4 py-2 text-sm transition hover:-translate-y-0.5 ${outlineButton}`}
          >
            <ArrowLeft className="h-4 w-4" />
            {t.buttons.back}
          </a>

          <span className="rounded-full bg-gradient-to-r from-sky-500 via-blue-500 to-slate-500 px-4 py-2 text-sm font-bold text-white shadow-lg shadow-sky-500/20">
            {t.top.page}
          </span>
        </nav>

        <section className="fade-up mb-16 grid items-center gap-8 lg:grid-cols-[1.15fr_0.85fr] lg:mb-20">
          <div>
            <p className="mb-4 text-xs uppercase tracking-[0.3em] text-sky-400 sm:text-sm">
              {t.hero.label}
            </p>

            <h1 className="animated-gradient mb-5 bg-gradient-to-r from-sky-400 via-blue-400 to-slate-300 bg-clip-text text-4xl font-black leading-tight text-transparent sm:text-5xl md:text-6xl">
              {t.hero.title}
            </h1>

            <p className={`max-w-3xl text-base leading-7 sm:text-lg ${textMuted}`}>
              {t.hero.description}
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href="#ux"
                className={`inline-flex items-center gap-2 rounded-full px-5 py-2 text-sm font-semibold text-white transition hover:-translate-y-0.5 ${accentBg} ${accentHover}`}
              >
                <MousePointerClick className="h-4 w-4" />
                {t.hero.uxButton}
              </a>
              <a
                href="#ui"
                className={`inline-flex items-center gap-2 rounded-full border px-5 py-2 text-sm transition hover:-translate-y-0.5 ${outlineButton}`}
              >
                <Layers className="h-4 w-4" />
                {t.hero.uiButton}
              </a>
            </div>
          </div>

          <div className={`float-slow rounded-3xl border p-6 ${cardClass}`}>
            <p className="mb-2 text-sm font-semibold text-sky-400">
              {t.summary.title}
            </p>
            <h2 className="mb-4 text-2xl font-bold">{t.summary.role}</h2>
            <div className={`space-y-3 text-sm leading-6 ${textMuted}`}>
              <p>
                <span className={textSoft}>{t.summary.company}:</span>{" "}
                {t.summary.companyValue}
              </p>
              <p>
                <span className={textSoft}>{t.summary.period}:</span>{" "}
                {t.summary.periodValue}
              </p>
              <p>
                <span className={textSoft}>{t.summary.project}:</span>{" "}
                {t.summary.projectValue}
              </p>
              <p>
                <span className={textSoft}>{t.summary.process}:</span>{" "}
                {t.summary.processValue}
              </p>
              <p>
                <span className={textSoft}>{t.summary.meeting}:</span>{" "}
                {t.summary.meetingValue}
              </p>
            </div>
          </div>
        </section>

        <section className="reveal-section mb-16 grid gap-5 md:grid-cols-3">
          {projectInfo.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.label.en}
                className={`shine-card relative overflow-hidden rounded-3xl border p-5 transition duration-300 hover:-translate-y-1 hover:shadow-2xl sm:p-6 ${cardClass}`}
              >
                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-2xl bg-sky-300/10">
                  <Icon className="h-6 w-6 text-sky-400" />
                </div>
                <h2 className="mb-2 font-semibold text-sky-400">
                  {item.label[language]}
                </h2>
                <p className={`text-sm leading-6 ${textMuted}`}>
                  {item.value[language]}
                </p>
              </div>
            );
          })}
        </section>

        <section
          id="overview"
          className={`reveal-section mb-16 rounded-3xl border p-5 sm:p-6 lg:mb-20 ${cardClass}`}
        >
          <p className="mb-2 text-sm font-semibold text-sky-400">Overview</p>
          <h2 className="mb-4 text-2xl font-bold">{t.overview.title}</h2>

          <p className={`mb-6 text-sm leading-7 sm:text-base ${textMuted}`}>
            {t.overview.description}
          </p>

          <div className="grid gap-5 lg:grid-cols-3">
            <div className="rounded-2xl bg-sky-300/10 p-5">
              <h3 className="mb-3 font-semibold text-sky-400">
                {t.overview.problems}
              </h3>
              <ul className={`list-disc space-y-2 pl-5 text-sm leading-6 ${textMuted}`}>
                {t.overview.problemItems.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>

            <div className="rounded-2xl bg-sky-300/10 p-5">
              <h3 className="mb-3 font-semibold text-sky-400">
                {t.overview.goals}
              </h3>
              <ul className={`list-disc space-y-2 pl-5 text-sm leading-6 ${textMuted}`}>
                {t.overview.goalItems.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>

            <div className="rounded-2xl bg-sky-300/10 p-5">
              <h3 className="mb-3 font-semibold text-sky-400">
                {t.overview.workStyle}
              </h3>
              <ul className={`list-disc space-y-2 pl-5 text-sm leading-6 ${textMuted}`}>
                {t.overview.workStyleItems.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        <section id="timeline" className="reveal-section mb-16 lg:mb-20">
          <div className="mb-8">
            <p className="mb-2 text-sm font-semibold text-sky-400">
              {t.timeline.eyebrow}
            </p>
            <h2 className="text-3xl font-bold">{t.timeline.title}</h2>
            <p className={`mt-3 max-w-3xl text-sm leading-7 sm:text-base ${textMuted}`}>
              {t.timeline.description}
            </p>
          </div>

          <div className="relative">
            <div className="absolute left-4 top-0 hidden h-full w-px bg-gradient-to-b from-sky-400/0 via-sky-400/40 to-sky-400/0 md:block" />

            <div className="grid gap-5">
              {timelineItems.map((item, index) => {
                const Icon = item.icon;
                return (
                  <article
                    key={`${item.month.en}-${item.title.en}`}
                    className="relative grid gap-4 md:grid-cols-[48px_1fr]"
                  >
                    <div className="hidden md:flex">
                      <div className="z-10 flex h-9 w-9 items-center justify-center rounded-full border border-sky-300/30 bg-[#0f172a] shadow-lg shadow-sky-500/10">
                        <Icon className="h-4 w-4 text-sky-400" />
                      </div>
                    </div>

                    <div
                      className={`shine-card group relative overflow-hidden rounded-3xl border p-5 transition duration-300 hover:-translate-y-1 hover:shadow-2xl sm:p-6 ${cardClass}`}
                    >
                      <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
                        <div className="flex gap-4">
                          <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-sky-300/10 md:hidden">
                            <Icon className="h-6 w-6 text-sky-400" />
                          </div>

                          <div>
                            <div className="mb-2 flex flex-wrap items-center gap-2">
                              <span className="rounded-full bg-sky-300/10 px-3 py-1 text-xs font-semibold text-sky-400">
                                {item.month[language]}
                              </span>
                              <span className={`rounded-full px-3 py-1 text-xs ${chipClass}`}>
                                {item.type[language]}
                              </span>
                            </div>

                            <h3 className="text-lg font-bold sm:text-xl">
                              {item.title[language]}
                            </h3>

                            <p className={`mt-2 text-sm leading-6 ${textMuted}`}>
                              {item.description[language]}
                            </p>
                          </div>
                        </div>

                        <span className={`text-sm font-semibold ${textSoft}`}>
                          0{index + 1}
                        </span>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        <section id="ux" className="reveal-section mb-20">
          <div className="mb-8">
            <p className="mb-2 text-sm text-sky-400">{t.ux.eyebrow}</p>
            <h2 className="text-3xl font-bold">{t.ux.title}</h2>
            <p className={`mt-3 max-w-3xl text-sm leading-7 sm:text-base ${textMuted}`}>
              {t.ux.description}
            </p>
          </div>

          <div className="grid gap-6">
            {uxProcess.map((item) => {
              const Icon = item.icon;
              return (
                <article
                  key={item.title.en}
                  className={`shine-card group relative overflow-hidden rounded-3xl border transition duration-300 hover:-translate-y-1 hover:shadow-2xl ${cardClass}`}
                >
                  <div className="grid gap-0 lg:grid-cols-[0.95fr_1.05fr]">
                    <button
                      type="button"
                      onClick={() =>
                        openPreview({
                          src: item.image,
                          title: item.title[language],
                        })
                      }
                      className={`group p-3 text-left sm:p-4 ${imageBg}`}
                    >
                      <div className="relative overflow-hidden rounded-2xl">
                        <img
                          src={item.image}
                          alt={item.title[language]}
                          className="protected-image h-auto max-h-[460px] w-full object-contain transition duration-300 group-hover:scale-[1.02]"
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

                    <div className="p-6 sm:p-8">
                      <div className="mb-5 flex flex-wrap items-center gap-3">
                        <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-sky-300/10">
                          <Icon className="h-6 w-6 text-sky-400" />
                        </div>
                        <div>
                          <p className="text-sm font-semibold text-sky-400">
                            Step {item.step}
                          </p>
                          <h3 className="text-2xl font-bold">
                            {item.title[language]}
                          </h3>
                        </div>
                      </div>

                      <p className={`mb-5 text-sm leading-7 sm:text-base ${textMuted}`}>
                        {item.description[language]}
                      </p>

                      <div className="flex flex-wrap gap-2">
                        {item.highlights[language].map((highlight) => (
                          <span
                            key={highlight}
                            className={`rounded-full px-3 py-1.5 text-xs sm:text-sm ${chipClass}`}
                          >
                            {highlight}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </section>

        <section
          id="testing"
          className={`reveal-section mb-16 rounded-3xl border p-5 sm:p-6 lg:mb-20 ${cardClass}`}
        >
          <p className="mb-2 text-sm font-semibold text-sky-400">
            {t.testing.eyebrow}
          </p>
          <h2 className="mb-3 text-2xl font-bold">{t.testing.title}</h2>
          <p className={`mb-6 max-w-3xl text-sm leading-7 sm:text-base ${textMuted}`}>
            {t.testing.description}
          </p>

          <div className="grid gap-4 lg:grid-cols-[0.9fr_0.55fr_1.05fr]">
            <button
              type="button"
              onClick={() =>
                setPreviewImage({
                  src: "/usability-test.png",
                  title: t.testing.title,
                })
              }
              className={`group rounded-3xl p-3 text-left ${imageBg}`}
            >
              <div className="relative flex h-[260px] items-center justify-center overflow-hidden rounded-2xl border border-sky-300/15 bg-sky-300/10 sm:h-[300px] lg:h-[320px]">
                <img
                  src="/usability-test.png"
                  alt={t.testing.title}
                  className="protected-image h-full w-full object-contain transition duration-300 group-hover:scale-[1.02]"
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

            <div className="flex flex-col justify-center rounded-3xl bg-sky-300/10 p-5 text-center sm:p-6">
              <p className={textSoft}>{t.testing.score}</p>
              <p className="mt-2 text-5xl font-black text-sky-400 sm:text-6xl">
                74.8
              </p>
              <p className={`mt-2 text-sm ${textMuted}`}>{t.testing.level}</p>
            </div>

            <div className="rounded-3xl bg-sky-300/10 p-5 sm:p-6">
              <h3 className="mb-4 flex items-center gap-2 font-semibold text-sky-400">
                <Users className="h-5 w-5" />
                {t.testing.tested}
              </h3>
              <ul className={`space-y-3 text-sm leading-6 sm:text-base ${textMuted}`}>
                {t.testing.items.map((item) => (
                  <li key={item} className="flex gap-3">
                    <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-sky-400" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        <section id="ui" className="reveal-section mb-20">
          <div className="mb-8">
            <p className="mb-2 text-sm text-sky-400">{t.ui.eyebrow}</p>
            <h2 className="text-3xl font-bold">{t.ui.title}</h2>
            <p className={`mt-3 max-w-3xl text-sm leading-7 sm:text-base ${textMuted}`}>
              {t.ui.description}
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-2">
            {uiWorks.map((item) => (
              <article
                key={item.title.en}
                className={`shine-card group relative overflow-hidden rounded-3xl border transition duration-300 hover:-translate-y-1 hover:shadow-2xl ${cardClass}`}
              >
                <button
                  type="button"
                  onClick={() =>
                    openPreview({
                      src: item.image,
                      title: item.title[language],
                    })
                  }
                  className={`group block w-full p-3 text-left sm:p-4 ${imageBg}`}
                >
                  <div className="relative overflow-hidden rounded-2xl">
                    <img
                      src={item.image}
                      alt={item.title[language]}
                      className="protected-image h-auto max-h-[420px] w-full object-contain transition duration-300 group-hover:scale-[1.02]"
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

                <div className="p-5 sm:p-6">
                  <h3 className="mb-2 text-xl font-bold">
                    {item.title[language]}
                  </h3>
                  <p className={`mb-4 text-sm leading-6 ${textMuted}`}>
                    {item.description[language]}
                  </p>

                  <div className="flex flex-wrap gap-2">
                    {item.tags.map((tag) => (
                      <span key={tag} className={`rounded-full px-3 py-1 text-xs ${chipClass}`}>
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section
          id="result"
          className={`reveal-section rounded-3xl border p-5 sm:p-6 ${cardClass}`}
        >
          <div className="mb-5 flex items-center gap-3">
            <ClipboardCheck className="h-7 w-7 text-sky-400" />
            <div>
              <p className="text-sm font-semibold text-sky-400">
                {t.result.eyebrow}
              </p>
              <h2 className="text-2xl font-bold">{t.result.title}</h2>
            </div>
          </div>

          <div className="grid gap-3 md:grid-cols-2">
            {outcomes[language].map((item) => (
              <div key={item} className="flex gap-3 rounded-2xl bg-sky-300/10 p-4">
                <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-sky-400" />
                <p className={`text-sm leading-6 ${textMuted}`}>{item}</p>
              </div>
            ))}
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