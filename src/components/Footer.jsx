const Footer = () => {
  return (
    <footer className="bg-black px-6 lg:px-10 py-12">

      <div className="max-w-7xl mx-auto">

        <div className="flex flex-col md:flex-row justify-between gap-8">

          <div>
            <h3 className="text-2xl font-black tracking-widest">
              ASCEND
            </h3>

            <p className="text-gray-600 text-xs tracking-[0.3em] mt-2">
              TRAINING SYSTEM
            </p>
          </div>

          <div className="flex gap-8 text-sm text-gray-500">
            <a href="#" className="hover:text-white">
              Instagram
            </a>

            <a href="#" className="hover:text-white">
              YouTube
            </a>

            <a href="#" className="hover:text-white">
              Contact
            </a>
          </div>

        </div>

        <div className="border-t border-white/10 mt-10 pt-6 text-xs text-gray-600">
          © 2026 ASCEND TRAINING SYSTEM. ALL RIGHTS RESERVED.
        </div>

      </div>

    </footer>
  );
};

export default Footer;