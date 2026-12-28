import { useRef } from "react";
import { ArrowUpRight, X } from "lucide-react";
import { certificates } from "../data/experience";
import PortfolioSection from "./PortfolioSection";

export function Certificate({ certificate, compact = false }) {
  const dialog = useRef(null);
  const { title, issuer, image, description, date } = certificate;
  return (
    <>
      <button type="button" onClick={() => dialog.current.showModal()}
        className={compact
          ? "inline-flex items-center gap-2 text-[#c9c9ec] hover:underline text-left"
          : "flex flex-col text-left bg-[#090909] rounded-xl border border-white/15 hover:border-white/40 overflow-hidden group"}>
        {compact ? (
          <>{title} <ArrowUpRight size={16} className="shrink-0" /></>
        ) : (
          <>
            <span className="flex items-center justify-center w-full h-64 bg-[#141414] p-4">
              <img src={image} alt="" loading="lazy" className="h-full w-full object-contain group-hover:scale-[1.03] transition-transform" />
            </span>
            <span className="p-5 flex flex-col flex-1 gap-3">
              <span className="text-lg font-semibold">{title}</span>
              <span className="text-white/70 text-sm leading-relaxed">{description}</span>
              <span className="text-white/60 text-sm mt-auto pt-2">{issuer} · {date}</span>
            </span>
          </>
        )}
      </button>
      <dialog ref={dialog} aria-label={title} onClick={(event) => {
        if (event.target === dialog.current) dialog.current.close();
      }} className="m-auto bg-[#111] text-white rounded-xl border border-white/20 w-[94vw] max-w-4xl max-h-[94dvh] backdrop:bg-black/85 backdrop:backdrop-blur-sm">
        <div className="p-4 sm:p-6">
          <div className="flex justify-between items-start gap-4 mb-4">
            <div>
              <h3 className="font-semibold text-lg">{title}</h3>
              <p className="text-sm text-white/60">{issuer} · {date}</p>
            </div>
            <button aria-label="Close preview" className="p-2 rounded-lg hover:bg-white/10" onClick={() => dialog.current.close()}><X /></button>
          </div>
          <a href={image} target="_blank" rel="noreferrer" className="flex flex-col items-center gap-3 text-sm">
            <img src={image} loading="lazy" alt={title} className="max-h-[65dvh] object-contain" />
            <span className="flex gap-2 items-center">Open full size <ArrowUpRight size={16} /></span>
          </a>
        </div>
      </dialog>
    </>
  );
}

export default function Certificates({ full = false }) {
  return (
    <PortfolioSection full={full} title="Certificates" route="/certificates" summary="Letters of appreciation, courses and events.">
      <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-4 px-5 md:px-10 py-8">
        {certificates.map((item) => <Certificate key={item.image} certificate={item} />)}
      </div>
    </PortfolioSection>
  );
}
