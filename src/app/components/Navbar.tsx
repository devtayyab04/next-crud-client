import Link from 'next/link'
import React from 'react'

const Navbar = () => {
  return (
    <>
      <header className="text-gray-600 body-font">
  <div className="container mx-auto flex flex-wrap p-5 flex-col md:flex-row items-center">
    <nav className="flex lg:w-2/5 flex-wrap items-center text-base md:ml-auto cursor-pointer">
      <a  className="mr-5 hover:text-blue-600">Home </a>
      <a className="mr-5 hover:text-blue-600">About</a>
      <a className="mr-5 hover:text-blue-600">Services</a>
      <a className="hover:text-blue-600">Contact us</a>
    </nav>
    <a className="flex order-first lg:order-none lg:w-1/5 title-font font-medium items-center text-gray-900 lg:items-center lg:justify-center mb-4 md:mb-0">
      <span className="ml-3 text-xl">C R U D</span>
    </a>
    <div className="lg:w-2/5 inline-flex lg:justify-end ml-5 lg:ml-0">
<Link href="/createform">
<button
  className="cursor-pointer bg-gradient-to-b from-indigo-500 to-indigo-600 shadow-[0px_4px_32px_0_rgba(99,102,241,.70)] px-6 py-3 rounded-xl border-[1px] border-slate-500 text-white font-medium group"
>
  <div className="relative overflow-hidden">
    <p
      className="group-hover:-translate-y-7 duration-[1.125s] ease-[cubic-bezier(0.19,1,0.22,1)]"
    >
      Create
    </p>
    <p
      className="absolute top-7 left-0 group-hover:top-0 duration-[1.125s] ease-[cubic-bezier(0.19,1,0.22,1)]"
    >
      Create
    </p>
  </div>
</button>
</Link>
    </div>
  </div>
</header>
    </>
  )
}

export default Navbar
