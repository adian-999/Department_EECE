import { FaFacebook } from "react-icons/fa";
import { MdWork } from "react-icons/md";
import { HiPhone } from "react-icons/hi";
import { Link } from "react-router-dom";
import AOS from "aos";
import "aos/dist/aos.css";
import { useEffect } from "react";
import { motion } from "framer-motion";

const AlumniCard = ({ alum }) => {
  const {_id , name, batch, company, position, phone, fb, description, photo } = alum;

    useEffect(() => {
    AOS.init({
      duration: 1000,   // animation duration in ms
      offset: 100,      // trigger distance before element enters viewport
      once: false,       // whether animation should happen only once
    });
  }, []);

  return (
    <div data-aos="fade-down"
     data-aos-easing="linear"
     data-aos-duration="1500" className="max-w-sm bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-2xl transition-transform transform hover:-translate-y-2 bg-gradient-to-b from-emerald-300 to-violet-100 p-2 my-4">
      {/* Photo */}
      <div className="relative">
        <img
          src={photo}
          alt={name}
          className="w-full h-96 rounded-3xl object-cover"
        />
        <span className="absolute bottom-2 right-2 bg-blue-600 text-white text-xs font-bold px-3 py-1 rounded-full">
          Batch {batch}
        </span>
      </div>

      {/* Content */}
      <div className="p-5">
        <h2 className="text-2xl font-bold text-gray-800">{name}</h2>
        <p className="flex items-center gap-2 text-gray-600 mt-1">
          <MdWork className="text-blue-600" />
          {position} @ {company}
        </p>

        <p className="mt-3 text-sm text-gray-600 leading-relaxed">
          {description}
        </p>

        {/* Contact */}
        <div className="mt-4 space-y-2">
          <p className="flex items-center gap-2 text-gray-700">
            <HiPhone className="text-green-600" />
            {phone}
          </p>
          <a
            href={fb}
            target="_blank"
            rel="noreferrer"
            className="flex items-center gap-2 text-blue-600 hover:underline"
          >
            <FaFacebook /> Facebook
          </a>
          <motion.div animate={{ x: [0, 20, 0] }}
          transition={{ duration: 5, repeat: Infinity }}>
            <Link to={`/alumni/${_id}`}>
          <button className="btn bg-gradient-to-bl from-green-400 to-emerald-300">Details</button>
          </Link>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default AlumniCard;
