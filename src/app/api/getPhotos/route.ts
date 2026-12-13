import { NextRequest, NextResponse } from 'next/server'
import { buildGoogleMapsPhotoUrl } from '@/lib/google-maps'

export async function POST(req: NextRequest) {
  const body = await req.json()
  const { photos } = body

  if (!photos || !Array.isArray(photos) || photos.length === 0) {
    return NextResponse.json(
      { error: 'Missing required parameter: photos' },
      { status: 400 },
    )
  }

  const photoUrls = photos.map((photo: string) =>
    photo ? `/api/getPhotos?reference=${encodeURIComponent(photo)}` : '',
  )

  return NextResponse.json(photoUrls, { status: 200 })
}

export async function GET(req: NextRequest) {
  const reference = req.nextUrl.searchParams.get('reference')
  if (!reference) return new Response(null, { status: 400 })
  if (!process.env.GOOGLE_MAPS_API_KEY)
    return new Response(null, { status: 500 })

  try {
    const photo = await fetch(buildGoogleMapsPhotoUrl(reference))
    const type = photo.headers.get('content-type')
    if (photo.ok && type?.startsWith('image/')) {
      return new Response(photo.body, { headers: { 'Content-Type': type } })
    }
  } catch {
    // Fetch errors can contain the upstream URL and key.
  }
  return new Response(null, { status: 502 })
}
