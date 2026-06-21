import React from 'react'
import { motion } from 'framer-motion'
import { FaGraduationCap, FaTrophy, FaCertificate, FaDownload } from 'react-icons/fa'

const Resume = () => {
  const education = [
    {
      title: "B.Tech, Computer Science Engineering",
      institution: "Technocrats Institute of Technology and Excellence, Bhopal",
      period: "2022 – 2026"
    },
    {
      title: "Higher Secondary (Class XII), CBSE",
      institution: "Suditi Global Academy",
      period: "2021 – 2022"
    },
    {
      title: "Secondary (Class X), UP Board",
      institution: "",
      period: "2019 – 2020"
    }
  ]

  const achievements = [
    "Solved 150+ coding problems across LeetCode and CodeChef, strengthening data structures and problem-solving skills.",
    "Secured 2nd place in Technostorm, a college-level technical competition."
  ]

  const certifications = [
    "Java Full Stack Development — JSpider, Noida (2022 – 2026)",
    "Microsoft Azure Fundamental (AZ-900)"
  ]

  return (
    <section id='resume' className='min-h-screen w-full flex items-center justify-center relative bg-black text-white overflow-hidden'>
      <div className='absolute inset-0 pointer-events-none'>
        <div className='absolute top-1/4 left-0 w-75 h-75 rounded-full bg-linear-to-r from-[#302b63] via-[#00bf8f] to-[#1cd8d2] opacity-20 blur-[120px] animate-pulse'/>
        <div className='absolute bottom-1/4 right-0 w-75 h-75 rounded-full bg-linear-to-r from-[#302b63] via-[#00bf8f] to-[#1cd8d2] opacity-20 blur-[120px] animate-pulse delay-500'/>
      </div>

      <div className='relative z-10 max-w-5xl w-full mx-auto px-6 md:px-10 lg:px-12 py-20 flex flex-col gap-16'>
        <motion.div className='text-center'
          initial={{ opacity: 0, y: -30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}>
          <h2 className='text-4xl sm:text-5xl font-bold bg-clip-text text-transparent bg-linear-to-r from-[#1cd8d2] via-[#00bf8f] to-[#302b63]'>
            Resume
          </h2>
          <p className='mt-2 text-white/80 text-lg'>Education, Achievements & Certifications</p>
        </motion.div>

        <div className='grid grid-cols-1 md:grid-cols-3 gap-8'>
          <motion.div className='md:col-span-1'
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            viewport={{ once: true }}>
            <div className='rounded-2xl border border-white/10 bg-white/5 p-6 h-full'>
              <div className='flex items-center gap-3 mb-6'>
                <FaGraduationCap className='text-[#00bf8f] text-2xl' />
                <h3 className='text-xl font-bold'>Education</h3>
              </div>
              <div className='space-y-6'>
                {education.map((item, i) => (
                  <div key={i} className='border-l-2 border-[#00bf8f]/50 pl-4'>
                    <p className='text-sm text-[#00bf8f] font-medium'>{item.period}</p>
                    <p className='text-white font-semibold'>{item.title}</p>
                    {item.institution && (
                      <p className='text-gray-400 text-sm'>{item.institution}</p>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </motion.div>

          <motion.div className='md:col-span-2 flex flex-col gap-8'
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            viewport={{ once: true }}>
            <div className='rounded-2xl border border-white/10 bg-white/5 p-6'>
              <div className='flex items-center gap-3 mb-4'>
                <FaTrophy className='text-yellow-400 text-2xl' />
                <h3 className='text-xl font-bold'>Achievements</h3>
              </div>
              <ul className='space-y-3'>
                {achievements.map((item, i) => (
                  <li key={i} className='flex items-start gap-3 text-gray-300'>
                    <span className='text-yellow-400 mt-1'>•</span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            <div className='rounded-2xl border border-white/10 bg-white/5 p-6'>
              <div className='flex items-center gap-3 mb-4'>
                <FaCertificate className='text-blue-400 text-2xl' />
                <h3 className='text-xl font-bold'>Certifications</h3>
              </div>
              <ul className='space-y-3'>
                {certifications.map((item, i) => (
                  <li key={i} className='flex items-start gap-3 text-gray-300'>
                    <span className='text-blue-400 mt-1'>•</span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </motion.div>
        </div>

        <motion.div className='text-center'
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
          viewport={{ once: true }}>
          <a href="/Divyam%20Gupta%20dev%20resume%20sp.pdf" download
            className='inline-flex items-center gap-3 px-8 py-4 rounded-full font-semibold text-lg text-black bg-white hover:bg-gray-200 shadow-lg hover:scale-105 transition-all'>
            <FaDownload />
            Download Resume
          </a>
        </motion.div>
      </div>
    </section>
  )
}

export default Resume
