
// import { FcGoogle } from 'react-icons/fc';
// import { Link, useNavigate } from 'react-router-dom';
// import animation from '../assets/Login Leady.json';
// import Lottie from 'lottie-react';
// import { useContext } from 'react';
// import AuthContext from '../AuthContext';
// import Swal from 'sweetalert2';
// import { signInWithPopup } from 'firebase/auth';
// import auth from '../firebase.init';

// const Login = () => {

//    const navigate = useNavigate();

//   const{signIn,googleProvider}=useContext(AuthContext)

//  const  handleSignIn = e=>{
//     e.preventDefault();
//     const form  = e.target;
//     const email = form.email.value;
//     const password = form.password.value;
//     console.log(email,password)

//     signIn(email,password)
//     .then(result=>{
//       console.log(result)

//       Swal.fire({
//   position: "top-center",
//   icon: "success",
//   title: "User Login Successful",
//   showConfirmButton: false,
//   timer: 1500

// });

//     })
//     .catch(error=>{
//       console.log(error)
//     })


//   }



// const handleGoogleSignIn = () => {
//   signInWithPopup(auth, googleProvider)
//     .then((result) => {
//       const user = result.user;
//       console.log("Google User:", user);
//       navigate('/')

//       Swal.fire({
//         position: "top-center",
//         icon: "success",
//         title: "User Login Successful",
//         showConfirmButton: false,
//         timer: 1500,
//       });
//     })
//     .catch((error) => {
//       console.error("Google Login Error:", error);

//       Swal.fire({
//         icon: "error",
//         title: "Oops...",
//         text: error.message,
//       });
//     });
// };



//   return (
//     <div>

//        <div className="min-h-screen flex my-4 rounded-3xl items-center justify-center bg-gradient-to-r from-green-400 to-blue-500 p-6">
//         <div>
//           <Lottie animationData={animation}></Lottie>
//         </div>
//       <div className="bg-white shadow-2xl rounded-2xl p-8 w-full max-w-md">
//         <h2 className="text-3xl font-bold text-center text-gray-800 mb-6">
//           plesase Login
//         </h2>

//         <form onSubmit={handleSignIn} className="space-y-5">
//           {/* Email */}
//           <div>
//             <label className="block text-sm font-medium text-gray-700 mb-2">
//               Email Address
//             </label>
//             <input
//               type="email"
//               name="email"

//               required
//               className="w-full px-4 py-3 border rounded-xl focus:ring-2 focus:ring-green-400 outline-none"
//               placeholder="example@domain.com"
//             />
//           </div>

//           {/* pass */}

//           <div>
//             <label className="block text-sm font-medium text-gray-700 mb-2">
//               Password
//             </label>
//             <input
//               type="password"
//               name="password"

//               required
//               className="w-full px-4 py-3 border rounded-xl focus:ring-2 focus:ring-green-400 outline-none"
//               placeholder="password"
//             />
//           </div>

//           {/* Phone Number */}
//           <div>
//             <label className="block text-sm font-medium text-gray-700 mb-2">
//               Phone Number
//             </label>
//             <input
//               type="tel"
//               name="phone"

//               required
//               className="w-full px-4 py-3 border rounded-xl focus:ring-2 focus:ring-green-400 outline-none"
//               placeholder="01XXXXXXXXX"
//             />
//           </div>



//           {/* Submit */}
//           <button
//             type="submit"
//             className="w-full py-3 bg-green-500 text-white font-semibold rounded-xl shadow-lg hover:bg-green-600 transition"
//           >
//             Login
//           </button>
//         </form>
//           <button onClick={handleGoogleSignIn}
//       type="submit"
//       className="w-full flex items-center justify-center gap-3 py-3 mt-4
//                  border border-gray-300 bg-white text-gray-700 font-medium
//                  rounded-xl shadow-md hover:bg-gray-50 hover:shadow-lg
//                  transition duration-300"
//     >
//       <FcGoogle className="text-2xl" />
//       <span>Sign in with Google</span>
//     </button>

//         {/* Extra */}
//         <p className="text-center text-sm text-gray-500 mt-6">
//           Don’t have an account?{" "}
//           <Link to={"/register"} className="text-green-600 font-medium hover:underline">
//             Register here
//           </Link>
//         </p>
//       </div>
//     </div>

