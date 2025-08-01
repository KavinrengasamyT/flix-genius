import React, { useRef, useState } from "react";
import Header from "./Header";
import { validateData } from "../utils/validate";
import { auth } from "../utils/firebase";
import { createUserWithEmailAndPassword } from "firebase/auth";
import {
  GoogleAuthProvider,
  signInWithPopup,
  signInWithEmailAndPassword,
} from "firebase/auth";
import "../utils/firebase";
import { useNavigate } from "react-router-dom";
import { updateProfile } from "firebase/auth";
import { useDispatch } from "react-redux";
import { addUser } from "../utils/userSlice";

const Login = () => {
  const [signIn, setsignIn] = useState(true);
  const [errmsg, seterrmsg] = useState(null);
  const navigate = useNavigate();
  const email = useRef(null);
  const password = useRef(null);
  const name = useRef(null);
  const Dispatch = useDispatch();
  const toggle = () => {
    setsignIn(!signIn);
  };
  const handleGoogleSignUp = () => {
    const provider = new GoogleAuthProvider();

    signInWithPopup(auth, provider)
      .then((result) => {
        const user = result.user;
        console.log("Google Sign-In Successful:", user);
        seterrmsg(null);
        // navigate("/browse");
      })
      .catch((error) => {
        console.error("Google Sign-In Error:", error);
        seterrmsg(error.code + " - " + error.message);
      });
  };

  const handlebuttonClick = () => {
    const emailValue = email.current.value;
    const passwordValue = password.current.value;

    console.log("Email:", emailValue);
    console.log("Password:", passwordValue);

    const message = validateData(emailValue, passwordValue);
    seterrmsg(message);

    if (message) return;
    if (!signIn) {
      createUserWithEmailAndPassword(auth, emailValue, passwordValue)
        .then((userCredential) => {
          // Signed up
          const user = userCredential.user;

          updateProfile(user, {
            displayName: name.current.value,
          })
            .then(() => {
              // Profile updated!
              // ...
              const { uid, email, displayName } = auth.currentUser;
              Dispatch(
                addUser({ uid: uid, email: email, displayName: displayName })
              );
              // navigate("/browse");
            })
            .catch((error) => {
              // An error occurred
              // ...
            });

          // ...
        })
        .catch((error) => {
          const errorCode = error.code;
          const errorMessage = error.message;
          seterrmsg(errorCode + "-" + errorMessage);
          // ..
        });
    } else {
      //sign In

      signInWithEmailAndPassword(
        auth,
        email.current.value,
        password.current.value
      )
        .then((userCredential) => {
          // Signed in
          const user = userCredential.user;
          // navigate("/browse");
          // ...
        })
        .catch((error) => {
          const errorCode = error.code;
          const errorMessage = error.message;
          seterrmsg(errorCode + "-" + errorMessage);
        });
    }
  };
  return (
    <div className="relative h-screen w-screen">
      <img
        src="https://www.pcworld.com/wp-content/uploads/2025/06/Netflix-Hintergrund-1.jpg?quality=50&strip=all"
        alt="Background"
        className="w-full h-full object-cover"
      />

      <div className="absolute inset-0 bg-black bg-opacity-60 z-0"></div>

      <Header />

      <div className="absolute inset-0 flex items-center justify-center z-10">
        <form
          onSubmit={(e) => {
            e.preventDefault();
          }}
          className="bg-black bg-opacity-70 text-white p-8 rounded-md shadow-lg w-full max-w-md"
        >
          <h2 className="text-3xl font-bold mb-6 text-center">
            {signIn ? "Sign In" : "Sign Up"}
          </h2>
          {!signIn && (
            <div className="mb-4">
              <label className="block mb-2 text-sm">Full Name</label>
              <input
                ref={name}
                type="text"
                placeholder="Full Name"
                className="w-full px-4 py-2 rounded bg-gray-800 focus:outline-none"
              />
            </div>
          )}

          <div className="mb-4">
            <label className="block mb-2 text-sm">Email</label>
            <input
              ref={email}
              type="email"
              placeholder="Enter your email"
              className="w-full px-4 py-2 rounded bg-gray-800 focus:outline-none"
            />
          </div>

          <div className="mb-6">
            <label className="block mb-2 text-sm">Password</label>
            <input
              ref={password}
              type="password"
              placeholder="Enter your password"
              className="w-full px-4 py-2 rounded bg-gray-800 focus:outline-none"
            />
          </div>
          <p className="text-red-400">{errmsg}</p>
          <button
            type="submit"
            className="w-full py-2 bg-red-600 hover:bg-red-700 rounded font-semibold"
            onClick={handlebuttonClick}
          >
            {signIn ? "Sign In" : "Sign Up"}
          </button>
          <button
            type="button"
            onClick={handleGoogleSignUp}
            className="w-full mt-4 py-2 bg-blue-600 hover:bg-blue-700 rounded font-semibold"
          >
            {signIn ? "Sign In with Google" : "Sign Up with Google"}
          </button>

          <p className="text-sm mt-4 text-center text-gray-400">
            {/* New to Netflix-GPT?{" "} */}
            {signIn ? "New to Netflix-GPT?  " : "Goto  "}
            <span
              onClick={toggle}
              className="text-white underline cursor-pointer"
            >
              {signIn ? " Sign up now" : "Sign In"}
            </span>
          </p>
        </form>
      </div>
    </div>
  );
};

export default Login;
