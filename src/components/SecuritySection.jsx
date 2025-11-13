import React from "react";

const SecuritySection = () => {
  const data = [
    {
      title: "AES Encryption",
      value: "256bits",
      desc: "Lorem ipsum dolor sit amet consectetur.",
    },
    {
      title: "Security Incidents",
      value: "0",
      desc: "Lorem ipsum dolor sit amet consectetur.",
    },
    {
      title: "Security Certification",
      value: "CISA+",
      desc: "Lorem ipsum dolor sit amet consectetur.",
    },
    {
      title: "Encrypted Data",
      value: "100%",
      desc: "Lorem ipsum dolor sit amet consectetur.",
    },
  ];

  return (
    <section className="py-20">
      <div className="max-w-7xl mx-auto px-6 relative">
        {/* Single Overlay Background */}
        <div className="absolute inset-0 bg-[rgba(25,33,61,0.4)] backdrop-blur-xl rounded-3xl"></div>

        {/* Content Grid */}
        <div className="relative z-10 grid grid-cols-1 md:grid-cols-4 gap-8 p-12">
          {data.map((item, i) => (
            <div key={i} className="text-center">
              <h4 className="text-gray-400 text-sm mb-2">{item.title}</h4>
              <h2 className="text-4xl md:text-5xl font-bold text-white mb-3">
                {item.value}
              </h2>
              <p className="text-gray-400 text-sm leading-relaxed">
                {item.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default SecuritySection;
