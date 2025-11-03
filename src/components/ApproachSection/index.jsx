import { Check, X } from "lucide-react";

const CONS = [
  "Months of Planning",
  "Too Many Cooks",
  "Design-Then-Build Bottlenecks",
  "Huge Upfront Fees",
  "Complex Tech Setup",
];

const PROS = [
  "2-Week Launch System",
  "Focused Founder-Led Pods",
  "Real-Time Prototyping",
  "Flat $4,997 Transparent Pricing",
  "Modern, Scalable Stack",
];

const ApproachSection = () => {
  return (
    <section className="bg-[#F3F7F8] pb-16 pt-14 sm:pb-20 sm:pt-20 lg:pb-24 lg:pt-24">
      <div className="mx-auto flex w-[min(92vw,1160px)] flex-col items-center text-center">
        <span className="inline-flex items-center gap-2 rounded-full border border-[#dbe9ff] bg-white px-4 py-1.5 text-xs font-semibold text-black shadow-[0_12px_32px_rgba(36,103,255,0.12)] sm:text-sm">
          <span className="inline-flex h-3 w-3 items-center justify-center rounded-full bg-[#2467ff] shadow-[0_0_0_6px_rgba(36,103,255,0.18)]" />
          Our Approach
        </span>

        <h2 className="mt-6 text-[1.55rem] font-semibold leading-tight text-[#101828] sm:text-[1.5rem] lg:text-[1.8rem]">
          Why founders launch faster with LaunchPad Labs
        </h2>

        <div className="mt-12 grid w-full justify-items-center gap-4 lg:grid-cols-2 lg:gap-6">
          <article className="flex w-full max-w-[458px] flex-col rounded-2xl border-[3px] border-dashed border-[#FFACAC] bg-white px-7 py-8 text-left shadow-[0_10px_28px_rgba(15,23,42,0.08)] sm:px-8 sm:py-9 min-h-[411px]">
            <span className="mx-auto inline-flex items-center rounded-full bg-white shadow-[0_10px_26px_rgba(26,32,44,0.12),0_0_18px_rgba(26,32,44,0.08)] px-5 py-2 text-sm font-semibold text-[#1f2937]">
              Traditional Development
            </span>

            <ul className="mt-8 space-y-5">
              {CONS.map((item) => (
                <li
                  key={item}
                  className="flex items-center gap-4 text-[0.98rem] font-medium text-black"
                >
                  <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-[#FFD4D4] text-[#FF0B0B] shadow-[0_4px_10px_rgba(240,68,56,0.15)]">
                    <X size={18} strokeWidth={4} />
                  </span>
                  {item}
                </li>
              ))}
            </ul>
          </article>

          <article className="flex w-full max-w-[458px] flex-col rounded-2xl border-[3px] border-dashed border-[#55E294] bg-white px-7 py-8 text-left shadow-[0_10px_28px_rgba(15,23,42,0.08)] sm:px-8 sm:py-9 min-h-[411px]">
            <span className="mx-auto inline-flex items-center rounded-full bg-white shadow-[0_10px_26px_rgba(26,32,44,0.12),0_0_18px_rgba(26,32,44,0.08)] px-5 py-2 text-sm font-semibold text-[#1f2937]">
              LaunchPad Labs Approach
            </span>

            <ul className="mt-8 space-y-5">
              {PROS.map((item) => (
                <li
                  key={item}
                  className="flex items-center gap-4 text-[0.98rem] font-medium text-black"
                >
                  <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-linear-to-br from-[#c4ffd0] via-[#88f794] to-[#5BF36D] text-[#26A400] shadow-[0_4px_12px_rgba(91,243,109,0.22)]">
                    <Check size={18} strokeWidth={4} />
                  </span>
                  {item}
                </li>
              ))}
            </ul>
          </article>
        </div>

        <button
          type="button"
          className="flex mt-8 items-center justify-center rounded-[31px] border-0 bg-linear-to-b from-[#003BB9] to-[#0F93FF] px-6 py-3 text-[15px] font-bold text-white transition-transform hover:-translate-y-0.5"
        >
          Book My Free MVP Call
        </button>
      </div>
    </section>
  );
};

export default ApproachSection;
