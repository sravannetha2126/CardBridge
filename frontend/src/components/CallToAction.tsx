import { ArrowRight, Sparkles } from "lucide-react";

const CallToAction = () => {
  return (
    <section
      id="get-started"
      className="bg-[#F8F7F2] px-6 py-20 md:py-28"
    >
      <div className="mx-auto max-w-7xl">
        <div className="relative overflow-hidden rounded-2xl bg-[#244C3A] px-8 py-16 text-center md:px-16 md:py-20">

          <div className="relative z-10 mx-auto max-w-2xl">
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-white/10">
              <Sparkles size={27} className="text-[#D7DCC5]" />
            </div>

            <p className="mt-7 text-sm font-semibold uppercase tracking-widest text-[#D7DCC5]">
              Start Shopping Smarter
            </p>

            <h2 className="mt-4 text-3xl font-bold leading-tight text-white md:text-5xl">
              Make Every Purchase More Rewarding.
            </h2>

            <p className="mx-auto mt-6 max-w-xl text-base leading-8 text-[#E0E7DF]">
              Discover better credit card deals, connect with eligible
              cardholders and make your next purchase count.
            </p>

            <a
              href="#login"
              className="mx-auto mt-9 inline-flex items-center gap-2 rounded-md bg-white px-7 py-4 text-sm font-bold text-[#244C3A] transition hover:bg-[#EEECE4]"
            >
              Get Started
              <ArrowRight size={17} />
            </a>
          </div>

          <div className="absolute -bottom-32 -left-20 h-72 w-72 rounded-full border border-white/10" />
          <div className="absolute -right-20 -top-32 h-72 w-72 rounded-full border border-white/10" />
        </div>
      </div>
    </section>
  );
};

export default CallToAction;