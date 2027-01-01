'use client'

import Image from 'next/image'
import { motion } from 'framer-motion'

export default function HeroImage() {
  return (
    <motion.div
      className="relative w-40 md:w-60 lg:w-[400px] shrink-0"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.8, ease: 'easeOut', delay: 0.2 }}
    >
      {/* Offset frame behind the portrait */}
      <div className="absolute -inset-2 rounded-full border border-steel-500 md:inset-0 md:translate-x-5 md:translate-y-5 md:rounded-lg" aria-hidden="true" />

      {/* Portrait */}
      <div className="relative aspect-square overflow-hidden rounded-full bg-steel-700 md:aspect-[4/5] md:rounded-lg">
        <Image
          src="/images/profile.jpg"
          alt="Chowdhury Nabil Ahmed — profile photo"
          fill
          sizes="(min-width: 1024px) 400px, 240px"
          className="object-cover object-top"
          priority
        />
      </div>

      {/* Availability tag, pinned to the frame */}
      <div className="absolute -bottom-3 left-1/2 -translate-x-1/2 whitespace-nowrap md:left-2 md:translate-x-0 flex items-center gap-1 rounded-lg bg-steel-50 px-3 py-1.5 text-xs sm:text-sm font-semibold text-steel-800">
        <span className="relative flex h-2 w-2" aria-hidden="true">
          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-steel-500 opacity-60" />
          <span className="relative inline-flex h-2 w-2 rounded-full bg-steel-800" />
        </span>
        Open to work
      </div>
    </motion.div>
  )
}