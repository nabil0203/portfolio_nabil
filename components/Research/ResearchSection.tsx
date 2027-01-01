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
            <article
              key={item.title}
              className="grid overflow-hidden rounded-xl border border-steel-300 bg-steel-100 md:grid-cols-[3fr_7fr]"
            >
              <div className="flex flex-col justify-between gap-6 bg-steel-800 p-6 sm:p-8">
                <h3 className="font-display text-2xl font-bold leading-tight text-steel-50">{item.type}</h3>
                <ul className="list-disc space-y-3 border-t border-steel-700 pl-5 pt-5 text-[15px] leading-relaxed text-steel-300">
                  {item.status.split('|').map(point => (
                    <li key={point}>{point.trim()}</li>
                  ))}
                </ul>
              </div>

              <div className="p-6 sm:p-8">
                <h4 className="font-display text-xl sm:text-2xl font-bold leading-snug text-steel-800">{item.title}</h4>
                <ul className="mt-5 list-disc space-y-3 border-t border-steel-300 pl-5 pt-5 text-[15px] leading-relaxed text-steel-600">
                  {item.points.map(point => (
                    <li key={point}>{point}</li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}