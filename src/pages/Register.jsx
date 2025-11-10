import { FcGoogle } from "react-icons/fc";
import animation from "../assets/Login.json";
import Lottie from "lottie-react";
import { Link } from "react-router-dom";
import { useContext } from "react";
import AuthContext from "../AuthContext";
import Swal from "sweetalert2";

const Register = () => {


  const{createUser}= useContext(AuthContext);


  const handleRegister = e =>{
    e.preventDefault();
    const form = e.target;
    const email = form.email.value;
    const password = form.password.value;
    const phone = form.phone.value;
    const batch = form.batch.value;

     console.log(email, password, phone, batch);

     createUser(email,password)
     .then(result=>{
      console.log(result)
      Swal.fire({
  position: "top-center",
  icon: "success",
  title: "User Register Successful",
  showConfirmButton: false,
  timer: 1500
});
     })
     .catch(error=>{
      console.log(error)
     })


  }
  return (
    <div>

       <div>

             <div className="min-h-screen  my-4 rounded-3xl items-center grid grid-cols-1 md:grid-cols-2 justify-center bg-gradient-to-r from-green-400 to-blue-500 p-6">

              <div className="md:ml-40 ">

                <Lottie animationData={animation}
                         loop={true}
                         className="w-90 h-90">

                </Lottie>

              </div>
            <div className="bg-white shadow-2xl rounded-2xl p-8 w-full max-w-md">
              <h2 className="text-3xl font-bold text-center text-gray-800 mb-6">
                Please Register
              </h2>

              <form onSubmit={handleRegister}  className="space-y-5">
                {/* Email */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Email Address
                  </label>
                  <input
                    type="email"
                    name="email"

                    required
                    className="w-full px-4 py-3 border rounded-xl focus:ring-2 focus:ring-green-400 outline-none"
                    placeholder="example@domain.com"
                  />
                </div>

                {/* pass */}

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Password
                  </label>
                  <input
                    type="password"
                    name="password"

                    required
                    className="w-full px-4 py-3 border rounded-xl focus:ring-2 focus:ring-green-400 outline-none"
                    placeholder="Enter your password"
                  />
                </div>

                {/* Phone Number */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Phone Number
                  </label>
                  <input
                    type="tel"
                    name="phone"

                    required
                    className="w-full px-4 py-3 border rounded-xl focus:ring-2 focus:ring-green-400 outline-none"
                    placeholder="01XXXXXXXXX"
                  />
                </div>

                {/* Batch Number */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Batch Number
                  </label>
                  <input
                    type="number"
                    name="batch"


                    required
                    className="w-full px-4 py-3 border rounded-xl focus:ring-2 focus:ring-green-400 outline-none"
                    placeholder="Enter your batch (e.g., 2021)"
                  />
                </div>


                {/* Submit */}
                <button
                  type="submit"
                  className="w-full py-3 bg-green-500 text-white font-semibold rounded-xl shadow-lg hover:bg-green-600 transition"
                >
                  Register
                </button>
              </form>


              {/* Extra */}
              <p className="text-center text-sm text-gray-500 mt-6">
                Already have an account?{" "}
                <Link to={"/login"} className="text-green-600 font-medium hover:underline">
                  Please Login
                </Link>
              </p>
            </div>
          </div>

          </div>

    </div>
  );
};

export default Register;
