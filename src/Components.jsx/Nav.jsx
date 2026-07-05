import React from "react";

const Nav = () => {
    return(
        <>
        <div className="flex justify-center">
            <nav className="w-2xl">
                <ul className="capitalize text-white flex flex-row justify-evenly">
                    <li className="border border-transparent px-4 py-1 rounded-2xl hover:border-t-white hover:border-b-white transition-all duration-300 cursor-pointer">home</li>
                    <li className="border border-transparent px-4 py-1 rounded-2xl hover:border-t-white hover:border-b-white transition-all duration-300 cursor-pointer">about</li>
                    <li className="border border-transparent px-4 py-1 rounded-2xl hover:border-t-white hover:border-b-white transition-all duration-300 cursor-pointer">skills</li>
                    <li className="border border-transparent px-4 py-1 rounded-2xl hover:border-t-white hover:border-b-white transition-all duration-300 cursor-pointer">projects</li>
                    <li className="border border-transparent px-4 py-1 rounded-2xl hover:border-t-white hover:border-b-white transition-all duration-300 cursor-pointer">contact</li>
                    
                </ul>
            </nav>
        </div>
        

        
        <div className="grid grid-cols-2">
        <div className="mt-20 border w-10">
            <nav>
                <ul>
                    <li><a href="https://facebook.com" target="_blank">google</a></li>
                    <li></li>
                </ul>
            </nav>
        </div>
        <div className="w-96 p-3 mt-20 ml-10 border border-white/10 rounded-2xl bg-white/10 shadow hover:scale-105 hover:transition-all ease-in duration-300">
            <h1 className="text-2xl capitalize text-white leading-10">i'm <br /> <span className="text-5xl"> imran firdous </span> <br /> web developer</h1>
            <button className="bg-red-600 px-4 py-1 rounded-2xl capitalize mt-5 transition-all duration-300 text-white border border-white/10 cursor-pointer">contact me</button>
        </div>
        {/* <div className="mt-20 border">helo</div> */}
        

        </div>





        </>
    )
}


export default Nav;