export default function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300 pt-12 pb-6 w-screen relative left-1/2 right-1/2 -mx-[50vw] overflow-hidden">
      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
        {/* 1️⃣ Department Info */}
        <div>
          <h2 className="text-2xl font-bold text-white mb-3">
            Dept. of{" "}
            <span className="text-2xl font-extrabold text-white">
              EE<span className="text-red-600">C</span>E
            </span>
          </h2>
          <p className="text-sm leading-relaxed text-gray-400">
            Dedicated to excellence in teaching, research, and innovation in
            Electrical, Electronic and Communication Engineering.
          </p>

          <div className="flex space-x-4 mt-4 text-xl">
            <a href="#" className="hover:text-blue-400 transition">
              <i className="fab fa-facebook-f"></i>
            </a>
            <a href="#" className="hover:text-sky-400 transition">
              <i className="fab fa-twitter"></i>
            </a>
            <a href="#" className="hover:text-pink-500 transition">
              <i className="fab fa-instagram"></i>
            </a>
            <a href="#" className="hover:text-red-500 transition">
              <i className="fab fa-youtube"></i>
            </a>
          </div>
        </div>

        {/* 2️⃣ Quick Links */}
        <div>
          <h3 className="text-lg font-semibold text-white mb-3">
            Quick Links
          </h3>
          <ul className="space-y-2 text-sm">
            <li>
              <a href="#" className="hover:text-blue-400 transition">
                About Us
              </a>
            </li>
            <li>
              <a href="#" className="hover:text-blue-400 transition">
                Faculty Members
              </a>
            </li>
            <li>
              <a href="#" className="hover:text-blue-400 transition">
                Research
              </a>
            </li>
            <li>
              <a href="#" className="hover:text-blue-400 transition">
                Publications
              </a>
            </li>
            <li>
              <a href="#" className="hover:text-blue-400 transition">
                Contact
              </a>
            </li>
          </ul>
        </div>

        {/* 3️⃣ Resources */}
        <div>
          <h3 className="text-lg font-semibold text-white mb-3">Resources</h3>
          <ul className="space-y-2 text-sm">
            <li>
              <a href="#" className="hover:text-blue-400 transition">
                Course Catalog
              </a>
            </li>
            <li>
              <a href="#" className="hover:text-blue-400 transition">
                Student Portal
              </a>
            </li>
            <li>
              <a href="#" className="hover:text-blue-400 transition">
                Online Learning
              </a>
            </li>
            <li>
              <a href="#" className="hover:text-blue-400 transition">
                Career Opportunities
              </a>
            </li>
          </ul>
        </div>

        {/* 4️⃣ Contact */}
        <div>
          <h3 className="text-lg font-semibold text-white mb-3">Contact Us</h3>
          <p className="text-sm text-gray-400">
            <strong>Address:</strong>
            <br />
            Department of EECE, PUST <br />
            Pabna, Bangladesh
          </p>
          <p className="text-sm mt-2 text-gray-400">
            <strong>Email:</strong> adianahmmed999@gmail.com
            <br />
            <strong>Phone:</strong> +8801700539292
          </p>
          <a
            href="https://maps.google.com"
            target="_blank"
            rel="noreferrer"
            className="inline-block mt-3 text-sm text-blue-400 hover:underline"
          >
            📍 View on Map
          </a>
        </div>
      </div>

      {/* Divider */}
      <div className="border-t border-gray-700 my-8 mx-6"></div>

      {/* Copyright */}
      <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center text-center md:text-left text-sm text-gray-500 gap-2">
        <p>
          © {new Date().getFullYear()} Dept. of EECE, PUST. All Rights Reserved.
        </p>
        <p>
          Designed by{" "}
          <span className="text-blue-400 font-bold hover:underline italic text-base">
            Adian Ahmmed
          </span>
        </p>
      </div>
    </footer>
  );
}
