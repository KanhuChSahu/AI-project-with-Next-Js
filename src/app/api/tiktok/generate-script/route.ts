import { NextResponse } from 'next/server';

function generateTikTokScript(transcript: string): string {
  // Here you can implement your logic to convert the transcript into a 1-minute TikTok script
  // This is a simple example - you might want to use more sophisticated text processing
  const words = transcript.split(' ');
  const averageWordsPerMinute = 150; // Average speaking rate
  const truncatedWords = words.slice(0, averageWordsPerMinute);
  
  // Add hooks and make it more engaging
  const hook = "🔥 Want to know the key takeaway? ";
  const call_to_action = "\n\nFollow for more tips! 👉 #viral #tiktok #learning";
  
  return hook + truncatedWords.join(' ') + call_to_action;
}

export async function POST(request: Request) {
  try {
    const { videoId, transcript } = await request.json();
    
    if (!videoId || !transcript) {
      return NextResponse.json(
        { error: 'Video ID and transcript are required' },
        { status: 400 }
      );
    }

    const tiktokScript = generateTikTokScript(transcript);

    return NextResponse.json({ videoId, tiktokScript });
  } catch (error) {
    console.error('Error generating TikTok script:', error);
    return NextResponse.json(
      { error: 'Failed to generate TikTok script' },
      { status: 500 }
    );
  }
}