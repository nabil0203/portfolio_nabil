'use client'

import { motion } from 'framer-motion'
import ScrollIndicator from './ScrollIndicator'
import HeroButton from './HeroButton'
import HeroImage from './HeroImage'
import RotatingTitle from './RotatingTitle'
import { Github, FileText, Linkedin, ScrollText } from 'lucide-react'
import { personalInfo, contactData } from '@/data/portfolioData'

const container = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.1, delayChildren: 0.1 } },
}

const item = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut' as const } },
}

export default function HeroSection() {
  return (
    <section
      id="hero"
      className="relative min-h-[100dvh] flex flex-col justify-center items-center bg-steel-800 text-steel-50 overflow-hidden pt-16 md:pt-0"
    >
      <div className="w-full">
        <div className="relative z-10 mx-auto w-full max-w-7xl px-5 sm:px-8 flex flex-col md:flex-row items-center justify-between gap-9 md:gap-10 lg:gap-20 py-8 md:py-12">
          {/* Text */}
          <motion.div
            className="flex-1 min-w-0 w-full flex flex-col items-center text-center md:items-start md:text-left order-2 md:order-1"
            variants={container}
            initial="hidden"
            animate="visible"
          >
            <motion.h1
              variants={item}
              className="font-display text-[2rem] sm:text-6xl md:text-6xl lg:text-7xl xl:text-6xl font-extrabold tracking-tight leading-[1.05] md:leading-[0.95] text-balance text-steel-50 mb-3 md:mb-8"
            >
              {personalInfo.name}
            </motion.h1>

            <motion.h2
              variants={item}
              className="w-full min-h-8 text-xl md:text-2xl lg:text-3xl font-bold text-steel-300 mb-3 md:mb-6 max-w-2xl"
            >
              <RotatingTitle titles={personalInfo.title.split(',').map(t => t.trim())} />
            </motion.h2>

            <motion.p
              variants={item}
              className="text-[15px] sm:text-lg text-steel-400 leading-relaxed max-w-2xl mb-6 md:mb-10"
            >
              {personalInfo.heroDescription}
            </motion.p>

            <motion.div variants={item} className="grid w-full max-w-xl grid-cols-2 gap-3 xl:grid-cols-4">
              {/* Resume and CV: full width on phones */}
              {contactData.cv && (
                <div className="col-span-2 grid md:col-span-1">
                  <HeroButton href={contactData.cv} Icon={ScrollText} ariaLabel="View my CV">
                    CV
                  </HeroButton>
                </div>
              )}
              {contactData.resume && (
                <div className="col-span-2 grid md:col-span-1">
                  <HeroButton href={contactData.resume} Icon={FileText} ariaLabel="View my Resume">
                    Resume
                  </HeroButton>
                </div>
              )}
              <HeroButton href={contactData.github} Icon={Github} ariaLabel="Open my GitHub profile">
                GitHub
              </HeroButton>
              <HeroButton href={contactData.linkedin} Icon={Linkedin} ariaLabel="Open my LinkedIn profile">
                LinkedIn
              </HeroButton>
            </motion.div>
          </motion.div>

          {/* Portrait */}
          <div className="order-1 md:order-2 pt-2 md:pt-0 md:pr-5 md:pb-5">
            <HeroImage />
          </div>
        </div>
      </div>

      <ScrollIndicator />
    </section>
  )
}