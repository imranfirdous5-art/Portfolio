import React from "react";
import avtar from "../assets/avtar.png"
// import logo from "../assets/logo.png"
import { FaGithub } from "react-icons/fa";
// import { Link } from "react-router-dom";

const Home = () => {
    return(
        <>
        {/* <div className="flex flex-col justify-around items-center border md:flex-row md:px-5">
            logo
            <div>
                <img src={logo} alt="logo" className="w-40" />
            </div>

            main navigation
            <nav className="w-full mb-3 md:mb-1 border">
                <ul className="border capitalize text-white flex flex-row md:justify-center md:gap-3 lg:gap-10">
                    <Link to="/"><li className="border border-transparent px-4 py-1 rounded-2xl hover:border-t-white hover:border-b-white transition-all duration-300 cursor-pointer">home</li></Link>
                    <Link to="/About"><li className="border border-transparent px-4 py-1 rounded-2xl hover:border-t-white hover:border-b-white transition-all duration-300 cursor-pointer">about</li></Link>
                    <Link to="/Skills"><li className="border border-transparent px-4 py-1 rounded-2xl hover:border-t-white hover:border-b-white transition-all duration-300 cursor-pointer">skills</li></Link>
                    <Link to="/Projects"><li className="border border-transparent px-4 py-1 rounded-2xl hover:border-t-white hover:border-b-white transition-all duration-300 cursor-pointer">projects</li></Link>
                    <Link to="/Contact"><li className="border border-transparent px-4 py-1 rounded-2xl hover:border-t-white hover:border-b-white transition-all duration-300 cursor-pointer">contact</li></Link>
                </ul>
            </nav>

            social navigation
            
            <nav className="">
                <ul className="flex flex-row justify-around gap-3">
                    <li><a href="https://github.com/imranfirdous5-art" target="_blank" className="text-2xl text-white"><FaGithub /></a></li>
                    <li><a href="https://github.com/imranfirdous5-art" target="_blank" className="text-2xl text-white"><FaGithub /></a></li>
                </ul>
            </nav>
        


        </div> */}
        

        <div className="grid grid-cols-1 justify-items-center md:grid-cols-2 mt-10 lg:mt-20 w-full">
        <div className="w-96 p-3 border border-white/10 rounded-2xl bg-white/10 shadow-2xl hover:scale-105 hover:transition-all ease-in duration-300 md:ml-10">
            <h1 className="text-2xl capitalize text-white leading-10">hello, i'm <br /> <span className="text-5xl"> imran firdous </span> <br /> web developer</h1>
            <button className="bg-red-600 px-4 py-1 rounded-2xl capitalize mt-5 transition-all duration-300 text-white border border-white/10 cursor-pointer">contact me</button>
        </div>
        

            <div className="w-52 h-52 rounded-full overflow-hidden shadow-2xl shadow-red-500/40 mt-2">
                <img src={avtar} alt="avatar" className="w-full h-full object-cover"/>
            </div>


        </div>

        
        
        

        
        </>
    )
}


export default Home;