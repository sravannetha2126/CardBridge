function Footer() {
  return (
    <footer id="contact" className="bg-[#252824] text-white px-8 py-14">

      <div className="max-w-6xl mx-auto grid md:grid-cols-3 gap-12">

        <div>
          <h2 className="text-2xl font-bold">
            CardBridge.
          </h2>

          <p className="text-gray-400 mt-5 leading-7">
            Discover exclusive credit card offers and make smarter purchasing decisions.
          </p>
        </div>

        <div>
          <h3 className="font-semibold mb-5">Quick Links</h3>

          <div className="flex flex-col gap-3 text-gray-400 text-sm">
            <a href="#">Home</a>
            <a href="#how-it-works">How It Works</a>
            <a href="#about">About Us</a>
            <a href="#contact">Contact</a>
          </div>
        </div>

        <div>
          <h3 className="font-semibold mb-5">Contact</h3>

          <p className="text-gray-400 text-sm">
            Have questions about CardBridge?
          </p>

          <p className="text-gray-400 text-sm mt-3">
            Email: support@cardbridge.example
          </p>
        </div>

      </div>

      <div className="max-w-6xl mx-auto border-t border-gray-700 mt-12 pt-7 text-sm text-gray-500">
        © 2026 CardBridge. All rights reserved.
      </div>

    </footer>
  );
}

export default Footer;