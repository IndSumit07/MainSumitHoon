import { ArrowLeft } from "lucide-react";
import { Link } from "react-router-dom";

export default function PortfolioSection({ title, route, summary, full, children }) {
  if (!full) {
    return (
      <section className="bg-black text-white border border-white/20 font-space">
        <header className="px-6 md:px-10 h-[75px] border-b border-white/20 flex items-center justify-between">
          <h2 className="text-2xl md:text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-white to-gray-400">
            {title}
          </h2>
          <Link to={route} className="bg-[#1C1C1F] px-4 py-2 rounded-lg border border-white/10 hover:border-white/30 text-sm md:text-base">
            See all
          </Link>
        </header>
        {children}
      </section>
    );
  }

  return (
    <main className="w-full max-w-7xl mx-auto border-x border-white/20 min-h-screen bg-black font-space">
      <header className="px-6 md:px-16 py-10 flex flex-wrap justify-between gap-6 items-center border-b border-white/20">
        <div>
          <h1 className="text-4xl md:text-6xl lg:text-8xl font-bold">{title}</h1>
          <p className="text-base md:text-xl text-white/65 mt-4">{summary}</p>
        </div>
        <Link to="/" className="flex items-center gap-3 border border-white/50 px-4 py-2 rounded-xl hover:bg-white hover:text-black transition-colors">
          <ArrowLeft size={20} /> Back
        </Link>
      </header>
      {children}
    </main>
  );
}
