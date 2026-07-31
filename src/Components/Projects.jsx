import React from "react";

const Projects = () => {
    return(
        <>
            <div  className="border border-white/10 rounded-2xl bg-white/10 shadow-2xl hover:scale-105 hover:transition-all ease-in duration-300 text-white text-center mt-15 mx-5 p-5 flex flex-col md:w-[650px] md:mx-auto md:mt-20 lg:w-4xl lg:mx-auto lg:px-8 lg:py-10 lg:mt-30">
                            <h1 className="text-3xl capitalize mb-2 lg:mb-5">projects</h1>
                            <ul>
                                <li>
                                    <a href="https://brand-shoes.netlify.app/" target="_blank" rel="noopener noreferrer">shoe-brand</a>
                                </li>
                            </ul>
                        </div>
        </>
    )
}

export default Projects;