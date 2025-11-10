import { useEffect, useState } from "react";
import AlumniCard from "../components/AlumniCard";


const HotAlumni = () => {
  const[alumni,setAlumni]=useState([]);


  useEffect(()=>{
    fetch('http://localhost:5000/alumni')
    .then(res=>res.json())
    .then(data=>{
      setAlumni(data)
    })
  },[])


  const topAlumni = alumni.slice(0,6);


  return (
    <div>

      <div className="grid grid-cols-1 md:grid-cols-3 ml-6 md:ml-0">
        {
           topAlumni.map(alum=> <AlumniCard key={alum._id} alum={alum}></AlumniCard>)
        }
      </div>

    </div>
  );
};

export default HotAlumni;
