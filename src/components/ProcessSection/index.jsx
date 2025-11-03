import LaunchCallImg from "../../assets/launch-call.png";
import LaunchPlanImg from "../../assets/launch-plan.png";
import LaunchSprintImg from "../../assets/launch-sprint.png";
import LaunchDeliveryImg from "../../assets/launch-delivery.png";
import LaunchSupportImg from "../../assets/launch-support.png";

const PROCESS_STEPS = [
  {
    id: "01",
    title: "Launch Call",
    image: LaunchCallImg,
  },
  {
    id: "02",
    title: "Launch Plan",
    image: LaunchPlanImg,
  },
  {
    id: "03",
    title: "Launch Sprint",
    image: LaunchSprintImg,
  },
  {
    id: "04",
    title: "Launch Delivery",
    image: LaunchDeliveryImg,
  },
  {
    id: "05",
    title: "Launch Support",
    image: LaunchSupportImg,
  },
];

const ProcessSection = () => {
  return (
    <section
      id="our-process"
      className="bg-white pb-16 pt-14 sm:pb-20 sm:pt-20 lg:pb-24 lg:pt-24"
    >
      <div className="mx-auto flex w-[min(92vw,1200px)] flex-col items-center text-center px-4 sm:px-6 lg:px-8">
        <span className="inline-flex items-center gap-2 rounded-full border border-[#dbe9ff] bg-white px-4 py-1.5 text-xs font-semibold text-black shadow-[0_12px_32px_rgba(36,103,255,0.12)] sm:text-sm">
          <span className="inline-flex h-3 w-3 items-center justify-center rounded-full bg-[#2467ff] shadow-[0_0_0_6px_rgba(36,103,255,0.18)]" />
          Our Process
        </span>

        <h2 className="mt-6 text-[1.55rem] font-semibold leading-tight text-[#101828] sm:text-[1.5rem] lg:text-[1.8rem]">
          The LaunchPad Process
        </h2>
        <p className="mt-3 max-w-[620px] font-medium text-[0.95rem] text-[#525252] sm:text-base">
          A transparent, founder-friendly journey from idea to live MVP in just{" "}
          <span className="font-bold">2 weeks</span>.
        </p>
      </div>

      <div className="mx-auto mt-12 w-[min(92vw,1200px)] px-4 sm:px-6 lg:px-8">
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {PROCESS_STEPS.slice(0, 3).map(({ id, title, image }) => (
            <article
              key={id}
              className="group flex flex-col rounded-[18px] bg-white p-4 shadow-[0_8px_24px_rgba(100,116,139,0.12)]"
            >
              <div className="w-full overflow-hidden rounded-[14px] bg-[#e8f1ff]">
                <img
                  src={image}
                  alt={title}
                  className="h-auto w-full object-cover transition-transform duration-300 group-hover:scale-105"
                />
              </div>
            </article>
          ))}
        </div>

        <div className="mt-6 grid gap-6 sm:grid-cols-2">
          {PROCESS_STEPS.slice(3).map(({ id, title, image }) => (
            <article
              key={id}
              className="group flex flex-col rounded-[18px] bg-white p-4 shadow-[0_8px_24px_rgba(100,116,139,0.12)]"
            >
              <div className="w-full overflow-hidden rounded-[14px] bg-[#e8f1ff]">
                <img
                  src={image}
                  alt={title}
                  className="h-auto w-full object-cover transition-transform duration-300 group-hover:scale-105"
                />
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProcessSection;
