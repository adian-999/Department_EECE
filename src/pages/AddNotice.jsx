import { useContext } from "react";
import Swal from "sweetalert2";
import AuthContext from "../AuthContext";
import { useNavigate } from "react-router-dom";


const AddNotice = () => {

  const{user}=useContext(AuthContext);
  const navigate = useNavigate();

  const handleSubmit = e=>{
    e.preventDefault();
    const form = e.target;
    const title = form.title.value;
    const description = form.description.value;
    const date = form.date.value;
    const postedBy = form.postedBy.value;
    const email = form.email.value;
    const notice = {title, description, date, postedBy, email};
    console.log(notice)


    fetch("http://localhost:5000/notice",{
      method:'POST',
      headers:{
        'Content-type':'application/json',

      },
      body:JSON.stringify(notice)
    })
    .then(res=>res.json())
    .then(data=>{
      console.log(data)
         Swal.fire({
        position: "top-center",
        icon: "success",
        title: "Your Notice added successfully",
        showConfirmButton: false,
        timer: 1500
      });
      navigate('/notice');
    })
    .catch(error=>{
       console.log(error)
    })


  }

  return (
    <div>

       <div className="max-w-2xl mx-auto px-6 py-10">
      <h2 className="text-3xl font-bold text-center mb-8">Add New Notice</h2>

      <form onSubmit={handleSubmit}

        className="bg-gradient-to-tl from-cyan-300 to-amber-100 border-r-12 border-b-12 shadow-2xl rounded-tl-4xl rounded-tr-4xl rounded-bl-4xl p-12 border-b-lime-700 border-r-emerald-700 space-y-5"
      >
        {/* Title */}
        <div>
          <label className="block font-semibold mb-2">Notice Title</label>
          <input
            type="text"
            name="title"

            placeholder="Enter Notice Title"
            className="w-full border rounded-lg px-4 py-2 focus:ring focus:ring-green-300"
            required
          />
        </div>

        {/* Description */}
        <div>
          <label className="block font-semibold mb-2">Description</label>
          <textarea
            name="description"

            placeholder="Write notice details..."
            className="w-full border rounded-lg px-4 py-2 focus:ring focus:ring-green-300"
            rows="4"
            required
          ></textarea>
        </div>

        {/* Date */}
        <div>
          <label className="block font-semibold mb-2">Date</label>
          <input
            type="date"
            name="date"

            className="w-full border rounded-lg px-4 py-2 focus:ring focus:ring-green-300"
            required
          />
        </div>

        {/* Posted By */}
        <div>
          <label className="block font-semibold mb-2">Posted By</label>
          <input
            type="text"
            name="postedBy"

            placeholder="Enter name or department"
            className="w-full border rounded-lg px-4 py-2 focus:ring focus:ring-green-300"
            required
          />
        </div>

        {/* Email */}
        <div>
          <label className="block font-semibold mb-2">Email</label>
          <input
            type="email"
            name="email"
            defaultValue={user.email}

            placeholder="Enter contact email"
            className="w-full border rounded-lg px-4 py-2 focus:ring focus:ring-green-300"
            required
            readOnly
          />
        </div>

        {/* Submit Button */}
        <button
          type="submit"
          className="w-full bg-gradient-to-r from-green-400 to-lime-500 text-white py-3 rounded-lg font-semibold hover:from-green-600 hover:to-lime-700 transition duration-300"
        >
          Add Notice
        </button>
      </form>
    </div>

    </div>
  );
};

export default AddNotice;
