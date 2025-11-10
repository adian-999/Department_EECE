import { useContext } from "react";
import Swal from "sweetalert2";
import AuthContext from "../AuthContext";


const AddAlumni = () => {
  const{user}=useContext(AuthContext)

  const handleSubmit=e=>{
    e.preventDefault();
    const form=e.target;
    const name=form.name.value;
    const batch=form.batch.value;
    const company=form.company.value;
    const position=form.position.value;
    const phone=form.phone.value;
    const fb=form.fb.value;
    const email=form.email.value;
    const photo=form.photo.value;
    const description=form.description.value;
    const alumni={name,batch,company,position,phone,fb,photo,description,email};
    console.log(alumni);

    fetch("http://localhost:5000/alumni",{
      method:'POST',
      headers:{
        'Content-type':'application/json',
      },
      body:JSON.stringify(alumni)
    })
    .then(res=>res.json())
    .then(data=>{
      console.log(data)
      Swal.fire({
  position: "top-center",
  icon: "success",
  title: "Alumni added successfully",
  showConfirmButton: false,
  timer: 1500
});
    })
    .cathc(error=>{
      console.log(error)
    })



  }


  return (
    <div>

      <div className="text-center my-6">
        <h3 className="text-2xl font-semibold">Please upload your image here and convert into URL format </h3>

        <p>Copy direct link and paste it to the photoURL input field</p>

        <a
  href="https://postimages.org/"
  target="_blank"
  rel="noopener noreferrer"
>
  <button className="bg-gradient-to-tr from-green-400 to-lime-300 px-4 py-2 rounded-lg font-semibold  hover:from-green-600 hover:to-lime-700 transition hover:text-white mt-4">
    Convert Image
  </button>
</a>



      </div>

      <div className="max-w-3xl mx-auto  bg-gradient-to-tl from-cyan-300 to-orange-200 shadow-2xl p-8 rounded-2xl my-12">
      <h2 className="text-3xl font-bold text-center mb-6">Add Alumni</h2>

      <form onSubmit={handleSubmit}  className="space-y-4">
        {/* Name */}
        <input
          type="text"
          name="name"
          placeholder="Full Name"

          className="w-full p-3 border rounded-lg"
          required
        />

        {/* Batch */}
        <input
          type="number"
          name="batch"
          placeholder="Batch (e.g., 14)"

          className="w-full p-3 border rounded-lg"
          required
        />

        {/* Company */}
        <input
          type="text"
          name="company"
          placeholder="Company"

          className="w-full p-3 border rounded-lg"
        />

        {/* Position */}
        <input
          type="text"
          name="position"
          placeholder="Position"

          className="w-full p-3 border rounded-lg"
        />

        {/* Phone */}
        <input
          type="tel"
          name="phone"
          placeholder="Phone Number"

          className="w-full p-3 border rounded-lg"
        />

        {/* Facebook */}
        <input
          type="url"
          name="fb"
          placeholder="Facebook Profile Link"

          className="w-full p-3 border rounded-lg"
        />

        {/* Photo URL */}
        <input
          type="url"
          name="photo"
          placeholder="Photo URL"

          className="w-full p-3 border rounded-lg"
        />
        {/* email */}
          <input
            type="email"
            name="email"

            defaultValue={user.email}
            placeholder="Email"
            className="w-full border rounded-lg px-4 py-2 focus:ring focus:ring-green-300"
            required
            readOnly
          />

        {/* Description */}
        <textarea
          name="description"
          placeholder="Write a short description..."

          className="w-full p-3 border rounded-lg"
          rows="4"
        ></textarea>

        {/* Submit Button */}
        <button
  type="submit"
  className="w-full bg-gradient-to-b from-blue-500 to-red-300 hover:from-blue-600 hover:to-red-400 text-black hover:text-white py-3 rounded-lg font-semibold transition duration-300"
>
  Submit Alumni Info
</button>

      </form>
    </div>

    </div>
  );
};

export default AddAlumni;
