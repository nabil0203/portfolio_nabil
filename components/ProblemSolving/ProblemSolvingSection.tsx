'use client'

import Image from 'next/image'
import { ArrowUpRight } from 'lucide-react'
import SectionHeader from '../SectionHeader'
import { problemSolvingPlatforms } from '@/data/portfolioData'

export default function ProblemSolvingSection() {
  return (
    <section id="problem-solving" className="py-16 md:py-20 scroll-mt-16 bg-steel-50">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <SectionHeader label="Problem" highlight="Solving" className="mb-8 md:mb-10" />

        <div className="rounded-xl border border-steel-300 bg-steel-100 p-6 sm:p-8">
          <p className="font-display text-5xl font-bold tabular-nums text-steel-800">400+</p>
          <p className="mt-2 text-[15px] text-steel-600">Algorithmic problems solved</p>

          <ul className="mt-6 grid gap-3 border-t border-steel-300 pt-6 sm:grid-cols-2 lg:grid-cols-4">
            {problemSolvingPlatforms.map(platform => (
              <li key={platform.name}>
                <a
                  href={platform.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 rounded-lg border border-steel-300 bg-steel-50 px-4 py-3 text-sm font-semibold text-steel-800 transition-colors hover:border-steel-500"
                >
                  {platform.logo && <Image src={platform.logo} alt="" width={22} height={22} unoptimized />}
                  {platform.name}
                  <ArrowUpRight className="ml-auto h-4 w-4 text-steel-500" aria-hidden="true" />
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
