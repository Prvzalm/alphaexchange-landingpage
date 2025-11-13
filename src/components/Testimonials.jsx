import React from "react";
import { johnSays, sophieSays, mattSays } from "../assets";

const TestimonialsSection = () => {
  return (
    <section className="py-20 px-6">
      <div className="max-w-7xl mx-auto">
        {/* Heading */}
        <div className="text-center mb-14">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            What our users say
          </h2>
          <p className="text-gray-300 max-w-2xl mx-auto">
            Lorem ipsum dolor sit amet consectetur convallis nam luctus nisl in
            purus quis dictumst quisque sed ornare at nisl neque diam sed rutrum
            dictum gravida.
          </p>
        </div>

        {/* Main Layout: Left list + Big testimonial */}
        <div className="grid md:grid-cols-3 gap-10">
          {/* LEFT LIST */}
          <div className="flex flex-col space-y-6">
            {[
              {
                img: johnSays,
                name: "John Carter",
                role: "VP of Finance at Company",
              },
              {
                img: sophieSays,
                name: "Sophie Moore",
                role: "VP of Design at Business",
              },
              {
                img: mattSays,
                name: "Matt Cannon",
                role: "VP of Marketing at Studio",
              },
            ].map((u, i) => (
              <div
                key={i}
                className={`${
                  i === 0 ? "bg-[#0000004D]" : "bg-[#15171D]"
                } p-5 rounded-2xl flex items-center gap-4 border border-white/5`}
              >
                <img
                  src={u.img}
                  alt=""
                  className="w-12 h-12 rounded-full object-cover"
                />
                <div>
                  <h4 className="text-white font-semibold">{u.name}</h4>
                  <p className="text-gray-400 text-sm">{u.role}</p>
                </div>
              </div>
            ))}
          </div>

          {/* RIGHT — BIG CARD */}
          <div className="md:col-span-2">
            <div className="bg-[#15171D] p-10 rounded-3xl border border-white/5">
              {/* User Image */}
              <div className="flex items-center gap-4 mb-6">
                <img
                  src={johnSays}
                  alt="John Carter"
                  className="w-20 h-20 rounded-full object-cover"
                />
                <div>
                  <h3 className="text-2xl font-semibold text-white">
                    A truly great crypto app
                  </h3>
                </div>
              </div>

              {/* Review Text */}
              <p className="text-gray-300 leading-relaxed mb-6">
                Dui tincidunt habitasse amet elementum maecenas sem at aliquet
                nibh. Dictum ut et gravida imperdiet nulla neque iaculis a.
                Adipiscing morbi amet ornare neque at nisl sed id aliquam
                tristique. Fermentum.
              </p>

              {/* Reviewer Name */}
              <p className="text-white font-medium">John Carter</p>
              <p className="text-gray-400 text-sm">VP of Finance at Company</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;
