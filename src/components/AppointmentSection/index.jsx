import BannerImg from "../../assets/banner.png";

const AppointmentSection = () => {
  return (
    <section className="bg-white pb-16 pt-14 sm:pb-20 sm:pt-20 lg:pb-24 lg:pt-24">
      <div className="mx-auto w-[min(92vw,1200px)] px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-center text-center">
          <h2 className="text-[1.85rem] font-semibold leading-tight text-[#0f172a] sm:text-[2rem] lg:text-[2.25rem]">
            Ready to launch your next big idea?
          </h2>
          <p className="mt-3 text-[0.95rem] text-[#5d6680] sm:text-base">
            Book a consultation call and let's turn your vision into reality.
          </p>

          <button
            type="button"
            className="flex mt-4 items-center justify-center rounded-[31px] border-0 bg-linear-to-b from-[#003BB9] to-[#0F93FF] px-6 py-3 text-[15px] font-bold text-white transition-transform hover:-translate-y-0.5"
          >
            Book My Free MVP Call
          </button>
        </div>

        <div className="mt-12 justify-center hidden md:flex">
          <div className="w-full max-w-[900px] overflow-hidden rounded-3xl">
            <img
              src={BannerImg}
              alt="Schedule appointment"
              className="h-auto w-full object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default AppointmentSection;
