'use client'

import { useState } from 'react'
import { courseworkZip } from './coursework-archive'

export function CourseworkDownload() {
  const [message, setMessage] = useState('')

  function download() {
    try {
      const bytes = Uint8Array.from(atob(courseworkZip), (character) => character.charCodeAt(0))
      const url = URL.createObjectURL(new Blob([bytes], { type: 'application/zip' }))
      const link = document.createElement('a')
      link.href = url
      link.download = 'food-bridge-java-coursework.zip'
      document.body.appendChild(link)
      try {
        link.click()
        setMessage('Check your browser’s Downloads folder. If the preview blocks downloads, open the app in its own tab and try again.')
      } finally {
        link.remove()
        window.setTimeout(() => URL.revokeObjectURL(url), 60_000)
      }
    } catch {
      setMessage('Could not prepare the ZIP. Reload the dashboard and try again.')
    }
  }

  return (
    <section aria-labelledby="coursework-heading" className="mt-3 rounded-2xl border border-[#dce2d7] bg-[#fffefa] px-4 py-3">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 id="coursework-heading" className="text-base font-extrabold">Java coursework</h2>
          <p className="mt-1 text-sm text-[#495f52]">Source code, rubric, slides, and test results in one ZIP.</p>
        </div>
        <button type="button" onClick={download} className="inline-flex min-h-11 items-center gap-2 rounded-full bg-[#153c30] px-4 text-sm font-bold text-white hover:bg-[#275345] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#9b591b]">
          <svg aria-hidden="true" viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M12 3v12m-4-4 4 4 4-4M4 16v4h16v-4" /></svg>
          Download Java coursework ZIP
        </button>
      </div>
      <p role="status" className={message ? 'mt-2 text-sm text-[#495f52]' : 'sr-only'}>{message}</p>
    </section>
  )
}
