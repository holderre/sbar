'use client'
import { useRouter } from 'next/navigation'
import { useState } from 'react'

export default function Home() {
  const router = useRouter()
  const [q, setQ] = useState('')
  return (
    <div className="flex flex-col items-center justify-center min-h-[70vh] gap-6">
      <h1 className="text-4xl font-bold">S.Bar</h1>
      <p className="text-neutral-600">Search anything. Take exams. Get taught.</p>
      <form
        onSubmit={(e) => { e.preventDefault(); if (q.trim()) router.push(`/search?q=${encodeURIComponent(q.trim())}`) }}
        className="w-full max-w-2xl flex gap-2"
      >
        <input
          autoFocus
          value={q}
          onChange={e => setQ(e.target.value)}
          className="flex-1 px-4 py-3 rounded-full border border-neutral-300 focus:outline-none focus:ring-2 focus:ring-neutral-900 bg-white"
        />
        <button className="px-6 py-3 rounded-full bg-neutral-900 text-white">Search</button>
      </form>
    </div>
  )
}
