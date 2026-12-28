import { CodeXml, GraduationCap, ShieldCheck, Trophy, Users } from "lucide-react";

export const kanpurLetter = {
  title: "Letter of Appreciation · Kanpur Nagar Police",
  image: "/kanpur-nagar-appreciation.jpg",
  issuer: "Police Commissionerate, Kanpur Nagar",
  date: "May 25, 2026",
  description: "The Additional DCP (Crime) recognized my contribution to the Kanpur Nagar Cyber Crime Monitoring System Portal.",
};

const apgcLetter = {
  title: "Letter of Appreciation · APGC Conference",
  image: "https://res.cloudinary.com/dwfwpivrm/image/upload/v1763626476/APGC_o8iqsb.jpg",
  issuer: "GLA University, Mathura",
  date: "2025",
  description: "Recognized for building and deploying the conference website.",
};

const hackathon = {
  title: "Smart India Hackathon · Participation",
  image: "https://res.cloudinary.com/dwfwpivrm/image/upload/v1763626473/SIH_io2ae2.jpg",
  issuer: "GLA University, Mathura",
  date: "2025",
  description: "Participated in the university’s internal Smart India Hackathon.",
};

export const certificates = [
  kanpurLetter,
  {
    title: "Next.js Course Completion",
    image: "/next-js-gfg.png",
    issuer: "GeeksforGeeks",
    date: "2026",
    description: "Completed the GeeksforGeeks Next.js course.",
  },
  hackathon,
  apgcLetter,
];

export const experiences = [
  {
    title: "Software Developer",
    company: kanpurLetter.issuer,
    type: "Development",
    icon: ShieldCheck,
    dates: "May 2026",
    description: "I worked on case management and data analysis for the Kanpur Nagar Cyber Crime Monitoring System Portal. It helps police staff track cases and analyze reports across the commissionerate.",
    certificate: kanpurLetter,
  },
  {
    title: "Open Source Contributor",
    company: "GirlScript Summer of Code",
    type: "Open Source",
    icon: Users,
    dates: "2026",
    description: "I worked with maintainers to resolve issues, implement features, improve documentation and review changes through pull requests.",
    credential: "https://drive.google.com/file/d/14zi9Dbf4pPp1aPq6v6tFqKI_v08WIc89/view?usp=sharing",
  },
  {
    title: "Advanced Software Engineering",
    company: "Walmart Global Tech via Forage",
    type: "Job Simulation",
    icon: GraduationCap,
    dates: "February 2026",
    description: "I completed a virtual program in system design and algorithm optimization, using trees, graphs and hash maps to solve programming tasks.",
    credential: "https://drive.google.com/file/d/1QF7BqnO357O-z-QVfOnv8RGlSNM5D8BW/view?usp=drive_link",
  },
  {
    title: "Smart India Hackathon",
    company: hackathon.issuer,
    type: "Hackathon",
    icon: Trophy,
    dates: "2025 · 48 hours",
    description: "I participated in GLA University’s internal hackathon, working with React, Node.js, Express, MongoDB and the Gemini API.",
    certificate: hackathon,
  },
  {
    title: "Frontend Developer · APGC Conference",
    company: apgcLetter.issuer,
    type: "Internship",
    icon: CodeXml,
    dates: "March – June 2025",
    description: "I built and deployed the website for the Astroparticle Physics, Gravitation and Cosmology conference. Attendees could register, check schedules and read announcements on mobile and desktop.",
    tech: ["React", "Tailwind CSS", "Vercel", "GitHub"],
    certificate: apgcLetter,
  },
];
