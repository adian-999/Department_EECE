
import { Link } from "react-router-dom";
import Banner from "../sections/Banner";
import FirstSec from "../sections/FirstSec";
import HotAlumni from "../sections/HotAlumni";
import NotSec from "../sections/NotSec";


const Home = () => {
  return (
    <div>


      <Banner></Banner>
      <FirstSec></FirstSec>
      <HotAlumni></HotAlumni>

      <div className="flex justify-center mr-10 mb-10 my-6">
        <Link className="ml-10   " to={'/alumniPage'}>
      <button className="btn px-12 bg-gradient-to-br from-blue-400 hover:from-blue-700 hover:to-emerald-600 to-emerald-200 hover:text-white">View All</button>
      </Link>
      </div>

      <div className="mb-72">
        <NotSec ></NotSec>
      </div>

    </div>
  );
};

export default Home;
