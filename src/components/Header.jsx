import React, { useEffect } from "react";
import { getAuth, signOut, onAuthStateChanged } from "firebase/auth";
import { useNavigate, useLocation } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { addUser, removeUser } from "../utils/userSlice";
import { Logo_URL, SUPPORTED_LANGUAGES } from "../utils/constants";
import { toggleGPT } from "../utils/gptSlice";
import { changeLanguage } from "../utils/configSlice";

const Header = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const location = useLocation();
  const user = useSelector((state) => state.user);
  const show = useSelector((store) => store.gpt.showGPT);

  // ✅ Move language change handler here
  const handleLanguageChange = (e) => {
    dispatch(changeLanguage(e.target.value));
  };

  const handleGPT = () => {
    dispatch(toggleGPT());
  };

  const handleSignOut = () => {
    const auth = getAuth();
    signOut(auth)
      .then(() => dispatch(removeUser()))
      .catch((error) => console.error("Sign out error", error));
  };

  useEffect(() => {
    const auth = getAuth();
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      if (user) {
        const { uid, email, displayName } = user;
        dispatch(addUser({ uid, email, displayName }));
        if (location.pathname === "/") {
          navigate("/browse");
        }
      } else {
        dispatch(removeUser());
        if (location.pathname !== "/") {
          navigate("/");
        }
      }
    });

    return () => unsubscribe();
  }, [dispatch, navigate, location.pathname]);

  return (
    <div className="absolute top-0 left-0 w-full px-6 py-4 z-20 bg-transparent">
      <div className="flex justify-between items-center w-full">
        <h1 className="text-2xl font-extrabold tracking-wide drop-shadow-md">
          <span className="text-red-600">NETFLIX</span>
          <span className="text-sky-400">-GPT</span>
        </h1>

        {user && location.pathname !== "/" && (
          <div className="flex">
            {show && (
              <select
                onChange={handleLanguageChange} // ✅ Now used here
                className="p-2 mr-8 my-1 bg-purple-800 text-white text-2xl font-bold rounded-md cursor-pointer transition-transform duration-300 hover:scale-110"
              >
                {SUPPORTED_LANGUAGES.map((lang) => (
                  <option key={lang.identifier} value={lang.identifier}>
                    {lang.name}
                  </option>
                ))}
              </select>
            )}

            <button
              onClick={handleGPT}
              className="p-2 mr-8 my-1 bg-purple-800 text-white text-2xl font-bold rounded-md cursor-pointer transition-transform duration-300 hover:scale-110"
            >
              {show ? "Home Page" : "GPT Search"}
            </button>

            <img
              onClick={handleSignOut}
              className="w-12 h-14 cursor-pointer transition-transform duration-300 hover:scale-110"
              src={Logo_URL}
              alt="Logout"
            />

            <h5 className="ml-2">{user.displayName}</h5>
          </div>
        )}
      </div>
    </div>
  );
};

export default Header;
