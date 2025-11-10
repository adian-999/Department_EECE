import { useEffect, useState } from "react";
import NoticeCard from "../components/NoticeCard";
import { Link } from "react-router-dom";



const Notice = () => {

  const [ notices, setNotices]=useState([]);

  useEffect(()=>{
    fetch('http://localhost:5000/notice')
    .then(res=>res.json())
    .then(data=>{

      const sorted = [...data].sort(
        (a,b)=> new Date(b.date) - new Date(a.date)
      );
      setNotices(sorted)
    })
  })


  return (
    <div>

      <div className="text-center my-6">
        <h2 className="text-3xl font-bold text-center my-6">All Notices</h2>

        <Link to={'/addNotice'}>
        <button className="btn bg-gradient-to-tl from-blue-500 to-sky-200 hover:from-blue-700 hover:to-sky-400 hover:text-white">Add Notice</button>
        </Link>
      </div>


      <div>
        {
          notices.map(notice=><NoticeCard key={notice._id} notice={notice}></NoticeCard>)
        }
      </div>

    </div>
  );
};

export default Notice;
