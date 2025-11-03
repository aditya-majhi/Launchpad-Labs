import LogoIcon from "../../assets/LogoName.svg";
import XIcon from "../../assets/x-logo.png";
import LinkedInIcon from "../../assets/linkedin-logo.png";

const Footer = () => {
  return (
    <footer className="relative bg-white pb-8 pt-16">
      <div className="mx-auto w-[min(92vw,1200px)] px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-[95%] lg:max-w-[88%]">
          <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 sm:gap-12 lg:grid-cols-[2fr_1fr_1fr_1fr_1fr] lg:gap-8 xl:gap-10">
            <div className="lg:pr-8">
              <div className="flex items-center gap-2">
                <img src={LogoIcon} alt="LaunchPad" className="h-10 w-auto" />
              </div>
              <p className="mt-4 text-sm leading-relaxed text-[#64748b]">
                We build high-quality MVPs to transform your ideas into reality.
              </p>
              <div className="mt-6 flex gap-3">
                <div className="inline-flex h-9 w-9 items-center justify-center">
                  <img src={XIcon} alt="X (Twitter)" className="h-9 w-9" />
                </div>
                <div className="inline-flex h-9 w-9 items-center justify-center">
                  <img src={LinkedInIcon} alt="LinkedIn" className="h-9 w-9" />
                </div>
              </div>
            </div>

            <div>
              <h3 className="text-sm font-semibold text-[#0f172a]">Services</h3>
              <ul className="mt-4 space-y-2.5">
                <li className="text-sm text-[#64748b]">MVP Development</li>
                <li className="text-sm text-[#64748b]">UI/UX Design</li>
                <li className="text-sm text-[#64748b]">Web Development</li>
                <li className="text-sm text-[#64748b]">Mobile Apps</li>
                <li className="text-sm text-[#64748b]">Consulting</li>
              </ul>
            </div>

            <div>
              <h3 className="text-sm font-semibold text-[#0f172a]">About</h3>
              <ul className="mt-4 space-y-2.5">
                <li className="text-sm text-[#64748b]">Our Process</li>
                <li className="text-sm text-[#64748b]">How We Work</li>
                <li className="text-sm text-[#64748b]">Contact</li>
                <li className="text-sm text-[#64748b]">FAQs</li>
                <li className="text-sm text-[#64748b]">Contact</li>
              </ul>
            </div>

            <div>
              <h3 className="text-sm font-semibold text-[#0f172a]">
                Portfolio
              </h3>
              <ul className="mt-4 space-y-2.5">
                <li className="text-sm text-[#64748b]">Case Studies</li>
                <li className="text-sm text-[#64748b]">Success Stories</li>
                <li className="text-sm text-[#64748b]">MVP Showcase</li>
                <li className="text-sm text-[#64748b]">Testimonials</li>
              </ul>
            </div>

            <div>
              <h3 className="text-sm font-semibold text-[#0f172a]">Legal</h3>
              <ul className="mt-4 space-y-2.5">
                <li className="text-sm text-[#64748b]">Privacy Policy</li>
                <li className="text-sm text-[#64748b]">Terms of Services</li>
                <li className="text-sm text-[#64748b]">Cookie Policy</li>
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-16 overflow-hidden text-center">
          <p className="whitespace-nowrap bg-linear-to-b from-[#C2DCFF] via-[#b8d8ff] to-white bg-clip-text text-[5rem] font-bold leading-none text-transparent sm:text-[7rem] lg:text-[9rem]">
            LaunchPad Labs
          </p>
        </div>

        <div className="mt-8 border-t border-[#e2e8f0] pt-8">
          <p className="text-center text-sm text-[#64748b]">
            © 2025 LinkVerse. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
