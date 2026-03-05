import React from 'react';
import { Link } from 'react-router-dom'; 

export const NavBar = () => {
  return (
    <>
     <nav className="bg-gray-900 text-white p-4">

      <div className="flex justify-between items-center max-w-6xl mx-auto">

        <h1 className="text-xl font-bold">
          My App
        </h1>

        <div className="space-x-4">
          <Link to="/" className="hover:text-gray-300">
           Login
          </Link>

        </div>

      </div>

    </nav>
    </>
  )
}
