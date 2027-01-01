import { ArrowUpRight, Award } from 'lucide-react'
import type { Education } from '@/data/portfolioDataTypes'

// "CGPA: 3.91" shows as a large figure with its scale underneath
function Grade({ gpa }: { gpa: string }) {
  const [label, value] = gpa.split(':').map(s => s.trim())

  return (
    <p className="shrink-0 text-right text-steel-800">
      <span className="block font-display text-2xl font-bold leading-none tabular-nums sm:text-3xl">{value}</span>
      <span className="mt-1.5 block text-xs text-steel-500">{label} / {label === 'CGPA' ? 4 : 5}</span>
    </p>
  )
}

export default function EducationCard({ edu }: { edu: Education }) {
  return (
    <article className="flex items-center gap-4 rounded-xl border border-steel-300 bg-steel-100 p-4 sm:gap-6 sm:p-6">
      <div className="min-w-0 flex-1">
        <h3 className="font-display text-base font-semibold leading-snug text-steel-800 sm:text-xl">{edu.degree}</h3>
        <a
          href={edu.url}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-0.5 inline-block text-sm font-medium text-steel-600 hover:text-steel-800 sm:text-base"
        >
          {edu.institution}
          <ArrowUpRight className="ml-1 inline h-3.5 w-3.5" aria-hidden="true" />
        </a>
        {edu.description && (
          <p className="mt-4 flex items-start gap-2 border-t border-steel-300 pt-3 text-sm text-steel-700">
            <Award className="mt-0.5 h-4 w-4 shrink-0 text-steel-500" aria-hidden="true" />
            {edu.description}
          </p>
        )}
      </div>

      {edu.gpa && <Grade gpa={edu.gpa} />}
    </article>
  )
}