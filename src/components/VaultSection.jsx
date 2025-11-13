import React from "react";

const VaultSection = () => {
  return (
    <section className="py-20 text-center px-6">
      <h2 className="text-4xl font-bold mb-6">Your own digital vault</h2>
      <p className="text-gray-400 mb-12 max-w-2xl mx-auto">
        A crypto wallet for the future. Securely store, send, and manage all
        your tokens in one place.
      </p>

      <div className="flex flex-col md:flex-row justify-center gap-10">
        <img
          src="/assets/images/mockup1.png"
          className="w-[300px] rounded-xl"
        />
        <img
          src="/assets/images/mockup2.png"
          className="w-[300px] rounded-xl"
        />
      </div>

      <button className="mt-10 px-6 py-3 bg-indigo-500 rounded-full hover:bg-indigo-600">
        Learn more
      </button>
    </section>
  );
};

export default VaultSection;
