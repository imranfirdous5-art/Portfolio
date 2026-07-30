import React from "react";
import logo from "../assets/logo.png"
// import logo from "../assets/logo.png"
import { FaGithub } from "react-icons/fa";
import { Link } from "react-router-dom";


const Nav = () => {
    return(
        <>
            <div className="flex flex-col justify-around items-center border md:flex-row md:px-5">
                        {/* logo */}
                        <div>
                            <img src={logo} alt="logo" className="w-40" />
                        </div>
            
                        {/* main navigation */}
                        <nav className="w-full mb-3 md:mb-1 border">
                            <ul className="border capitalize text-white flex flex-row justify-center md:justify-center md:gap-3 lg:gap-10">
                                <Link to="/"><li className="border border-transparent px-4 py-1 rounded-2xl hover:border-t-white hover:border-b-white transition-all duration-300 cursor-pointer">home</li></Link>
                                <Link to="/About"><li className="border border-transparent px-4 py-1 rounded-2xl hover:border-t-white hover:border-b-white transition-all duration-300 cursor-pointer">about</li></Link>
                                <Link to="/Skills"><li className="border border-transparent px-4 py-1 rounded-2xl hover:border-t-white hover:border-b-white transition-all duration-300 cursor-pointer">skills</li></Link>
                                <Link to="/Projects"><li className="border border-transparent px-4 py-1 rounded-2xl hover:border-t-white hover:border-b-white transition-all duration-300 cursor-pointer">projects</li></Link>
                                <Link to="/Contact"><li className="border border-transparent px-4 py-1 rounded-2xl hover:border-t-white hover:border-b-white transition-all duration-300 cursor-pointer">contact</li></Link>
                            </ul>
                        </nav>
            
                        {/* social navigation */}
                        {/* <div className="mt-20 border flex justify-center"></div> */}
                        <nav className="">
                            <ul className="flex flex-row justify-around gap-3">
                                <li><a href="https://github.com/imranfirdous5-art" target="_blank" className="text-2xl text-white"><FaGithub /></a></li>
                                <li><a href="https://github.com/imranfirdous5-art" target="_blank" className="text-2xl text-white"><FaGithub /></a></li>
                            </ul>
                        </nav>
                    
            
            
                    </div>
        </>
    )
}

export default Nav;