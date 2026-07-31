import React from "react";
import avtar from "../assets/avtar.png"
// import logo from "../assets/logo.png"
import { FaGithub } from "react-icons/fa";
import { Link } from "react-router-dom";
// import { Link } from "react-router-dom";

const Home = () => {
    return(
        <>
        <div className="grid grid-cols-1 justify-items-center md:grid-cols-2 mt-10 lg:mt-20 w-full">
        <div className="w-96 p-3 border border-white/10 rounded-2xl bg-white/10 shadow-2xl hover:scale-105 hover:transition-all ease-in duration-300 md:ml-10">
            <h1 className="text-2xl capitalize text-white leading-10">hello, i'm <br /> <span className="text-5xl"> imran firdous </span> <br /> web developer</h1>
            <Link to="/Contact"><button className="bg-red-600 px-4 py-1 rounded-2xl capitalize mt-5 transition-all duration-300 text-white border border-white/10 cursor-pointer">contact me</button></Link>
            {/* <button className="bg-red-600 px-4 py-1 rounded-2xl capitalize mt-5 transition-all duration-300 text-white border border-white/10 cursor-pointer">contact me</button> */}
        </div>
        

            <div className="w-52 h-52 rounded-full overflow-hidden shadow-2xl shadow-red-500/40 mt-2">
                <img src={avtar} alt="avatar" className="w-full h-full object-cover"/>
            </div>


        </div>

        
        
        

        
        </>
    )
}


export default Home;