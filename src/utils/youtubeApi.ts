export async function getChannelVideos(channelId: string) {
  try {
    const response = await fetch('/api/youtube/channel-videos', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ channelId }),
    });
    
    if (!response.ok) {
      throw new Error('Failed to fetch channel videos');
    }
    
    return await response.json();
  } catch (error) {
    console.error('Error fetching channel videos:', error);
    throw error;
  }
}

export async function getVideoTranscript(videoId: string) {
  try {
    const response = await fetch('/api/youtube/transcript', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ videoId }),
    });
    
    if (!response.ok) {
      throw new Error('Failed to fetch video transcript');
    }
    
    return await response.json();
  } catch (error) {
    console.error('Error fetching video transcript:', error);
    throw error;
  }
}

export async function generateTikTokScript(videoId: string, transcript: string) {
  try {
    const response = await fetch('/api/tiktok/generate-script', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ videoId, transcript }),
    });
    
    if (!response.ok) {
      throw new Error('Failed to generate TikTok script');
    }
    
    return await response.json();
  } catch (error) {
    console.error('Error generating TikTok script:', error);
    throw error;
  }
}