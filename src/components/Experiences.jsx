import { useState } from "react";
import { ArrowUpRight, ChevronDown } from "lucide-react";
import { experiences } from "../data/experience";
import { Certificate } from "./Certificates";
import PortfolioSection from "./PortfolioSection";

const filters = ["All", ...new Set(experiences.map((item) => item.type))];

function Experience({ item, full }) {
  const [open, setOpen] = useState(false);
  const Icon = item.icon;
  const heading = (
    <>
      <Icon aria-hidden="true" className="text-[#b2b2d8] shrink-0 mt-1" size={28} />
      <span className="flex-1">
        <span className="block font-semibold text-xl md:text-2xl">{item.title}</span>
        <span className="block text-sm md:text-base text-white/65 mt-1">{item.company} · {item.dates}</span>
      </span>
      <span className="hidden lg:block bg-white/5 px-3 py-1 rounded-md border border-white/15 text-sm">{item.type}</span>
    </>
  );
  return (
    <article className="py-7 border-b last:border-0 border-white/15">
      {full ? (
        <h2 className="flex items-start gap-4">{heading}</h2>
      ) : (
        <button className="flex w-full items-start text-left gap-4" aria-expanded={open} onClick={() => setOpen(!open)}>
          {heading}
          <ChevronDown className={open ? "rotate-180" : ""} />
        </button>
      )}
      {(full || open) && (
        <div className="mt-4 sm:ml-11 max-w-3xl space-y-4">
          <p className="text-white/75 leading-relaxed">{item.description}</p>
          {item.tech && <p className="text-white/60 text-sm">{item.tech.join(" · ")}</p>}
          {item.certificate ? (
            <Certificate compact certificate={item.certificate} />
          ) : (
            <a href={item.credential} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 text-[#c9c9ec] hover:underline">
              View certificate <ArrowUpRight size={16} />
            </a>
          )}
        </div>
      )}
    </article>
  );
}

export default function Experiences({ full = false }) {
  const [filter, setFilter] = useState("All");
  return (
    <PortfolioSection full={full} title="Experience" route="/experience" summary="Development work, open source and training.">
      <div className="px-5 md:px-10">
        {full && (
          <div className="flex flex-wrap gap-2 pt-7" role="group" aria-label="Experience types">
            {filters.map((type) => (
              <button key={type} aria-pressed={filter === type} onClick={() => setFilter(type)}
                className="rounded-full px-4 py-2 text-sm text-white/65 hover:text-white aria-pressed:bg-[#242427] aria-pressed:text-white">
                {type}
              </button>
            ))}
          </div>
        )}
        {experiences.filter((item) => filter === "All" || item.type === filter).map((item) => (
          <Experience key={item.title} item={item} full={full} />
        ))}
      </div>
    </PortfolioSection>
  );
}
