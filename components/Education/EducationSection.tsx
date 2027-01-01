'use client'

import Image from 'next/image'
import { MotionConfig, motion } from 'framer-motion'
import SectionHeader from '../SectionHeader'
import { educationData } from '@/data/portfolioData'
import type { Education } from '@/data/portfolioDataTypes'
import EducationCard from './EducationCard'

// "Jan 2023 - Dec 2026" -> { years: "2023 – 2026", months: "Jan – Dec" }
const parsePeriod = (period: string) => {
  const m = period.match(/([A-Za-z]+)\s+(\d{4})\s*[-–]\s*([A-Za-z]+)\s+(\d{4})/)
  return m ? { years: `${m[2]} – ${m[4]}`, months: `${m[1]} – ${m[3]}` } : { years: period, months: '' }
}

export default function EducationSection() {
  return (
    <MotionConfig reducedMotion="user">
      <section id="education" className="py-16 md:py-20 scroll-mt-16 bg-steel-50">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <SectionHeader label="Academic" highlight="Journey" className="mb-8 md:mb-12" />

          <ol>
            {educationData.map((edu, index) => (
              <TimelineItem
                key={edu.institution + index}
                edu={edu}
                index={index}
                isLast={index === educationData.length - 1}
              />
            ))}
          </ol>
        </div>
      </section>
    </MotionConfig>
  )
}

/**
 * Phones:  logo | date, then a full-width card below.
 * Desktop: date | rail | card on one line.
 */
function TimelineItem({ edu, index, isLast }: { edu: Education; index: number; isLast: boolean }) {
  const { years, months } = parsePeriod(edu.graduation)

  return (
    <li className="relative grid grid-cols-[3.5rem_1fr] gap-x-3 pb-6 last:pb-0 lg:grid-cols-[9rem_4.5rem_1fr] lg:gap-x-8 lg:pb-8">
      {/* Date: beside the logo on phones, left column on desktop */}
      <div className="col-start-2 row-start-1 self-center lg:col-start-1 lg:text-right">
        <p className="font-display text-base font-bold tabular-nums text-steel-800 lg:text-lg">{years}</p>
        {months && <p className="text-sm text-steel-500">{months}</p>}
      </div>

      {/* Rail + logo */}
      <div className="relative col-start-1 row-start-1 h-14 lg:col-start-2 lg:h-auto" aria-hidden="true">
        {/* Desktop line, through the middle of each card */}
        {index > 0 && <span className="absolute left-1/2 top-0 bottom-1/2 hidden w-0.5 -translate-x-1/2 bg-steel-300 lg:block" />}
        {!isLast && <span className="absolute left-1/2 top-1/2 -bottom-8 hidden w-0.5 -translate-x-1/2 bg-steel-300 lg:block" />}
        {/* Phone line, from the logo down to its card */}
        <span className="absolute left-1/2 top-full h-3 w-0.5 -translate-x-1/2 bg-steel-300 lg:hidden" />
        <span className="absolute left-1/2 top-1/2 flex h-14 w-14 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-2 border-steel-700 bg-steel-50 p-2 lg:h-[4.5rem] lg:w-[4.5rem] lg:p-2.5">
          {edu.logo && <Image src={edu.logo} alt="" width={96} height={96} className="h-full w-full object-contain" />}
        </span>
      </div>

      {/* Phone line, from this card to the next logo */}
      {!isLast && <span className="absolute bottom-0 left-7 h-6 w-0.5 -translate-x-1/2 bg-steel-300 lg:hidden" aria-hidden="true" />}

      {/* Card */}
      <motion.div
        className="col-span-2 row-start-2 mt-3 lg:col-span-1 lg:col-start-3 lg:row-start-1 lg:mt-0"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-60px' }}
        transition={{ duration: 0.5, delay: index * 0.08, ease: 'easeOut' }}
      >
        <EducationCard edu={edu} />
      </motion.div>
    </li>
  )
}