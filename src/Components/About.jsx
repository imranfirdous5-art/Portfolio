import React from "react";

const About = () => {
    return(
        <>
            <div  className="border border-white/10 rounded-2xl bg-white/10 shadow-2xl hover:scale-105 hover:transition-all ease-in duration-300 text-white text-center mt-15 mx-5 p-5 flex flex-col md:w-[550px] md:mx-auto md:mt-20 lg:w-3xl lg:mx-auto lg:p-10 lg:mt-30">
                <h1 className="text-3xl capitalize mb-2 lg:mb-5">about me</h1>
                    <p>I’m a passionate Web Developer focused on building responsive, modern, and user-friendly web applications. I work
                        with HTML, CSS, JavaScript, React.js, and Tailwind CSS.
                        As a fresher, I am eager to learn, build real-world projects, solve problems, and grow as a professional developer.
                    </p>
            </div>
        </>
    )
}

export default About;