
import AOS from "aos";
import "aos/dist/aos.css";
import { useEffect } from "react";

const NoticeCard = ({ notice }) => {
  const { title, description, date, postedBy, email } = notice;

   useEffect(() => {
    AOS.init({
      duration: 1000,   // animation duration in ms
      offset: 100,      // trigger distance before element enters viewport
      once: true,       // whether animation should happen only once
    });
  }, []);


  return (
    <div data-aos="fade-up"
     data-aos-anchor-placement="top-center" className="bg-gradient-to-b from-teal-200 shadow-lg rounded-xl p-6 border border-gray-200 hover:shadow-2xl transition">
      <h2 className="text-2xl font-bold text-green-600 mb-3">{title}</h2>
      <p className="text-gray-700 mb-2">{description}</p>

      <div className="text-sm text-gray-500 space-y-1">
        <p><span className="font-semibold text-gray-700">📅 Date:</span> {date}</p>
        <p><span className="font-semibold text-gray-700">👤 Posted By:</span> {postedBy}</p>
        <p><span className="font-semibold text-gray-700">📧 Contact:</span>
          <a href={`mailto:${email}`} className="text-blue-500 hover:underline"> {email}</a>
        </p>
      </div>
    </div>
  );
};

export default NoticeCard;

