




import { motion } from "framer-motion";
import Lottie from "lottie-react";
import lottie from "../assets/Announcement.json";
import { Link } from "react-router-dom";

const NotSec = () => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-24 relative md:my-12">

      {/* Notice Section (show first on mobile) */}
      <motion.div animate={{ y: [0, 40, 0] }}
          transition={{ duration: 5, repeat: Infinity }}  className="order-1 md:order-2 flex flex-col items-center justify-center bg-blue-200 p-4 rounded-bl-3xl shadow-2xl">
        <h3 className="text-center text-3xl bg-gradient-to-br from-cyan-600 font-bold rounded-bl-3xl p-4">
          Here are the new Announcements
        </h3>

        <div className="my-4 md:w-3/4">
          <Lottie className="w-40 md:w-72" animationData={lottie} />
        </div>

        <Link
          to="/notice"
          className="btn flex items-center bg-gradient-to-b from-cyan-400 to-blue-200 hover:from-cyan-700 hover:text-white hover:to-blue-700 mt-4 px-12 text-center"
        >
          See Notice
        </Link>
      </motion.div>

      {/* Animated Images (show second on mobile) */}
      <div className="order-2 md:order-1 relative mt-12">
        <motion.img
          animate={{ x: [0, 40, 0] }}
          transition={{ duration: 5, repeat: Infinity }}
          className="absolute hidden  md:block top-0 left-0 w-80 md:w-96 rounded-tl-3xl border-l-12 border-b-12  object-cover z-10"
          src="/pexels-angela-roma-7318844.jpg"
          alt=""
        />

        <motion.img
          animate={{ y: [0, 40, 0] }}
          transition={{ duration: 5, repeat: Infinity }}
          className="hidden md:block border-t-12 border-r-12 rounded-bl-3xl absolute top-40 left-40 w-96 object-cover z-10"
          src="/pexels-ehma-15524947.jpg"
          alt=""
        />
      </div>
    </div>
  );
};

export default NotSec;


