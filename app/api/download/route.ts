import { NextRequest, NextResponse } from 'next/server';

export async function POST(req: NextRequest) {
  try {
    const { url } = await req.json();

    if (!url) {
      return NextResponse.json({ error: 'URL is required' }, { status: 400 });
    }

    // Memanggil Cobalt API
    const cobaltResponse = await fetch('https://api.cobalt.tools/api/json', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Accept': 'application/json',
      },
      body: JSON.stringify({
        url: url,
        vQuality: '720' // Anda bisa mengatur kualitas video: '360', '720', '1080', 'max'
      }),
    });

    if (!cobaltResponse.ok) {
        const errorData = await cobaltResponse.json();
        throw new Error(errorData.status || 'Failed to fetch video from Cobalt API');
    }

    const data = await cobaltResponse.json();
    
    // Kirim data kembali ke frontend
    return NextResponse.json(data);

  } catch (error: any) {
    console.error('Download API Error:', error);
    return NextResponse.json({ error: error.message || 'Something went wrong' }, { status: 500 });
  }
}