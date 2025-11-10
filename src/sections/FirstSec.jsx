import Lottie from "lottie-react";
import studyAnimation from "../assets/study.json"


const FirstSec = () => {
  return (
    <div>

      <div className="text-center  my-12 bg-gradient-to-t from-lime-200 to-emerald-200 p-6 rounded-4xl w-sm md:w-3xl mx-auto shadow-2xl">
        <h2 className="text-3xl font-bold">
          Where Our Graduates Are Making an Impact
        </h2>
        <h2 className="text-2xl font-semibold">Stay Connected, Stay Inspired</h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 items-center">
        <div className=" w-sm mx-auto md:mx-0 md:w-2xl">
        <Lottie animationData={studyAnimation}></Lottie>
      </div>


      <div className="bg-gradient-to-tl from-violet-200 to-white text-center p-6 h-auto md:h-8/12 rounded-tr-4xl rounded-bl-4xl border-b-12 border-r-12 shadow-2xl">
  <h3 className="text-xl md:text-3xl font-bold mb-4 md:mb-6">Alumni Highlights</h3>

  <ul className="space-y-2 md:space-y-4">
    <li className="hidden md:block md:text-xl text-sm font-semibold italic md:my-6">
      Bridging past, present, and future through alumni connections.
    </li>
    <li className="hidden md:block md:text-xl text-sm font-semibold italic md:my-6">
      Celebrating the success stories of our graduates.
    </li>
    <li className="md:text-xl text-sm font-semibold italic md:my-6">
      Connecting alumni for networking and mentorship opportunities.
    </li>
    <li className="md:text-xl text-sm font-semibold italic my-2 md:my-6">
      Showcasing achievements and inspiring the next generation.
    </li>
  </ul>
</div>



      </div>

    </div>
  );
};

export default FirstSec;
