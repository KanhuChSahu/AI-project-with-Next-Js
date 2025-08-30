import { NextResponse } from 'next/server';
import { mcp_youtube_getChannelTopVideos } from '@/utils/mcp';

export async function POST(request: Request) {
  try {
    const { channelId } = await request.json();
    
    if (!channelId) {
      return NextResponse.json({ error: 'Channel ID is required' }, { status: 400 });
    }

    const videos = await mcp_youtube_getChannelTopVideos({
      channelId,
      maxResults: 10
    });

    return NextResponse.json(videos);
  } catch (error) {
    console.error('Error fetching channel videos:', error);
    return NextResponse.json(
      { error: 'Failed to fetch channel videos' },
      { status: 500 }
    );
  }
}