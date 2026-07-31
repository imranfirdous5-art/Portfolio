import React from "react";
import { FaHtml5, FaCss3Alt, FaBootstrap, FaNodeJs, FaGithub  } from "react-icons/fa";
import { IoLogoJavascript } from "react-icons/io";
import { RiReactjsFill, RiTailwindCssFill } from "react-icons/ri";
import { SiExpress, SiMongodb } from "react-icons/si";
import { VscVscode } from "react-icons/vsc";


const Skills = () => {
    return(
        <>
            <div  className="border border-white/10 rounded-2xl bg-white/10 shadow-2xl hover:scale-105 hover:transition-all ease-in duration-300 text-white text-center mt-15 mx-5 p-5 flex flex-col md:w-[650px] md:mx-auto md:mt-20 lg:w-4xl lg:mx-auto lg:px-8 lg:py-10 lg:mt-30">
                <h1 className="text-3xl capitalize mb-2 lg:mb-5">skills</h1>
                    <ul className="grid grid-cols-3 md:grid-cols-4 gap-2 md:gap-5 lg:gap-9">
                    <li className="border text-6xl flex flex-col justify-center items-center text-white rounded-lg"><FaHtml5 /><span className="text-sm uppercase">html</span></li>
                    <li className="border text-6xl flex flex-col justify-center items-center text-white rounded-lg"><FaCss3Alt /><span className="text-sm uppercase">css3</span></li>
                    <li className="border text-6xl flex flex-col justify-center items-center text-white rounded-lg"><IoLogoJavascript /><span className="text-sm uppercase">javascript</span></li>
                    <li className="border text-6xl flex flex-col justify-center items-center text-white rounded-lg"><RiReactjsFill /><span className="text-sm uppercase">react js</span></li>
                    <li className="border text-6xl flex flex-col justify-center items-center text-white rounded-lg"><FaBootstrap /><span className="text-sm uppercase">bootstrap</span></li>
                    <li className="border text-6xl flex flex-col justify-center items-center text-white rounded-lg"><RiTailwindCssFill /><span className="text-sm uppercase">tailwindcss</span></li>
                    <li className="border text-6xl flex flex-col justify-center items-center text-white rounded-lg"><FaNodeJs /><span className="text-sm uppercase">node js</span></li>
                    <li className="border text-6xl flex flex-col justify-center items-center text-white rounded-lg"><SiExpress /><span className="text-sm uppercase">express js</span></li>
                    <li className="border text-6xl flex flex-col justify-center items-center text-white rounded-lg"><SiMongodb /><span className="text-sm uppercase">mongodb</span></li>
                    <li className="border text-6xl flex flex-col justify-center items-center text-white rounded-lg"><FaGithub /><span className="text-sm uppercase">github</span></li>
                    <li className="border text-6xl flex flex-col justify-center items-center text-white rounded-lg"><VscVscode /><span className="text-sm uppercase">vs code</span></li>
                    
                </ul>
            </div>
        </>
    )
}

export default Skills;