import { useEffect, useState } from "react";
import AlumniCard from "../components/AlumniCard";
import { Link } from "react-router-dom";




const Alumni = () => {

  const[alumni,setAlumni]=useState([]);


    useEffect(()=>{
      fetch('http://localhost:5000/alumni')
      .then(res=>res.json())
      .then(data=>{
        const sorted = [...data].sort((a,b)=> new Date(b.createdAt)- new Date(a.createdAt));
        setAlumni(sorted)
      })
    },[])



  return (
    <div>

      <div>



        <div className="text-center text-3xl font-bold my-10 ">
          The Total number of
          Alumni Member : <span className="text-4xl text-green-600">({alumni.length})</span>

          <h2 className="text-xl font-semibold md:w-1/2 mx-auto">If you are a recent graduate from our department and have secured a job or gone abroad for higher studies, please add your information to the Alumni section.</h2>

          <Link to={'/addAlumni'}>
          <button className="btn mt-4 bg-gradient-to-tr from-cyan-300 to-lime-200 hover:from-cyan-500 hover:to-lime-800 hover:text-white ">Add Your Info</button>
          </Link>


        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 ml-6 md:ml-0">
        {
           alumni.map(alum=> <AlumniCard key={alum._id} alum={alum}></AlumniCard>)
        }
      </div>

      </div>

    </div>
  );
};

export default Alumni;
