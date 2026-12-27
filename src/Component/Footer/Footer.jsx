export default function Footer() {
  return (
    <footer className="bg-[#f0f3f2] mt-10">
      <div className="container mx-auto px-4 py-10">
        <div className="mb-7">
          <h2 className="text-xl md:text-2xl font-semibold text-gray-800 mb-2">
            Get the FreshCart app
          </h2>

          <p className="text-gray-500 text-sm md:text-base mb-4">
            We will send you a link, open it on your phone to download the app.
          </p>

          <div className="flex flex-col md:flex-row gap-3">
            <input
              type="email"
              placeholder="Email .."
              className="flex-1 bg-white border border-gray-300 rounded-lg px-4 py-3 outline-none focus:border-green-500 transition"
            />

            <button className="bg-purple-600 hover:bg-purple-700 text-white px-8 py-3 rounded-lg font-medium transition duration-300 shadow-sm">
              Share App Link
            </button>
          </div>
        </div>

        <div className="border-t border-gray-200 my-6"></div>

        <div className="flex flex-col lg:flex-row justify-between items-center gap-6 py-2">
          <div className="flex flex-wrap items-center justify-center gap-3">
            <h3 className="text-gray-700 font-medium text-lg">
              Payment Partners
            </h3>

            <span className="text-blue-900 font-bold text-xs">amazon pay</span>

            <span className="text-blue-600 font-bold text-xs">
              AMERICAN EXPRESS
            </span>

            <span className="bg-red-500 text-white rounded-full px-2 py-1 text-[10px] font-bold">
              MasterCard
            </span>

            <span className="text-blue-700 font-bold text-xs">PayPal</span>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-3">
            <h3 className="text-gray-700 font-medium text-lg">
              Get deliveries with FreshCart
            </h3>

            <a
              href="https://www.apple.com/app-store/"
              target="_blank"
              rel="noreferrer"
              className="bg-black text-white rounded-md px-3 py-2 flex items-center gap-2 hover:bg-gray-800 transition"
            >
              <i className="fa-brands fa-apple text-2xl"></i>
              <span className="text-[10px] leading-tight">
                Available on the
                <strong className="block text-sm">App Store</strong>
              </span>
            </a>

            <a
              href="https://play.google.com/store"
              target="_blank"
              rel="noreferrer"
              className="bg-black text-white rounded-md px-3 py-2 flex items-center gap-2 hover:bg-gray-800 transition"
            >
              <i className="fa-brands fa-google-play text-xl"></i>
              <span className="text-[10px] leading-tight">
                GET IT ON
                <strong className="block text-sm">Google Play</strong>
              </span>
            </a>
          </div>
        </div>

        <div className="border-t border-gray-200 mt-6"></div>
      </div>
    </footer>
  );
}
