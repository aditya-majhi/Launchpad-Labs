import MvpPackageImg from "../../assets/mvp-package.png";
import IntegrationsImg from "../../assets/integrations.png";
import ModernStackImg from "../../assets/modern-stack.png";

const FEATURES = [
  {
    title: "MVP Package",
    description:
      "Everything you need SaaS, web app, or landing page build and launch-ready in 2 weeks.",
    image: MvpPackageImg,
    alt: "MVP package illustration",
  },
  {
    title: "Integrations",
    description:
      "Payments, logins, emails & more. We connect everything so you’re ready to onboard users from day one.",
    image: IntegrationsImg,
    alt: "Integrations illustration",
  },
  {
    title: "Modern Stack",
    description:
      "Built with the latest tech and AI delivering speed, stability, and scalability for real growth.",
    image: ModernStackImg,
    alt: "Modern stack illustration",
  },
];

const FeaturesSection = () => {
  return (
    <section
      id="why-launchpad"
      className="features-section relative bg-white pb-20 pt-16 sm:pb-24 sm:pt-20 lg:pb-28 lg:pt-24"
    >
      <div className="mx-auto flex w-[min(92vw,1200px)] flex-col items-center text-center">
        <span className="inline-flex items-center gap-2 rounded-full border border-[#dfe9ff] bg-white px-4 py-1.5 text-xs font-semibold text-black shadow-[0_12px_32px_rgba(36,103,255,0.12)] sm:text-sm">
          <span className="inline-flex h-2.5 w-2.5 items-center justify-center rounded-full bg-[#2467ff] shadow-[0_0_0_6px_rgba(36,103,255,0.18)]" />
          Why LaunchPad Labs
        </span>

        <h2 className="mt-6 text-[1.55rem] font-semibold leading-tight text-[#111828] sm:text-[1.6rem] lg:text-[1.8rem]">
          Built faster Built smarter Built by founders
        </h2>
        <p className="mt-3 max-w-[640px] text-[0.95rem] text-[#525252] sm:text-base font-medium">
          MVPs built faster, smarter, and better – by founders who’ve done it
          before. We turn your idea into a launch-ready product in just{" "}
          <span className="font-bold text-[#333333]">2 weeks</span>, using
          modern tech and proven systems trusted by{" "}
          <span className="font-bold text-[#333333]">50+ funded startups</span>.
        </p>
      </div>

      <div className="mx-auto mt-12 grid w-[min(92vw,1200px)] gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {FEATURES.map(({ title, description, image, alt }) => (
          <article
            key={title}
            className="group relative flex flex-col rounded-2xl border border-transparent bg-white/95 p-px shadow-[0_10px_26px_rgba(26,32,44,0.12),0_0_18px_rgba(26,32,44,0.08)] backdrop-blur-[1px]"
          >
            <div className="flex h-full flex-col rounded-[14px] bg-white px-2 pb-7 pt-2 text-center">
              <div className="mx-auto mb-6 w-full rounded-xl bg-[#e8f1ff]">
                <img
                  src={image}
                  alt={alt}
                  className="w-full rounded-lg object-cover object-center"
                />
              </div>

              <h3 className="text-[1.05rem] font-semibold text-[#404040] sm:text-[1.1rem]">
                {title}
              </h3>
              <p className="mt-3 text-[0.95rem] leading-relaxed text-[#474545] sm:text-base">
                {description}
              </p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
};

export default FeaturesSection;
