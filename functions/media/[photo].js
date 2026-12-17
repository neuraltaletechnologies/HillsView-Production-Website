const photoIds = new Set([
  'photo-1449824913935-59a10b8d2000',
  'photo-1478720568477-152d9b164e26',
  'photo-1492691527719-9d1e07e534b4',
  'photo-1506905925346-21bda4d32df4',
  'photo-1507003211169-0a1dd7228f2d',
  'photo-1511285560929-80b456fea0bc',
  'photo-1516035069371-29a1b244cc32',
  'photo-1519671482749-fd09be7ccebf',
  'photo-1519741497674-611481863552',
  'photo-1524117074681-31bd4de22ad3',
  'photo-1531746020798-e6953c6e8e04',
  'photo-1540575467063-178a50c2df87',
  'photo-1574717024653-61fd2cf4d44d',
  'photo-1606216794074-735e91aa2c92',
])

const widths = new Set(['600', '700', '900', '1200', '1920'])
const qualities = new Set(['80', '85', '90'])

export async function onRequest({ request, params, env }) {
  if (request.method !== 'GET' && request.method !== 'HEAD') {
    return new Response(null, { status: 405, headers: { Allow: 'GET, HEAD' } })
  }

  if (!photoIds.has(params.photo)) {
    return new Response(null, { status: 404 })
  }

  const { searchParams } = new URL(request.url)
  const width = searchParams.get('w') ?? '900'
  const quality = searchParams.get('q') ?? '85'
  if (!widths.has(width) || !qualities.has(quality)) {
    return new Response(null, { status: 400 })
  }

  const key = `${params.photo}/${width}-${quality}.webp`
  const headOnly = request.method === 'HEAD'
  const photo = headOnly ? await env.PHOTOS.head(key) : await env.PHOTOS.get(key)
  if (!photo) {
    return new Response(null, { status: 404, headers: { 'Cache-Control': 'no-store' } })
  }

  return new Response(headOnly ? null : photo.body, {
    headers: {
      'Content-Type': 'image/webp',
      'Content-Length': String(photo.size),
      ETag: photo.httpEtag,
      'Cache-Control': 'public, max-age=86400',
      'X-Content-Type-Options': 'nosniff',
    },
  })
}
