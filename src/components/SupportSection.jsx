import React from "react";

const SupportSection = () => {
  const cryptos = [
    { name: "Bitcoin", desc: "Trade Bitcoin securely with zero hidden fees." },
    { name: "Ethereum", desc: "Access DeFi and NFT ecosystems easily." },
    { name: "Tether", desc: "Stable and safe USD-based transactions." },
  ];

  return (
    <section className="py-20 text-center px-6 bg-[#0b0b1f]">
      <h2 className="text-3xl font-bold mb-4">
        We support 1,000+ different cryptos & tokens
      </h2>
      <p className="text-gray-400 mb-12">
        Lorem ipsum dolor sit amet consectetur adipiscing elit.
      </p>

      <div className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto">
        {cryptos.map((c, i) => (
          <div
            key={i}
            className="bg-[#11112a] rounded-xl p-6 hover:bg-[#151536] transition"
          >
            <h3 className="text-lg font-semibold mb-2">{c.name}</h3>
            <p className="text-gray-400 text-sm">{c.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default SupportSection;
