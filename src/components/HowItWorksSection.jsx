import { learnArrowIcon, learnBg, learnImg } from "../assets";

const HowItWorksSection = () => {
  return (
    <section className="py-20 px-6">
      <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-16">
        {/* LEFT SECTION */}
        <div className="space-y-10">
          <h2 className="text-4xl md:text-5xl font-bold leading-tight text-white">
            Learn how does <br /> Alpha exchange work
          </h2>

          {/* Steps */}
          <div className="space-y-10 mt-10">
            {/* STEP 1 */}
            <div>
              <div className="flex items-center justify-between">
                <h3 className="text-xl font-semibold text-white">
                  Create your account
                </h3>
                <img className="w-10 h-10" src={learnArrowIcon} alt="" />
              </div>
              <p className="text-gray-400 text-sm mt-2 max-w-sm">
                Faucibus id a fusce elementum pellentesque maecenas nec odio
                maecenas sed vitae et consectetur ut rutrum lectus sed morbi.
              </p>
            </div>

            {/* STEP 2 */}
            <div>
              <div className="flex items-center justify-between">
                <h3 className="text-xl font-semibold text-white">
                  Create your wallet
                </h3>
                <img className="w-10 h-10" src={learnArrowIcon} alt="" />
              </div>
              <p className="text-gray-400 text-sm mt-2 max-w-sm">
                Faucibus id a fusce elementum pellentesque maecenas nec odio.
              </p>
            </div>

            {/* STEP 3 */}
            <div>
              <div className="flex items-center justify-between">
                <h3 className="text-xl font-semibold text-white">
                  Buy & trade crypto
                </h3>
                <img
                  className="w-10 h-10 rotate-90 "
                  src={learnArrowIcon}
                  alt=""
                />
              </div>
              <p className="text-gray-400 text-sm mt-2 max-w-sm">
                Faucibus id a fusce elementum pellentesque maecenas nec odio
                maecenas sed vitae et consectetur ut rutrum lectus sed morbi.
              </p>
            </div>
          </div>
        </div>

        {/* RIGHT SECTION (FIXED ALIGNMENT) */}
        <div className="flex flex-col items-start space-y-6">
          {/* Text + button */}
          <p className="text-gray-300 max-w-md">
            Lorem ipsum dolor sit amet consectetur rutrum facilisis sed laoreet
            dictum sodales est potenti nulla tempus sed turpis.
          </p>

          <button className="px-8 py-3 bg-white text-black rounded-full font-semibold hover:bg-gray-200 transition">
            Try now
          </button>

          {/* Phone mockup */}
          <div className="relative w-full flex justify-center mt-4">
            {/* Background Glow */}
            <div
              style={{ backgroundImage: `url(${learnBg})` }}
              className="w-full h-[480px] bg-cover bg-center rounded-3xl"
            ></div>

            {/* Phone */}
            <img
              src={learnImg}
              alt="phone preview"
              className="absolute top-1/2 -translate-y-1/2"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default HowItWorksSection;
