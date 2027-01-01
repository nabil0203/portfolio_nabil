'use client'

import { Compass, Languages } from 'lucide-react'
import MotionDiv from '../MotionDiv'
import SectionHeader from '../SectionHeader'
import VolunteerExperience from './VolunteerExperience'
import { personalDetailsData } from '@/data/portfolioData'

export default function AdditionalInfoSection() {
  const { languages, hobbies } = personalDetailsData
  const groups = [
    { title: 'Languages', Icon: Languages, items: languages },
    { title: 'Interests', Icon: Compass, items: hobbies },
  ]

  return (
    <>
      <section id="additional-information" className="py-16 md:py-20 scroll-mt-16 bg-steel-50">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <SectionHeader label="Leadership &" highlight="Activities" className="mb-8 md:mb-10" />
          <MotionDiv>
            <VolunteerExperience />
          </MotionDiv>
        </div>
      </section>

      <section id="additional-info" className="pb-16 md:pb-20 scroll-mt-16 bg-steel-50">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <SectionHeader label="Additional" highlight="Info" className="mb-8 md:mb-10" />
          <dl className="overflow-hidden rounded-xl border border-steel-300 bg-steel-100">
            {groups.map(({ title, Icon, items }) => (
              <div
                key={title}
                className="grid gap-3 border-t border-steel-300 p-5 first:border-t-0 sm:px-8 md:grid-cols-[12rem_1fr] md:items-center"
              >
                <dt className="flex items-center gap-3 font-display font-bold text-steel-800">
                  <Icon className="h-5 w-5 shrink-0 text-steel-500" aria-hidden="true" />
                  {title}
                </dt>
                <dd>
                  <ul className="flex flex-wrap gap-2">
                    {items.map(item => (
                      <li key={item} className="rounded-lg border border-steel-300 bg-steel-50 px-3 py-1.5 text-sm text-steel-700">
                        {item}
                      </li>
                    ))}
                  </ul>
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </section>
    </>
  )
}