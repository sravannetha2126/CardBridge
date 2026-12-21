const banks = [
  "HDFC Bank",
  "ICICI Bank",
  "SBI Card",
  "Axis Bank",
  "Kotak Mahindra",
  "IndusInd Bank",
];

function SupportedBanks() {
  return (
    <section className="bg-[#EEECE4] px-8 py-20">
      <div className="max-w-6xl mx-auto text-center">

        <p className="text-sm tracking-[3px] uppercase text-[#244C3A]">
          Banking Partners
        </p>

        <h2 className="text-3xl font-semibold mt-4 text-[#252824]">
          Explore Offers Across Banks
        </h2>

        <p className="text-gray-500 mt-4">
          Discover offers from participating banks and card issuers.
        </p>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-5 mt-12">

          {banks.map((bank) => (
            <div
              key={bank}
              className="bg-white p-7 text-[#252824] font-semibold border border-[#E4E2D9]"
            >
              {bank}
            </div>
          ))}

        </div>

        <p className="text-xs text-gray-500 mt-6">
          Illustrative bank names. Actual offer availability depends on verified partnerships and supported offers.
        </p>

      </div>
    </section>
  );
}

export default SupportedBanks;