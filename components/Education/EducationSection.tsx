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
 * Phones:  rail | [date, card] stacked.
 * Desktop: date | rail | card on one line.
 */
function TimelineItem({ edu, index, isLast }: { edu: Education; index: number; isLast: boolean }) {
  const { years, months } = parsePeriod(edu.graduation)

  return (
    <li className="relative grid grid-cols-[3.5rem_1fr] gap-x-3 pb-6 last:pb-0 sm:gap-x-4 lg:grid-cols-[9rem_4.5rem_1fr] lg:gap-x-8 lg:pb-8">
      {/* Date */}
      <div className="col-start-2 row-start-1 pb-2 lg:col-start-1 lg:self-center lg:pb-0 lg:text-right">
        <p className="font-display text-base font-bold tabular-nums text-steel-800 lg:text-lg">{years}</p>
        {months && <p className="text-sm text-steel-500">{months}</p>}
      </div>

      {/* Rail + logo */}
      <div className="relative col-start-1 row-start-2 lg:col-start-2 lg:row-start-1" aria-hidden="true">
        {/* Line above and below the logo; on phones it also passes beside the date */}
        {index > 0 && <span className="absolute left-1/2 -top-[3.25rem] bottom-1/2 w-0.5 -translate-x-1/2 bg-steel-300 lg:top-0" />}
        {!isLast && <span className="absolute left-1/2 top-1/2 -bottom-6 w-0.5 -translate-x-1/2 bg-steel-300 lg:-bottom-8" />}
        <span className="absolute left-1/2 top-1/2 flex h-14 w-14 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-2 border-steel-700 bg-steel-50 p-2 lg:h-[4.5rem] lg:w-[4.5rem] lg:p-2.5">
          {edu.logo && <Image src={edu.logo} alt="" width={96} height={96} className="h-full w-full object-contain" />}
        </span>
      </div>

      {/* Card */}
      <motion.div
        className="col-start-2 row-start-2 lg:col-start-3 lg:row-start-1"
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