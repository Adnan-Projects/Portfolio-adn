export interface Project {
  id: string;
  title: string;
  description: string;
  longDescription?: string;
  image?: string;
  technologies: string[];
  liveUrl?: string;
  githubUrl?: string;
  caseStudyUrl?: string;
  featured: boolean;
  status: "placeholder" | "live" | "wip";
}

export const projects: Project[] = [
  {
    id: "pocketai",
    title: "PocketAI — Offline AI Expense Tracker",
    description:
      "A privacy-focused Android expense management application that automatically detects and categorizes financial transactions using on-device AI from SMS.",
    longDescription:
      "PocketAI is a privacy-focused Android expense management application that automatically detects and categorizes financial transactions using on-device AI, while keeping financial data stored locally on the user's device. The architecture separates deterministic financial-data extraction from AI classification.",
    image: "/images/pocketai.png",
    technologies: ["Kotlin", "Jetpack Compose", "On-Device AI", "SQLite"],
    githubUrl: "https://github.com/Adnan-Projects/pocketai",
    featured: true,
    status: "live",
  },
  {
    id: "talentbridge",
    title: "TalentBridge",
    description:
      "TalentBridge is a social-impact platform connecting underprivileged children's talents with volunteers and sponsors through mentorship, donations, and opportunities for growth.",
    longDescription:
      "TalentBridge is a social-impact platform designed to empower orphaned and underprivileged children by connecting their talents with opportunities. The platform bridges the gap between talented children and volunteers or sponsors who can provide sports equipment, musical instruments, educational resources, and personalized tutoring. It features an interactive admin dashboard for managing students, volunteers, sponsors, donations, and intelligent volunteer-student matching based on skills and interests.",
    image: "/images/talentbridge.png",
    technologies: ["Next.js", "React", "Tailwind CSS", "JavaScript","Framer Motion"],
    githubUrl: "https://github.com/Adnan-Projects/talentbridge",
    liveUrl: "https://talentbridge-brown.vercel.app/",
    featured: true,
    status: "live",
  },
  {
    id: "project-3",
    title: "Project Coming Soon",
    description:
      "Details about one of my upcoming projects will be added here. This card is a placeholder for future work.",
    technologies: ["LangChain", "Agents", "Docker", "AWS"],
    featured: false,
    status: "placeholder",
  },
];
