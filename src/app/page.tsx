'use client';

import { useState } from 'react';
import VideoAnalyzer from '@/components/VideoAnalyzer';
import TikTokScriptGenerator from '@/components/TikTokScriptGenerator';
import { getChannelVideos, getVideoTranscript, generateTikTokScript } from '@/utils/youtubeApi';

interface Video {
  id: string;
  title: string;
  transcript?: string;
  tiktokScript?: string;
}

export default function Home() {
  const [videos, setVideos] = useState<Video[]>([]);
  const [isLoading, setIsLoading] = useState(false);

  const handleAnalyzeChannel = async (channelId: string) => {
    setIsLoading(true);
    try {
      const channelVideos = await getChannelVideos(channelId);
      const videosWithTranscripts = await Promise.all(
        channelVideos.map(async (video: Video) => {
          const transcriptData = await getVideoTranscript(video.id);
          return {
            ...video,
            transcript: transcriptData.transcript
          };
        })
      );
      setVideos(videosWithTranscripts);
    } catch (error) {
      console.error('Error analyzing channel:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleGenerateScript = async (videoId: string) => {
    const video = videos.find(v => v.id === videoId);
    if (!video || !video.transcript) return;

    try {
      const { tiktokScript } = await generateTikTokScript(videoId, video.transcript);
      setVideos(videos.map(v => 
        v.id === videoId ? { ...v, tiktokScript } : v
      ));
    } catch (error) {
      console.error('Error generating TikTok script:', error);
    }
  };

  return (
    <main className="min-h-screen bg-gray-50 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="text-4xl font-bold text-center mb-8">
          YouTube to TikTok Script Generator
        </h1>
        
        <VideoAnalyzer onAnalyze={handleAnalyzeChannel} />
        
        {isLoading && (
          <div className="text-center mt-8">
            <div className="inline-block animate-spin rounded-full h-8 w-8 border-t-2 border-b-2 border-indigo-600"></div>
            <p className="mt-2 text-gray-600">Analyzing channel videos...</p>
          </div>
        )}

        {!isLoading && videos.length > 0 && (
          <div className="mt-12">
            <h2 className="text-2xl font-bold mb-6">Your Videos</h2>
            <div className="space-y-6">
              {videos.map((video) => (
                <TikTokScriptGenerator
                  key={video.id}
                  video={{
                    id: video.id,
                    title: video.title,
                    transcript: video.transcript || '',
                    tiktokScript: video.tiktokScript
                  }}
                  onGenerate={() => handleGenerateScript(video.id)}
                />
              ))}
            </div>
          </div>
        )}
      </div>
    </main>
  );
}