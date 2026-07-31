import React from "react";
import { FaGithub } from "react-icons/fa";

const Contact = () => {
    return(
        <>
            <div  className="border border-white/10 rounded-2xl bg-white/10 shadow-2xl text-white text-center mt-15 mx-5 p-5 flex flex-col md:w-[650px] md:mx-auto md:mt-20 lg:w-4xl lg:mx-auto lg:px-8 lg:py-10 lg:mt-30">
            
                            <h1 className="text-3xl capitalize mb-2 lg:mb-5">contact me</h1>
                            
                            <form action="" className="flex flex-col lg:w-lg lg:mx-auto">
                                <input type="text" placeholder="full name..." className="p-1 capitalize border border-white/10 mb-2" />
                                <input type="text" placeholder="email..." className="p-1 capitalize border border-white/10 mb-2"  />
                                <input type="text" placeholder="message..." className="p-1 capitalize border border-white/10 mb-2"  />
                                <textarea name="" id="" placeholder="type your message..." className="p-1 capitalize border border-white/10 mb-2" rows='3'></textarea>
                                <button className="bg-red-600 px-4 py-1 rounded-2xl capitalize mt-5 transition-all duration-300 text-white border border-white/10 cursor-pointer w-28 mx-auto">submit</button>
                            </form>

            </div>

        </>
    )
}

export default Contact;




