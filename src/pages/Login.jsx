import React, { useRef, useEffect } from 'react';

export const Login = () => {

  const emailRef = useRef(null);

  useEffect(() => {
    emailRef.current.focus();
  }, []);



  return (
    <>
      <div className="flex justify-center mt-20">

      <form className="flex flex-col gap-4 w-80">

        <h2 className="text-xl font-bold text-center">
          Login
        </h2>

        <input
          ref={emailRef}
          type="email"
          placeholder="Email"
          className="border p-2 rounded"
        />

        <input
          type="password"
          placeholder="Password"
          className="border p-2 rounded"
        />

        <button className="bg-blue-500 text-white p-2 rounded hover:bg-blue-700">
          Login
        </button>

      </form>

    </div>
    </>
    
  )
}