//     </div>
//   );
// };

// export default Login;



import { useContext } from "react";
import { FcGoogle } from 'react-icons/fc';
import { Link, useNavigate } from 'react-router-dom';
import Lottie from 'lottie-react';
import animation from '../assets/Login Leady.json';
import AuthContext from '../AuthContext';
import Swal from 'sweetalert2';
import { signInWithPopup } from 'firebase/auth';
import auth from '../firebase.init';

const Login = () => {
  const navigate = useNavigate();
  const { signIn, googleProvider } = useContext(AuthContext);

  const handleSignIn = e => {
    e.preventDefault();
    const form = e.target;
    const email = form.email.value;
    const password = form.password.value;

    signIn(email, password)
      .then(result => {
        Swal.fire({
          position: "top-center",
          icon: "success",
          title: "User Login Successful",
          showConfirmButton: false,
          timer: 1500
        });
        navigate('/');
        console.log(result);
      })
      .catch(error => {
        Swal.fire({
          icon: "error",
          title: "Oops...",
          text: error.message
        });
      });
  };

  const handleGoogleSignIn = () => {
    signInWithPopup(auth, googleProvider)
      .then(result => {
        Swal.fire({
          position: "top-center",
          icon: "success",
          title: "User Login Successful",
          showConfirmButton: false,
          timer: 1500,
        });
        console.log(result)
        navigate('/');
      })
      .catch(error => {
        Swal.fire({
          icon: "error",
          title: "Oops...",
          text: error.message,
        });
      });
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-r from-green-400 to-blue-500 p-4">
      <div className="flex flex-col md:flex-row items-center justify-center w-full max-w-5xl gap-6">
        {/* Animation */}
        <div className="w-full md:w-1/2">
          <Lottie animationData={animation} className="w-full h-auto" />
        </div>

        {/* Form */}
        <div className="bg-white shadow-2xl rounded-2xl p-6 sm:p-8 w-full md:w-1/2">
          <h2 className="text-2xl sm:text-3xl font-bold text-center text-gray-800 mb-6">
            Please Login
          </h2>

          <form onSubmit={handleSignIn} className="space-y-4 sm:space-y-5">
            {/* Email */}
            <div>
              <label className="block text-sm sm:text-base font-medium text-gray-700 mb-1">
                Email Address
              </label>
              <input
                type="email"
                name="email"
                required
                className="w-full px-3 sm:px-4 py-2 sm:py-3 border rounded-xl focus:ring-2 focus:ring-green-400 outline-none"
                placeholder="example@domain.com"
              />
            </div>

            {/* Password */}
            <div>
              <label className="block text-sm sm:text-base font-medium text-gray-700 mb-1">
                Password
              </label>
              <input
                type="password"
                name="password"
                required
                className="w-full px-3 sm:px-4 py-2 sm:py-3 border rounded-xl focus:ring-2 focus:ring-green-400 outline-none"
                placeholder="Password"
              />
            </div>

            {/* Phone */}
            <div>
              <label className="block text-sm sm:text-base font-medium text-gray-700 mb-1">
                Phone Number
              </label>
              <input
                type="tel"
                name="phone"
                required
                className="w-full px-3 sm:px-4 py-2 sm:py-3 border rounded-xl focus:ring-2 focus:ring-green-400 outline-none"
                placeholder="01XXXXXXXXX"
              />
            </div>

            {/* Submit */}
            <button
              type="submit"
              className="w-full py-3 bg-green-500 text-white font-semibold rounded-xl shadow-lg hover:bg-green-600 transition"
            >
              Login
            </button>
          </form>

          {/* Google Sign In */}
          <button
            onClick={handleGoogleSignIn}
            type="button"
            className="w-full flex items-center justify-center gap-3 py-3 mt-4 border border-gray-300 bg-white text-gray-700 font-medium rounded-xl shadow-md hover:bg-gray-50 transition duration-300"
          >
            <FcGoogle className="text-2xl" />
            <span>Sign in with Google</span>
          </button>

          {/* Extra */}
          <p className="text-center text-sm sm:text-base text-gray-500 mt-6">
            Don’t have an account?{" "}
            <Link
              to={"/register"}
              className="text-green-600 font-medium hover:underline"
            >
              Register here
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Login;

