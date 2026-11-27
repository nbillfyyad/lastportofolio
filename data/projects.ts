export interface ProjectItem {
  id: number;
  slug: string;
  title: string;
  category: "Full-Stack" | "Frontend" | "System" | "Motion Graphic" | "Web Development";
  year: string;
  role: string;
  image: string;
  video?: string;
  shortDesc: string;
  fullDesc: string;
  architecture: string;
  highlights: string[];
  challenges: string;
  solution: string;
  tech: string[];
  github: string;
  demo: string;
}

export const PROJECTS: ProjectItem[] = [
  {
    id: 1,
    slug: "kai-motion-graphic",
    title: "KAI Motion Graphic",
    category: "Motion Graphic",
    year: "2025",
    role: "Motion Graphic Designer",
    image: "/KAI.jpeg",
    video: "/KAI.mp4",
    shortDesc:
      "A motion graphics showcase for KAI’s brand identity and visual concept.",
    fullDesc:
      "A motion graphics project featuring transition animations, typography, and visual composition with a KAI theme.",
    architecture:
      "Creating storyboards, setting animation timing, and compositing visual layers through to exporting in MP4 format.",
    highlights: [
      "Synchronized movements and smooth transitions",
      "Consistent color scheme and typography",
      "Export video ready for web display",
    ],
    challenges:
      "Maintaining visual clarity and smooth animation without making the video file size too large.",
    solution:
      "Set a balanced bitrate and export resolution so that the video plays smoothly in a browser.",
    tech: ["Motion Graphic", "Video Editing"],
    github: "#",
    demo: "#",
  },

  {
  id: 2, 
  slug: "memories-class-web",
  title: "Memories Class Web",
  category: "Full-Stack", 
  year: "2026",
  role: "Web Developer",
  image: "/memori.jpeg",
  shortDesc:
    "A TKJ class photo gallery website with a responsive layout and clean navigation.",
  fullDesc:
    "A web application serving as a memory archive for the TKJ class, featuring photo documentation, class moments, and the class’s identity in a modern and responsive interface.",
  architecture:
    "Built using a modern web-based modular component approach, with separate gallery and media asset data, and a responsive layout for both desktop and mobile displays.",
  highlights: [
    "Presents a structured record of the moments and identity of the TKJ class",
    "A responsive layout with smooth transitions and a focus on visual comfort",
    "Easily accessible directly via the deployed web link",
  ],
  challenges:
    "Keep page load times fast and ensure image composition remains proportional across different screen sizes when loading many photos of memories.",
  solution:
    "Optimize image file sizes, set up a responsive grid, and separate the content structure to keep pages fast and clean.",
  tech: ["Next.js", "React", "Tailwind CSS"],
  github: "#",
  demo: "https://memories-web-blond.vercel.app",
}
];