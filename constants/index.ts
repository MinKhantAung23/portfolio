export const NAV_LINKS = ["Home", "Projects", "Skills", "About", "Contact"];

export const HERO_CONTENT = {
  greeting: "SYSTEM_READY",
  name: "Min Khant Aung",
  highlightText: "Full-stack Developer",
  subheading:
    "Building the next generation of web applications. Dedicated to crafting fast, secure, and intuitive digital solutions that turn visionary ideas into functional code.",
  status: "Available for new projects",
  ctaPrimary: "View Projects",
  ctaSecondary: "Download CV",
};

// export const SKILLS = [
//   { name: "React", icon: "react-icon" },
//   { name: "Next.js", icon: "next-icon" },
//   { name: "Tailwind", icon: "tailwind-icon" },
//   { name: "TypeScript", icon: "ts-icon" },
//   { name: "Node.js", icon: "node-icon" },
// ];

export const PROJECTS = [
  {
    id: 1,
    title: "RedCloudHub Anime Movies",
    description: "Real based anime recommendation website.",
    tech: ["React", "Tailwind CSS", "Redux Toolkit", "Jika API"],
    link: "https://redcloudhub.netlify.app",
    image: "/redcloudhub.png",
    challenges:
      "Integrating the Jika API for dynamic content and optimizing performance for a seamless user experience.",
  },
  {
    id: 2,
    title: "The MovieUniverse",
    description: "Real-time analytics for movies data.",
    tech: ["React", "Tailwind CSS", "Redux Toolkit", "ShadCN UI", "TMDB API"],
    link: "https://themoviesuniverse.netlify.app/",
    image: "/themovieuniverse.png",
    challenges:
      "Integrating the TMDB API for dynamic content and optimizing performance for a seamless user experience.",
  },
  {
    id: 3,
    title: "Project Management System",
    description:
      "This project focused on managing tasks, teams, and projects timelines effectively.",
    tech: ["Laravel", "React", "Tailwind CSS", "MySQL", "Inertia.js"],
    link: null,
    image: "/project-management.png",
    challenges:
      "This project helped me to gain hands-on experience with Laravel’s backend logic, React’s dynamic UI, and Tailwind CSS for a sleek design.While building this project, I learned the basics of Inertia.js.",
  },
  {
    id: 4,
    title: "Face Cropper App",
    description: "Face detection and cropping images app.",
    tech: ["ReactJs", "face-api.js", "TypeScript", "jszip"],
    link: "https://facecropapp.netlify.app/",
    image: "/face-crop-app.png",
    challenges:
      "Integrating the face-api.js library for accurate face detection and cropping, while ensuring optimal performance and folder or zip or file download functionality.",
  },
  {
    id: 5,
    title: "MaharJade",
    description: "Card Register Website for jade markets.",
    tech: ["React", "Tailwind CSS", "Redux Toolkit", "Material UI"],
    link: null,
    image: "/maharjade.png",
    challenges:
      "Real data integration and optimizing performance for thousands of card registration and complex search , filtering and sorting functionality for admin dashboards.",
  },
  {
    id: 6,
    title: "Profile Website",
    description: "Profile website for a software service company.",
    tech: ["NextJs", "Tailwind CSS", "Framer Motion"],
    link: null,
    image: "/luuminphyo.png",
    challenges: "No specific challenges were identified for this project.",
  },
];
