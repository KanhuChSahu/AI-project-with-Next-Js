import { NextResponse } from 'next/server';
import { mcp_youtube_getTranscripts } from '@/utils/mcp';

export async function POST(request: Request) {
  try {
    const { videoId } = await request.json();
    
    if (!videoId) {
      return NextResponse.json({ error: 'Video ID is required' }, { status: 400 });
    }

    const transcripts = await mcp_youtube_getTranscripts({
      videoIds: [videoId],
      lang: 'en'
    });

    return NextResponse.json(transcripts);
  } catch (error) {
    console.error('Error fetching video transcript:', error);
    return NextResponse.json(
      { error: 'Failed to fetch video transcript' },
      { status: 500 }
    );
  }
}