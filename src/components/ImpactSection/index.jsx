const STATS = [
  {
    value: "$25M+",
    emphasis: "Raised",
    rest: "by founders who launched with us",
  },
  {
    value: "50+",
    emphasis: "MVPs Build",
    rest: "– live in market within 2 weeks",
  },
  {
    value: "5",
    emphasis: "Startups Acquired",
    rest: "after launching through LaunchPad Labs",
  },
];

const ImpactSection = () => {
  return (
    <section id="impact" className="bg-white py-14 sm:py-18 lg:py-24">
      <div className="mx-auto w-[min(92vw,1200px)]">
        <div className="flex flex-col items-center text-center">
          <span className="mb-6 inline-flex items-center gap-2 rounded-full border border-[#d7e5ff] bg-white px-4 py-1.5 text-xs font-semibold text-black shadow-[0_10px_30px_rgba(37,99,235,0.08)] sm:text-sm">
            <span className="inline-flex h-2.5 w-2.5 items-center justify-center rounded-full bg-[#2563eb] shadow-[0_0_0_6px_rgba(37,99,235,0.18)]" />
            Our Impact
          </span>

          <h2 className="text-[1.55rem] font-semibold leading-tight text-[#111828] sm:text-[1.5rem] lg:text-[1.8rem]">
            Fast launches Real results
          </h2>
        </div>

        <div className="mt-9 grid justify-items-center gap-3 sm:mt-10 sm:grid-cols-2 sm:gap-4 lg:grid-cols-3 lg:gap-4">
          {STATS.map(({ value, emphasis, rest }) => (
            <article
              key={emphasis}
              className="relative flex h-[246px] w-full max-w-[298px] flex-col rounded-[30px] bg-[linear-gradient(180deg,#8ec5ff_0%,#b8ddff_45%,rgba(184,221,255,0.25)_100%)] p-[5px]"
            >
              <div className="flex h-full flex-col items-center justify-center rounded-[25px] bg-[linear-gradient(180deg,#ecf4ff_0%,#f4f9ff_45%,#ffffff_100%)] px-6 text-center">
                <span className="text-[2.2rem] font-semibold leading-tight text-[#0f6bff] sm:text-[3.5rem]">
                  {value}
                </span>
                <p className="mt-5 text-[0.9rem] leading-relaxed text-[#3c4658] sm:text-[1rem] font-medium">
                  <span className="font-bold text-[#1f2937]">{emphasis}</span>{" "}
                  {rest}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ImpactSection;
