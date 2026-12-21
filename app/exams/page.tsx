import Link from 'next/link'
import { SUBJECTS } from '@/lib/subjects'

export default function ExamsPage() {
  const core = SUBJECTS.filter(s => s.category === 'core')
  const lang = SUBJECTS.filter(s => s.category === 'language')
  return (
    <div>
      <h1 className="text-2xl font-bold mb-2">Exams</h1>
      <p className="text-neutral-600 mb-6">Pick a subject to begin.</p>

      <h2 className="font-semibold mt-6 mb-2">Core subjects</h2>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
        {core.map(s => (
          <Link key={s.id} href={`/exam/${s.id}`} className="p-4 bg-white border rounded-xl hover:border-neutral-900 block">
            <p className="font-medium">{s.name}</p>
            <p className="text-xs text-neutral-500 mt-1">Start exam →</p>
          </Link>
        ))}
      </div>

      <h2 className="font-semibold mt-10 mb-2">Languages</h2>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
        {lang.map(s => (
          <Link key={s.id} href={`/exam/${s.id}`} className="p-4 bg-white border rounded-xl hover:border-neutral-900 block">
            <p className="font-medium">{s.name}</p>
            <p className="text-xs text-neutral-500 mt-1">Start exam →</p>
          </Link>
        ))}
      </div>
    </div>
  )
}
