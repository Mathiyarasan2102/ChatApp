import React, { useContext, useState } from 'react'
import assets from '../assets/assets'
import { AuthContext } from '../../context/AuthContext'
import toast from 'react-hot-toast'


const LoginPage = () => {
  const [currState, setCurrState] = useState("Signup")
  const [fullName, setFullName] = useState("")
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [bio, setBio] = useState("")
  const [isDataSubmitted, setIsDataSubmitted] = useState(false);
  const [agreedToTerms, setAgreedToTerms] = useState(false);

  const { login, guestLogin } = useContext(AuthContext);


  const onSubmitHandler = (event) => {
    event.preventDefault();

    if (currState === "Signup" && !agreedToTerms) {
      toast.error("Please agree to the terms & privacy policy before signing up.");
      return;
    }

    if (currState === 'Signup' && !isDataSubmitted) {
      setIsDataSubmitted(true)
      return;
    }
    login(currState === "Signup" ? 'signup' : 'login', { fullName, email, password, bio })

  }



  return (
    <div className='min-h-screen bg-cover bg-center flex items-center justify-center gap-8 sm:justify-evenly max-sm:flex-col backdrop-blur-2xl'>
      {/* Left side logo */}
      <img
        src={assets.logo_big}
        alt="logo"
        className='w-[min(30vw,250px)]'
      />

      {/* -------- Flip Container -------- */}
      <div className={`relative w-[380px] w-full max-w-[380px] transition-all duration-700 ease-in-out [perspective:1000px] 
        ${currState === "Login" ? "h-[520px]" : "h-[660px]"}`}>
        {/* Inner flipping card */}
        <div
          className={`absolute inset-0 transition-transform duration-700 [transform-style:preserve-3d] 
          ${currState === "Login" ? "[transform:rotateY(-180deg)]" : ""}`}
        >
          {/* -------- Sign Up Form (Front) -------- */}
          <form
            onSubmit={onSubmitHandler}
            className='absolute inset-0 border-2 bg-white/10 text-white border-gray-500 p-8 flex flex-col justify-center gap-4 rounded-lg shadow-lg backface-hidden h-full overflow-y-auto'
          >
            <h2 className='font-medium text-2xl flex justify-between items-center'>
              Sign Up
              {isDataSubmitted && (
                <img
                  onClick={() => setIsDataSubmitted(false)}
                  src={assets.arrow_icon}
                  alt=""
                  className='w-5 cursor-pointer'
                />
              )}
            </h2>

            {!isDataSubmitted && (
              <>
                <input
                  onChange={(e) => setFullName(e.target.value)}
                  value={fullName}
                  type="text"
                  className='p-2 border border-gray-500 rounded-md focus:outline-none'
                  placeholder='Full Name'
                  required
                />
                <input
                  onChange={(e) => setEmail(e.target.value)}
                  value={email}
                  type="email"
                  className='p-2 border border-gray-500 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500'
                  placeholder='Email'
                  autoComplete="current-password"
                  required
                />
                <input
                  onChange={(e) => setPassword(e.target.value)}
                  value={password}
                  type="password"
                  className='p-2 border border-gray-500 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500'
                  placeholder='Password'
                  autoComplete="current-password"
                  required
                />
              </>
            )}

            {isDataSubmitted && (
              <textarea
                onChange={(e) => setBio(e.target.value)}
                value={bio}
                rows={4}
                className='p-2 border border-gray-500 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500'
                placeholder='Provide a short bio...'
                required
              ></textarea>
            )}

            <button
              type='submit'
              className='py-3 bg-gradient-to-r from-purple-400 to-violet-600 text-white rounded-md cursor-pointer'
            >
              Create Account
            </button>

            <div className="flex justify-center text-sm text-gray-300">
              <p>or</p>
            </div>

            <button
              type="button"
              onClick={guestLogin}
              className='py-3 border border-violet-500 text-violet-400 rounded-md cursor-pointer hover:bg-violet-500/10 transition-colors'
            >
              One-Click Guest Login
            </button>

            <div className='flex items-center gap-2 text-sm text-gray-400'>
              <input type="checkbox" checked={agreedToTerms}
                onChange={(e) => setAgreedToTerms(e.target.checked)}
              />
              <p>Agree to the terms & privacy policy.</p>
            </div>

            <p className='text-sm text-gray-300'>
              Already have an account?{" "}
              <span
                onClick={() => { setCurrState("Login"); setIsDataSubmitted(false) }}
                className='font-medium text-violet-400 cursor-pointer'
              >
                Login here
              </span>
            </p>
          </form>

          {/* -------- Login Form (Back) -------- */}
          <form
            onSubmit={onSubmitHandler}
            className='absolute inset-0 border-2 bg-white/10 text-white border-gray-500 p-8 flex flex-col justify-center gap-4 rounded-lg shadow-lg [transform:rotateY(-180deg)] backface-hidden h-full overflow-y-auto'
          >
            <h2 className='font-medium text-2xl text-center'>Login</h2>

            <input
              onChange={(e) => setEmail(e.target.value)}
              value={email}
              type="email"
              className='p-2 border border-gray-500 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500'
              placeholder='Email'
              autoComplete="current-password"
              required
            />
            <input
              onChange={(e) => setPassword(e.target.value)}
              value={password}
              type="password"
              className='p-2 border border-gray-500 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500'
              placeholder='Password'
              autoComplete="current-password"
              required
            />

            <button
              type='submit'
              className='py-3 bg-gradient-to-r from-purple-400 to-violet-600 text-white rounded-md cursor-pointer'
            >
              Login Now
            </button>

            <div className="flex justify-center text-sm text-gray-300">
              <p>or</p>
            </div>

            <button
              type="button"
              onClick={guestLogin}
              className='py-3 border border-violet-500 text-violet-400 rounded-md cursor-pointer hover:bg-violet-500/10 transition-colors'
            >
              One-Click Guest Login
            </button>

            <p className='text-sm text-gray-300 text-center'>
              Don’t have an account?{" "}
              <span
                onClick={() => setCurrState("Signup")}
                className='font-medium text-violet-400 cursor-pointer'
              >
                Click here
              </span>
            </p>
          </form>
        </div>
      </div>
    </div>
  )
}

export default LoginPage
