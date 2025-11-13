import React from "react";

const NewsSection = () => {
  const news = [
    {
      title: "Ethereum reaches all-time high",
      desc: "DeFi tokens surge as ETH breaks records.",
    },
    {
      title: "Alpha Exchange launches in India",
      desc: "A new way to trade crypto securely.",
    },
  ];

  return (
    <section className="py-20 px-6">
      <h2 className="text-4xl font-bold mb-10 text-center">News & Articles</h2>
      <div className="grid md:grid-cols-2 gap-8 max-w-6xl mx-auto">
        {news.map((n, i) => (
          <div
            key={i}
            className="bg-[#11112a] p-6 rounded-xl hover:bg-[#151536] transition"
          >
            <h3 className="text-lg font-semibold mb-2">{n.title}</h3>
            <p className="text-gray-400 text-sm">{n.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default NewsSection;
