import { ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";
import { leetcode, profile } from "../data/profile";

const skills = [
  ["Languages", "JavaScript, TypeScript, Java, Python, SQL"],
  ["Web & desktop", "React, Next.js, Electron, Tailwind CSS"],
  ["Backend", "Node.js, Express, REST APIs, WebSockets, Socket.IO, BullMQ"],
  ["Data", "MongoDB, PostgreSQL, Redis, Supabase, Firebase"],
  ["AI & automation", "LangChain, RAG, vector search, AI agents, n8n"],
  ["Cloud & tools", "AWS EC2, Docker, Linux, Git, GitHub Actions, PM2"],
];

export default function About() {
  return (
    <section className="bg-black text-white border border-white/20 font-space">
      <header className="px-6 md:px-10 h-[75px] border-white/20 border-b flex justify-between items-center">
        <h2 className="text-2xl md:text-4xl font-bold">About Me</h2>
        <Link to="/resume" className="bg-[#1C1C1F] px-4 py-2 rounded-lg border border-white/10 hover:border-white/30 text-sm md:text-base">
          View resume
        </Link>
      </header>
      <div className="px-6 md:px-10 py-8 md:py-12">
        <p className="text-lg md:text-xl leading-relaxed text-white/80 max-w-4xl">
          I’m Sumit Kumar, a full-stack developer from {profile.location}. I’m studying Computer Science and Engineering at GLA University in Mathura.
          I build web apps with the MERN stack and desktop tools with Electron. My work on Sumora AI combines real-time voice interviews with questions tailored to a candidate’s résumé.
        </p>
        <p className="mt-5 text-[#c4c4e1]">B.Tech · August 2024 – August 2028 (expected) · CGPA 7.98/10</p>
        <dl className="grid sm:grid-cols-2 gap-x-10 gap-y-5 mt-9 max-w-5xl">
          {skills.map(([area, tools]) => (
            <div key={area}>
              <dt className="font-semibold">{area}</dt>
              <dd className="mt-1 text-gray-400">{tools}</dd>
            </div>
          ))}
        </dl>
        <div className="flex flex-wrap gap-6 mt-9">
          {[["GitHub", profile.github], ["LinkedIn", profile.linkedin], ["LeetCode", leetcode]].map(([label, url]) => (
            <a key={label} href={url} target="_blank" rel="noreferrer" className="flex items-center gap-1 hover:text-[#b2b2d8]">
              {label} <ArrowUpRight size={18} />
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
