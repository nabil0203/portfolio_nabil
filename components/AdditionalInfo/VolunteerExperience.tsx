'use client'

import { Code2, GraduationCap, ShieldCheck, Users } from 'lucide-react'
import { volunteerExperiencesData } from '@/data/portfolioData'

// Icons follow the order of volunteerExperiencesData
const icons = [Users, ShieldCheck, ShieldCheck, GraduationCap]

export default function VolunteerExperience() {
  if (volunteerExperiencesData.length === 0) return null

  return (
    <ul className="overflow-hidden rounded-xl border border-steel-300 bg-steel-100">
      {volunteerExperiencesData.map((entry, i) => {
        const Icon = icons[i] ?? Users

        return (
          <li
            key={entry.organization}
            className="flex items-start gap-4 border-t border-steel-300 p-6 first:border-t-0 sm:gap-6 sm:px-8"
          >
            <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-steel-800 text-steel-50">
              <Icon className="h-6 w-6" aria-hidden="true" />
            </span>
            <div className="min-w-0 flex-1 md:flex md:items-center md:justify-between md:gap-8">
              <div>
                <h3 className="font-display text-lg font-bold text-steel-800">{entry.role}</h3>
                <p className="text-[15px] text-steel-600">{entry.organization}</p>
                {entry.description && <p className="mt-2 max-w-prose text-sm text-steel-600">{entry.description}</p>}
              </div>
              {entry.duration && (
                <p className="mt-2 shrink-0 text-sm tabular-nums text-steel-500 md:mt-0">{entry.duration}</p>
              )}
            </div>
          </li>
        )
      })}
    </ul>
  )
}