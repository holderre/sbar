import { NextRequest, NextResponse } from 'next/server'

const UA = 'SBarMVP/1.0'
const WIKI = 'https://en.wikipedia.org/w/api.php'
const COMMONS = 'https://commons.wikimedia.org/w/api.php'

function lev(a: string, b: string) {
  const m = a.length, n = b.length
  const d = Array.from({ length: m + 1 }, () => new Array(n + 1).fill(0))
  for (let i = 0; i <= m; i++) d[i][0] = i
  for (let j = 0; j <= n; j++) d[0][j] = j
  for (let i = 1; i <= m; i++)
    for (let j = 1; j <= n; j++)
      d[i][j] = Math.min(d[i-1][j]+1, d[i][j-1]+1, d[i-1][j-1] + (a[i-1] === b[j-1] ? 0 : 1))
  return d[m][n]
}

async function wiki(params: Record<string,string>) {
  const r = await fetch(`${WIKI}?${new URLSearchParams({ format: 'json', origin: '*', ...params })}`, { headers: { 'User-Agent': UA } })
  return r.json()
}

export async function GET(req: NextRequest) {
  const q = (req.nextUrl.searchParams.get('q') || '').trim()
  if (!q) return NextResponse.json({ status: 'empty' })

  const os = await wiki({ action: 'opensearch', search: q, limit: '1', namespace: '0' })
  const suggestion: string | undefined = os?.[1]?.[0]
  const exact = await wiki({ action: 'query', list: 'search', srsearch: q, srlimit: '1' })
  const exactHits = exact?.query?.search?.length || 0

  if (suggestion && suggestion.toLowerCase() !== q.toLowerCase() && exactHits === 0
      && lev(suggestion.toLowerCase(), q.toLowerCase()) >= 2) {
    return NextResponse.json({ status: 'did_you_mean', original: q, suggestion })
  }

  const [webRes, imgRes, relRes, ytRes] = await Promise.all([
    wiki({ action: 'query', list: 'search', srsearch: q, srlimit: '8', srprop: 'snippet' }),
    fetch(`${COMMONS}?${new URLSearchParams({
      format: 'json', origin: '*', action: 'query', generator: 'search',
      gsrsearch: q, gsrnamespace: '6', gsrlimit: '12', prop: 'imageinfo',
      iiprop: 'url|extmetadata', iiurlwidth: '300'
    })}`, { headers: { 'User-Agent': UA } }).then(r => r.json()).catch(() => null),
    wiki({ action: 'opensearch', search: q, limit: '10', namespace: '0' }),
    fetch(`https://www.googleapis.com/youtube/v3/search?part=snippet&type=video&maxResults=8&q=${encodeURIComponent(q)}&key=${process.env.YOUTUBE_API_KEY}`)
      .then(r => r.json()).catch(() => null)
  ])

  const web = (webRes?.query?.search || []).map((s: any) => ({
    title: s.title, snippet: s.snippet.replace(/<[^>]+>/g, ''),
    url: `https://en.wikipedia.org/wiki/${encodeURIComponent(s.title.replace(/ /g, '_'))}`
  }))
  const images = (imgRes?.query?.pages ? Object.values(imgRes.query.pages) as any[] : [])
    .map((p: any) => ({ title: p.title, thumb: p.imageinfo?.[0]?.thumburl, page: `https://commons.wikimedia.org/wiki/${encodeURIComponent(p.title)}` }))
    .filter((i: any) => i.thumb)
  const videos = (ytRes?.items || []).map((v: any) => ({
    title: v.snippet?.title, channel: v.snippet?.channelTitle,
    thumb: v.snippet?.thumbnails?.medium?.url,
    url: `https://www.youtube.com/watch?v=${v.id?.videoId}`
  }))
  const related = (relRes?.[1] || []).filter((t: string) => t.toLowerCase() !== q.toLowerCase())

  return NextResponse.json({ status: 'ok', query: q, web, images, videos, related })
}
