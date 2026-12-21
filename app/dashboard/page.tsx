import Link from 'next/link'

export default function Dashboard() {
  return (
    <div>
      <h1 className="text-2xl font-bold mb-4">Dashboard</h1>
      <p className="text-neutral-600">Sign-in and progress tracking will appear here after we connect Supabase.</p>
      <Link href="/exams" className="inline-block mt-4 px-4 py-2 rounded bg-neutral-900 text-white">Take an exam</Link>
    </div>
  )
}
