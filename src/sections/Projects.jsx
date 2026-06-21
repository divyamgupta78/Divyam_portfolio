import React, { useEffect, useMemo, useRef, useState } from 'react'
import photo1 from "../assets/Screenshot 2026-01-09 122403.png"
import photo2 from "../assets/Astra.png"
import photo3 from "../assets/kora.png"
import {motion, AnimatePresence, useMotionValueEvent, useScroll } from 'framer-motion'

const useIsMobile = (query = '(max-width : 639px)') =>{
  const [isMobile, setIsMobile] = useState(
    typeof window !== "undefined" ? window.matchMedia(query).matches : false
  )
  useEffect(() => {
   if(typeof window === "undefined") return;
   const mql = window.matchMedia(query)
   const handler = (e) =>setIsMobile(e.matches);
   mql.addEventListener("change", handler);
   return () => mql.removeEventListener("change", handler)
  }, [query])
  return isMobile
}
const Projects = () => {
  const isMobile = useIsMobile();
  const sceneRef = useRef(null);

  const projects = useMemo(
    () => [
      {
        title: "CodeNex — Collaborative Coding Platform",
        link: "https://code-nex-delta.vercel.app/",
        bgColor: "#000000",
        image: photo1,
        tech: "HTML, CSS, JavaScript, Node.js, MySQL"
      },
      {
        title: "Banking Management System",
        link: "#",
        bgColor: "#1a3a5c",
        image: photo2,
        tech: "Java, JDBC, MySQL"
      },
      {
        title: "KORA_X",
        link: "https://korax-mu.vercel.app/",
        bgColor: "#0d1b2a",
        image: photo3,
        tech: "React, Vite, Tailwind CSS"
      },
    ],
    []
  );

  const {scrollYProgress} = useScroll({
     target:sceneRef,
     offset : ["start start", "end end"]
})
  const thresholds = projects.map((_,i) => (i+1)/projects.length);
  const [activeIndex, setActiveIndex] = useState(0);

  useMotionValueEvent(scrollYProgress , "change", (v) => {
    const idx = thresholds.findIndex((t)=> v <= t);
    setActiveIndex(idx === -1 ? thresholds.length -1 : idx)
  });
   
  const activeProject = projects[activeIndex];
  return (
    <section id='projects' 
    ref={sceneRef}
    className='relative text-white'
    style={{
      height: `${100*projects.length}vh`,
      backgroundColor: activeProject.bgColor,
      transition : "background-color 400ms ease"
    }}>
      <div className='sticky top-0 h-screen flex flex-col items-center justify-center'>
      <h2 className={`text-3xl font-semibold z-10 text-center ${
        isMobile ? "mt-4" : "mt-8"
      }`}>
        My Projects
        
      </h2>
      <div className={`relative w-full flex-1 flex items-center justify-center ${
        isMobile ? "-mt-4": ""
      }`}>
        {projects.map((project , idx)=>(
          <div key={project.title}
          className={`absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 transition-all duration-500 ${
            activeIndex === idx ? "opacity-100 z-20" : "opacity-0 z-0 sm:z-10"
          }`}
          style={{width : "85%", maxWidth : "1200px"}}>
            <AnimatePresence mode="wait">
              {activeIndex === idx && (
                <motion.h3 key={project.title}
                initial = {{opacity:0, y:-30}}
                animate = {{opacity:1, y:0}}
                exit={{opacity:0, y: 30}}
                transition={{duration:0.5, ease:"easeOut"}}
                className={`block text-center text-[clamp(1.2rem,4vw,3rem)] text-white/95 sm:absolute sm:-top-20 sm:left-[5%] lg:left-[-5%] sm:mb-0
                italic font-semibold ${
                  isMobile ? "-mt-24": ""
                }`}
                style={{
                  zIndex: 5,
                  textAlign: isMobile ? "center" : "left",
                }}>
                  {project.title}
                </motion.h3>
               )}
            </AnimatePresence>
            <div className={`relative  w-full overflow-hidden bg-black/20 shadow-2xl
              md:shadow-[0_35px_60px_-15px_rgba(0,0,0,0.7)] ${
                isMobile ? "mb-6 rounded-lg" : "mb-10 sm:mb-12 rounded-xl"
              }
              h-[62vh] sm:h-[66vh]`}
              style={{zIndex : 10, transition:"box-shadow 250ms ease"} }>
              <img src={project.image} alt={project.title} 
              className='w-full h-full object-cover drop-shadow-xl md:drop-shadow-2xl'
              style={{
                position:"relative",
                zIndex: 10,
                filter: "drop-shadow(0,16px 40px rgba(0,0,0,0.65)",
                transition:"filter 200ms ease",
              }}
              loading="lazy"
           />
           <div className='pointer-events-none absolute inset-0'
           style={{
            zIndex: 11,
            background: "linear-gradient(180deg, rgba(0,0,0,0.12) 0% , rgba(0,0,0,0) 40%)"
           }}>
           </div>
            </div>
            <p className='text-center text-sm sm:text-base text-gray-300 mt-2'>
              {project.tech}
            </p>
            {project.link && project.link !== "#" && (
              <div className='text-center mt-3'>
                <a href={project.link} target="_blank" rel="noopener noreferrer"
                  className='inline-block px-5 py-2 rounded-full text-sm font-medium text-white bg-linear-to-r from-[#1cd8d2] via-[#00bf8f] to-[#302b63] hover:scale-105 transition-all shadow-lg'>
                  Live Demo
                </a>
              </div>
            )}
          </div>
        ))}
      </div>
      </div>
    </section>
  )
}

export default Projects
