'use client'

import { useEffect, useState } from 'react'

export default function RotatingTitle({ titles }: { titles: string[] }) {
  const [index, setIndex] = useState(0)
  const [text, setText] = useState('')
  const [deleting, setDeleting] = useState(false)
  const full = titles[index]

  useEffect(() => {
    const finishedTyping = !deleting && text === full
    // pause on a full title, delete quickly, type a bit slower
    const delay = finishedTyping ? 900 : deleting ? 20 : 50

    const timer = setTimeout(() => {
      if (finishedTyping) {
        setDeleting(true)
      } else if (deleting && text === '') {
        setDeleting(false)
        setIndex(i => (i + 1) % titles.length)
      } else {
        setText(full.slice(0, text.length + (deleting ? -1 : 1)))
      }
    }, delay)

    return () => clearTimeout(timer)
  }, [text, deleting, full, titles.length])

  return (
    <>
      {/* Screen readers get the full list */}
      <span className="sr-only">{titles.join(', ')}</span>
      <span aria-hidden="true" className="block min-h-[1.5em]">
        {text}
        <span className="ml-1 inline-block h-[1em] w-0.5 translate-y-[0.15em] bg-steel-300 animate-pulse" />
      </span>
    </>
  )
}