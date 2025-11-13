import { cryptoPlusIcon } from "../assets";

const SupportSection = () => {
  const cryptos = [
    {
      name: "Bitcoin",
      icon: "₿",
      type: "Cryptocurrency",
      desc: "Lorem ipsum dolor sit amet consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
    },
    {
      name: "Ethereum",
      icon: "Ξ",
      type: "Cryptocurrency",
      desc: "Lorem ipsum dolor sit amet consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
    },
    {
      name: "Litecoin",
      icon: "Ł",
      type: "Cryptocurrency",
      desc: "Lorem ipsum dolor sit amet consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
    },
  ];

  return (
    <section className="py-20 px-6 relative">
      {/* Header */}
      <div className="text-center mb-16 max-w-3xl mx-auto">
        <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
          We support 1,000+ <br /> different cryptos & tokens
        </h2>
        <p className="text-gray-300 text-lg">
          Lorem ipsum dolor sit amet consectetur adipiscing elit. Sed do eiusmod
          tempor incididunt ut labore et dolore magna aliqua sed do eiusmod
          tempor sed.
        </p>
      </div>

      {/* Cryptos Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto mb-12">
        {cryptos.map((c, i) => (
          <div
            key={i}
            className="relative flex flex-col rounded-3xl p-8 overflow-hidden bg-[rgba(25,33,61,0.4)] backdrop-blur-xl"
          >
            {/* Top Right Icon */}
            <div className="absolute top-4 right-4 text-white/80 hover:text-white cursor-pointer transition">
              <img src={cryptoPlusIcon} alt="plus" className="w-10 h-10" />
            </div>

            {/* Icon + Name (Left aligned) */}
            <div className="flex items-center space-x-3 mb-4">
              <div className="w-14 h-14 rounded-full bg-gradient-to-br from-purple-600 to-blue-600 flex items-center justify-center text-2xl font-bold text-white">
                {c.icon}
              </div>
              <div className="flex flex-col">
                <h3 className="text-xl font-bold text-white">{c.name}</h3>
                <h3 className="text-sm text-[#A7ACBA]">{c.type}</h3>
              </div>
            </div>

            {/* Description */}
            <p className="text-gray-300 text-sm leading-relaxed">{c.desc}</p>
          </div>
        ))}
      </div>

      {/* Buttons */}
      <div className="flex flex-col md:flex-row justify-center items-center gap-4">
        <button className="px-8 py-3 bg-white text-black font-semibold rounded-full hover:bg-gray-200 transition">
          Get started
        </button>
        <button className="px-8 py-3 border-2 border-gray-400 text-white font-semibold rounded-full hover:bg-gray-800/50 transition">
          Browse all cryptos
        </button>
      </div>
    </section>
  );
};

export default SupportSection;
