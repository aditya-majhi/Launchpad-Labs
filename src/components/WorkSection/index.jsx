import { ArrowUpRight } from "lucide-react";
import "./WorkSection.css";

const PROJECTS = [
  { name: "FitAI" },
  { name: "FinSub" },
  { name: "BillFlow" },
  { name: "LaunchOS" },
  { name: "ClinicPilot" },
  { name: "Shelfly" },
];

const WorkSection = () => {
  return (
    <section
      id="our-work"
      className="relative bg-[#f2f6f8] pb-16 pt-14 sm:pb-20 sm:pt-20 lg:pb-24 lg:pt-24"
    >
      <div className="mx-auto flex w-[min(94vw,1240px)] flex-col items-center text-center px-4 sm:px-6 lg:px-8">
        <span className="inline-flex items-center gap-2 rounded-full border border-[#d5e7ff] bg-white px-4 py-1.5 text-xs font-semibold text-black shadow-[0_12px_32px_rgba(26,86,219,0.12)] sm:text-sm">
          <span className="inline-flex h-2.5 w-2.5 items-center justify-center rounded-full bg-[#1a56db] shadow-[0_0_0_6px_rgba(26,86,219,0.18)]" />
          Our Work
        </span>

        <h2 className="mt-6 text-[1.55rem] font-semibold leading-tight text-[#111828] sm:text-[1.6rem] lg:text-[1.8rem]">
          Every product here went from idea to live in 2 weeks
        </h2>
        <p className="mt-3 text-[0.95rem] font-medium text-[#525252] sm:text-base">
          Built, launched, and loved by real users
        </p>
      </div>

      <div className="mt-12">
        <div className="work-scroll mx-auto w-[calc(100vw-2rem)] overflow-x-auto px-4 sm:px-6 lg:px-8">
          <div className="flex w-max gap-5 sm:gap-6 lg:gap-7">
            {PROJECTS.map(({ name }) => (
              <article
                key={name}
                className="flex h-[316px] w-[360px] flex-col rounded-2xl bg-white transition-transform duration-300 hover:-translate-y-1"
              >
                <div className="mx-3 mt-3 h-full rounded-lg bg-[#B9DDFB] shadow-[inset_0_0_0_1px_rgba(255,255,255,0.6)]" />
                <div className="mt-auto flex items-center justify-between rounded-b-2xl px-6 pb-4 pt-3">
                  <p className="text-[1rem] font-semibold text-[#2e3137]">
                    {name}
                  </p>
                  <ArrowUpRight
                    className="h-4 w-4 text-[#1f2937]"
                    strokeWidth={2.2}
                  />
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default WorkSection;
