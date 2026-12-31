'use client'

import SectionHeader from '../SectionHeader'
import { researchData } from '@/data/portfolioData'

export default function ResearchSection() {
  return (
    <section id="research" className="py-16 md:py-20 scroll-mt-16 bg-steel-50">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <SectionHeader label="Research" highlight="Experience" className="mb-8 md:mb-10" />

        <div className="flex flex-col gap-6">
          {researchData.map(item => (
            <article key={item.title} className="rounded-xl border border-steel-300 bg-steel-100 p-6 sm:p-8">
              <p className="text-sm text-steel-500">{item.type}</p>
              <h3 className="mt-1 font-display text-xl sm:text-2xl font-bold text-steel-800">{item.title}</h3>
              <ul className="mt-4 list-disc pl-5 space-y-2 text-[15px] leading-relaxed text-steel-600">
                {item.points.map(point => (
                  <li key={point}>{point}</li>
                ))}
              </ul>
              <p className="mt-4 text-sm font-semibold text-steel-700">{item.status}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}