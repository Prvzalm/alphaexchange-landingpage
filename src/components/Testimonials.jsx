import React from "react";

const Testimonials = () => {
  const users = [
    {
      name: "John Carter",
      text: "A truly great crypto app!",
      image: "/assets/images/user1.png",
    },
    {
      name: "Alice Wong",
      text: "Safe, fast, and reliable trading experience.",
      image: "/assets/images/user1.png",
    },
  ];

  return (
    <section className="py-20 bg-[#0b0b1f] px-6 text-center">
      <h2 className="text-4xl font-bold mb-10">What our users say</h2>
      <div className="grid md:grid-cols-2 gap-8 max-w-6xl mx-auto">
        {users.map((u, i) => (
          <div key={i} className="bg-[#11112a] p-8 rounded-xl">
            <p className="text-gray-300 mb-4 italic">"{u.text}"</p>
            <div className="flex items-center justify-center gap-3">
              <img src={u.image} className="w-10 h-10 rounded-full" />
              <p className="font-medium">{u.name}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Testimonials;
