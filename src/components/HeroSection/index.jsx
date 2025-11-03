import HeroDecoration from "../../assets/hero-section.png";
import Logo from "../../assets/Logo.svg";
import CalendarImage from "../../assets/Book a call.png";
import QualcommLogo from "../../assets/qualcomm-logo.png";
import WalmartLogo from "../../assets/walmart-logo.png";
import AmazonLogo from "../../assets/amazon-logo.png";
import AdobeLogo from "../../assets/adobe-logo.png";
import DeloitteLogo from "../../assets/deloitte-logo.png";
import "./HeroSection.css";

const COMPANY_LOGOS = [
  { src: QualcommLogo, alt: "Qualcomm" },
  { src: WalmartLogo, alt: "Walmart" },
  { src: AmazonLogo, alt: "Amazon" },
  { src: AdobeLogo, alt: "Adobe" },
  { src: DeloitteLogo, alt: "Deloitte" },
];

const HeroSection = () => {
  return (
    <section className="hero-section relative flex flex-col items-center overflow-hidden bg-[#F3F7F8] pb-20 pt-12 sm:pt-16 lg:pb-24 xl:pb-28">
      <div className="pointer-events-none absolute left-1/2 top-0 hidden w-full -translate-x-1/2 justify-center [@media(min-width:1200px)]:flex">
        <img
          src={HeroDecoration}
          alt=""
          aria-hidden="true"
          className="z-0 w-[min(92vw,1200px)] max-w-[1200px] object-contain object-top"
        />
      </div>

      <div className="hero-inner relative z-10 mx-auto flex w-full max-w-[min(92vw,1400px)] flex-col items-center px-4 sm:px-6 lg:px-8">
        <div className="hero-content w-full max-w-[820px] text-center sm:max-w-[860px] lg:max-w-[900px] xl:max-w-[940px]">
          <div className="hero-pill mx-auto mb-8 flex w-max items-center gap-2 rounded-full border border-[#12d18e1f] bg-white px-5 py-1.5 text-xs font-semibold text-[#128b4a] shadow-[0_6px_24px_rgba(18,209,142,0.12)] sm:mb-9 sm:px-6 sm:py-2 sm:text-sm md:text-[15px] lg:mb-10">
            <span className="h-2.5 w-2.5 rounded-full bg-[#12d18e] shadow-[0_0_0_6px_rgba(18,209,142,0.24)]" />
            5 Founder booked the call this week
          </div>

          <h1 className="hero-heading mx-auto max-w-[760px] text-[28px] font-semibold leading-[1.14] text-[#050b18] sm:text-[34px] md:text-[42px] md:leading-[1.12] lg:text-[52px] lg:leading-[1.1] xl:text-[56px] 2xl:text-[58px]">
            We Build and{" "}
            <span className="mx-1 inline-flex align-middle">
              <img
                src={Logo}
                alt="LaunchPad Rocket"
                className="h-11 w-auto sm:h-12 md:h-14 lg:h-16 xl:h-[68px]"
              />
            </span>
            Launch Your Startup MVP in Just{" "}
            <span className="text-[#1d6dff]">2 Weeks</span>
          </h1>

          <p className="hero-subtext mx-auto mt-5 max-w-[620px] text-[15px] font-medium text-[#626c82] sm:text-[17px] md:text-[18px] lg:text-[20px]">
            LaunchPad Labs builds and ships investor-ready MVPs for founders
          </p>

          <p className="hero-trust-text mt-4 text-[13px] font-semibold text-[#9aa2b5] sm:text-[14px] md:text-[15px]">
            Trusted by 50+ VC-backed founders
          </p>

          <img
            src={CalendarImage}
            alt="Book a Call Calendar"
            className="hero-calendar mx-auto mt-10 mb-13 w-full max-w-[400px] rounded-[22px] shadow-[0_30px_60px_rgba(30,64,175,0.16)] sm:max-w-[440px] md:max-w-[480px] lg:mt-10 lg:mb-15 lg:max-w-[500px] lg:rounded-[26px]"
          />
        </div>

        <div className="hero-logos-header relative flex w-full justify-center pt-8 sm:pt-9 lg:pt-10 xl:pt-12">
          <p className="rounded-full bg-[#F3F7F8]/70 px-4 py-1 text-[11px] font-semibold text-[#8f99ad] backdrop-blur sm:px-5 sm:text-[12px] md:text-[13px] lg:text-[14px] lg:-translate-y-6 xl:-translate-y-8 [@media(min-width:1400px)]:-translate-y-10">
            Trusted by Founders from
          </p>
        </div>

        <div className="hero-logos relative mt-6 w-full overflow-hidden">
          <div className="company-logo-fade pointer-events-none absolute inset-y-0 left-0 w-20 sm:w-24 lg:w-28" />
          <div className="company-logo-fade pointer-events-none absolute inset-y-0 right-0 w-20 rotate-180 sm:w-24 lg:w-28" />
          <div className="company-logo-track flex w-max items-center gap-12 opacity-70 sm:gap-14 lg:gap-16">
            {[...COMPANY_LOGOS, ...COMPANY_LOGOS].map((logo, index) => (
              <img
                key={`${logo.alt}-${index}`}
                src={logo.src}
                alt={logo.alt}
                className="logo-image h-5 w-auto object-contain sm:h-6 lg:h-7 xl:h-8"
                draggable="false"
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
