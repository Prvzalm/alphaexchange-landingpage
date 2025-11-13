import React from "react";

const HowItWorksSection = () => {
  return (
    <section className="py-20 px-6 text-center">
      <h2 className="text-4xl font-bold mb-6">
        Learn how Alpha Exchange works
      </h2>
      <p className="text-gray-400 mb-12">Follow simple steps to get started.</p>

      <div className="grid md:grid-cols-2 gap-10 max-w-6xl mx-auto items-center">
        <div className="space-y-6 text-left">
          <div>
            <h4 className="text-xl font-semibold">1. Create your account</h4>
            <p className="text-gray-400 text-sm">
              Sign up and verify your account securely.
            </p>
          </div>
          <div>
            <h4 className="text-xl font-semibold">2. Deposit your wallet</h4>
            <p className="text-gray-400 text-sm">
              Fund your wallet instantly via UPI or card.
            </p>
          </div>
          <div>
            <h4 className="text-xl font-semibold">3. Buy & trade crypto</h4>
            <p className="text-gray-400 text-sm">
              Start trading across hundreds of pairs instantly.
            </p>
          </div>
        </div>

        <img
          src="/assets/images/mockup1.png"
          className="w-[300px] mx-auto rounded-xl"
        />
      </div>
    </section>
  );
};

export default HowItWorksSection;
