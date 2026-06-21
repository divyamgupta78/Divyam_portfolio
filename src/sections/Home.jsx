import React, {useState, useEffect, useMemo } from 'react';
import ParticlesBackground from '../components/ParticlesBackground';
import {motion, scale} from 'framer-motion';
import { FaGithub } from "react-icons/fa";
import { FaLinkedin } from "react-icons/fa6";
import { SiLeetcode, SiCodechef } from "react-icons/si";

const socials = [
    {Icon: FaLinkedin , label: "LinkedIn", href:"https://www.linkedin.com/in/divyam-g-197a93259/"},
    {Icon: FaGithub , label: "Github", href:"https://github.com/divyamgupta78"},
    {Icon: SiLeetcode , label: "LeetCode", href:"https://leetcode.com/divyamgupta287"},
    {Icon: SiCodechef , label: "CodeChef", href:"https://www.codechef.com/users/divyamgupta287"}
  ]

const glowVariants = {
  initial : {scale:1, y:0 , filter: "drop-shadow(0 0 0 rgba(0,0,0,0))"},
 hover: {
  scale: 1.2 , y: -3,
  filter:" drop-shadow(0 0 8px rgba(13,88,204,0.9)) drop-shadow(0 0 18px rgba(16,185,129,0.8)",
  transition: {type : "spring", stiffness : 300, damping :15}
},
tap : { scale:0.95 , y:0 , transition:{duration:0.08}}
}
const Home = () => {
  
  const roles = useMemo(()=>["Java Full Stack Developer", "Spring Boot Developer"], [])
  const [index , setIndex] = React.useState(0); 
  const [subIndex , setSubIndex] = React.useState(0);
  const [deleting, setDeleting] = React.useState(false)


  React.useEffect(() => {
    const current = roles[index];
    const timeout = setTimeout(()=>{
    if(!deleting && subIndex < current.length) setSubIndex(v => v+1);
    else if(!deleting && subIndex === current.length) setTimeout(() => setDeleting(true),1200 );
    else if(deleting && subIndex >0) setSubIndex(v => v-1);
    else if(deleting && subIndex === 0) {setDeleting(false); setIndex(p =>(p + 1)% roles.length);}
    
    } , deleting ? 40 : 60)

    return ()=> clearTimeout(timeout);

  },[subIndex , index , deleting , roles])
  return (
    <section
    id='home' className='w-full h-screen bg-black relative overflow-hidden'>
<ParticlesBackground/>
<div className='absolute inset-0 '>
  <div className='absolute -top-32 -left-32 
  w-[70vw] sm:w-[z-500vw] md:h-[40vw]
  max-w-125 max-h-125
  rounded-full bg-linear-to-r from-[#302b63] via[#00bf8f] to-[#1cd8d2] opacity-30
  sm:opacity-20 md:opacity-10
  blur-[100px] sm:blur-[130px] md:blur-[150px]
  animate-pulse'>

  </div>

  <div className='absolute bottom-0 right-0 
  w-[70vw] sm:w-[z-500vw] md:h-[40vw]
  max-w-125 max-h-125
  rounded-full bg-linear-to-r from-[#302b63] via[#00bf8f] to-[#1cd8d2] opacity-30
  sm:opacity-20 md:opacity-10
  blur-[100px] sm:blur-[130px] md:blur-[150px]
  animate-pulse delay-500'>

  </div>

</div>

  <div className='relative z-10 h-full w-full max-w-7xl mx-auto px-4 grid grid-cols-1 lg-grid-cols-2'>
    <div className=' flex flex-col justify-center h-full text-center lg-text-left relative'>
      <div className='w-full lg:pr-24 mx-auto max-w-7xl'>
        <motion.div
        className='mb-3 py-10 text-xl sm:text-2xl  md:text-3xl lg:text-4xl font-semibold text-white tracking-wide min-h-[1.6em]'
        initial={{opacity:0 , y:12}}
        animate = {{opacity:1 , y:0}}
        transition={{duration:0.6}}>
        
        <span >
          {roles[index].substring(0, subIndex)}
        </span>
        <span className='inline-block w-0.5 ml-1 lg:mr-185  bg-white animate-pulse align-middle'
        style={{height:"1em"}}>

        </span>
        </motion.div>

        <motion.h1 className='text-4xl sm:text-5xl md:text-6xl lg:mr-209  lg:text-7xl font-bold text-transparent bg-clip-text bg-linear-to-r 
        from-[#1cd8d2] via-[#00bf8f] to-[#302b63] drop-shadow-lg'
        initial={{opacity:0, y:40}}
        animate={{opacity:1, y:0}}
        transition={{duration:1}}>
          Hello, I'm
          <br />
           <span className='text-white font-bold text-5xl lg:mr-204  sm:text-6xl md:text-7xl lg:text-7xl  lg:whitespace-nowrap'
           >Divyam Gupta</span>
        </motion.h1>
        <motion.p className='mt-6 text-base sm:text-lg md:text-xl text-gray-300 max-w-2xl mx-auto lg:mx-0'
        initial={{opacity:0, y:20}}
        animate={{opacity:1, y:0}}
        transition={{delay:0.4, duration:0.8}}>
          Aspiring Java Full Stack Developer with a strong foundation in Core Java, OOP, Data Structures, and SQL — building scalable, user-focused applications.
        </motion.p>
        <motion.div className='mt-10 flex flex-wrap items-center justify-center lg:justify-start gap-6'
        initial={{opacity:0}}
        animate={{opacity:1}}
        transition={{delay:0.8, duration:0.8}}>
          <a href="#projects"
          className='px-6 py-3 rounded-full font-medium text-lg text-white bg-linear-to-r
          from-[#1cd8d2] via-[#00bf8f] to-[#302b63] shadow-lg hover:scale-105 transition-all'>View My Work</a>
          <a href="/Divyam%20Gupta%20dev%20resume%20sp.pdf"
          download  
          className='px-6 py-3 rounded-full text-lg font-medium text-black bg-white hover:bg-gray-200 shadow-lg
          hover:scale-105 transition-all'>My Resume</a>
        </motion.div>
        <div className='mt-10 flex gap-6 text-2xl md:text-3xl justify-center lg:justify-start'>
          {socials.map(({Icon , label , href}) =>(
            <motion.a href={href}
            key={label}
            target="_blank"
            aria-label = {label}
            rel='noopener noreferrer'
            variants={glowVariants}
            initial="initial"
            whileHover="hover"
            whileTap="tap"
            className='text-gray-300'>
              <Icon/>
            </motion.a>
          ))}
          {/* <FaLinkedin />
          <FaGithub /> */}
        </div>
      </div>
    </div>


  </div>
    </section>
  )
}

export default Home