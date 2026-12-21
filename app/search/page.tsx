'use client'
import { useSearchParams, useRouter } from 'next/navigation'
import { useEffect, useState, Suspense } from 'react'

function Results() {
  const sp = useSearchParams()
  const router = useRouter()
  const q = sp.get('q') || ''
  const [data, setData] = useState<any>(null)
  const [loading, setLoading] = useState(false)
  const [tab, setTab] = useState<'all'|'web'|'images'|'videos'|'related'>('all')
  const [input, setInput] = useState(q)

  useEffect(() => {
    if (!q) return
    setLoading(true)
    fetch(`/api/search?q=${encodeURIComponent(q)}`).then(r => r.json()).then(setData).finally(() => setLoading(false))
  }, [q])

  const go = (term: string) => router.push(`/search?q=${encodeURIComponent(term)}`)

  return (
    <div>
      <form onSubmit={e => { e.preventDefault(); if (input.trim()) go(input.trim()) }} className="flex gap-2 mb-4">
        <input value={input} onChange={e => setInput(e.target.value)} className="flex-1 px-4 py-2 rounded-full border bg-white" />
        <button className="px-5 py-2 rounded-full bg-neutral-900 text-white">Search</button>
      </form>

      {loading && <p className="text-neutral-500">Searching…</p>}

      {data?.status === 'did_you_mean' && (
        <div className="p-6 rounded-xl border bg-white">
          <p className="text-lg">No results for <b>{data.original}</b>.</p>
          <p className="mt-2">Do you mean <button onClick={() => go(data.suggestion)} className="text-blue-600 underline font-medium">{data.suggestion}</button>?</p>
        </div>
      )}

      {data?.status === 'ok' && (
        <>
          <div className="flex gap-2 border-b mb-4 text-sm">
            {(['all','web','images','videos','related'] as const).map(t => (
              <button key={t} onClick={() => setTab(t)}
                className={`px-3 py-2 capitalize ${tab===t ? 'border-b-2 border-neutral-900 font-medium' : 'text-neutral-500'}`}>{t}</button>
            ))}
          </div>

          {(tab === 'all' || tab === 'web') && (
            <section className="mb-8">
              <h2 className="font-semibold mb-2">Web</h2>
              {data.web.length === 0 && <p className="text-neutral-500">No web results.</p>}
              <ul className="space-y-3">
                {data.web.map((r: any) => (
                  <li key={r.url} className="p-3 rounded-lg bg-white border">
                    <a href={r.url} target="_blank" rel="noreferrer" className="text-blue-700 hover:underline font-medium">{r.title}</a>
                    <p className="text-sm text-neutral-600 mt-1">{r.snippet}</p>
                  </li>
                ))}
              </ul>
            </section>
          )}

          {(tab === 'all' || tab === 'images') && (
            <section className="mb-8">
              <h2 className="font-semibold mb-2">Images</h2>
              {data.images.length === 0 && <p className="text-neutral-500">No images.</p>}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                {data.images.map((im: any, i: number) => (
                  <a key={i} href={im.page} target="_blank" rel="noreferrer" className="block bg-white border rounded-lg overflow-hidden">
                    <img src={im.thumb} alt={im.title} className="w-full h-40 object-cover" />
                  </a>
                ))}
              </div>
            </section>
          )}

          {(tab === 'all' || tab === 'videos') && (
            <section className="mb-8">
              <h2 className="font-semibold mb-2">Videos</h2>
              {data.videos.length === 0 && <p className="text-neutral-500">No videos.</p>}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {data.videos.map((v: any) => (
                  <a key={v.url} href={v.url} target="_blank" rel="noreferrer" className="flex gap-3 p-3 bg-white border rounded-lg">
                    <img src={v.thumb} alt="" className="w-40 h-24 object-cover rounded" />
                    <div><p className="font-medium text-sm">{v.title}</p><p className="text-xs text-neutral-500">{v.channel}</p></div>
                  </a>
                ))}
              </div>
            </section>
          )}

          {(tab === 'all' || tab === 'related') && (
            <section>
              <h2 className="font-semibold mb-2">Related topics</h2>
              <div className="flex flex-wrap gap-2">
                {data.related.map((r: string) => (
                  <button key={r} onClick={() => go(r)} className="px-3 py-1 rounded-full bg-white border text-sm hover:bg-neutral-100">{r}</button>
                ))}
              </div>
            </section>
          )}
        </>
      )}
    </div>
  )
}

export default function SearchPage() {
  return <Suspense fallback={<p>Loading…</p>}><Results /></Suspense>
}
