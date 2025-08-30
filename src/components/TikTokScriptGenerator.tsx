import { useState } from 'react';

interface Video {
  id: string;
  title: string;
  transcript: string;
  tiktokScript?: string;
}

interface TikTokScriptGeneratorProps {
  video: Video;
  onGenerate: (videoId: string) => Promise<void>;
}

export default function TikTokScriptGenerator({ video, onGenerate }: TikTokScriptGeneratorProps) {
  const [isGenerating, setIsGenerating] = useState(false);

  const handleGenerate = async () => {
    setIsGenerating(true);
    try {
      await onGenerate(video.id);
    } catch (error) {
      console.error('Error generating TikTok script:', error);
    } finally {
      setIsGenerating(false);
    }
  };

  return (
    <div className="bg-white rounded-lg shadow-md p-6 mb-4">
      <h3 className="text-xl font-semibold mb-2">{video.title}</h3>
      <div className="space-y-4">
        <div>
          <h4 className="font-medium text-gray-700">Original Transcript:</h4>
          <p className="mt-1 text-gray-600 text-sm max-h-40 overflow-y-auto">
            {video.transcript}
          </p>
        </div>
        {video.tiktokScript && (
          <div>
            <h4 className="font-medium text-gray-700">TikTok Script:</h4>
            <p className="mt-1 text-gray-600 text-sm bg-gray-50 p-4 rounded">
              {video.tiktokScript}
            </p>
          </div>
        )}
        <button
          onClick={handleGenerate}
          disabled={isGenerating}
          className="w-full py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-pink-600 hover:bg-pink-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-pink-500 disabled:opacity-50"
        >
          {isGenerating ? 'Generating Script...' : 'Generate TikTok Script'}
        </button>
      </div>
    </div>
  );
}