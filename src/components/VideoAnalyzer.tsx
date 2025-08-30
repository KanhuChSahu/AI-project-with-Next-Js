

import { useState } from 'react';

interface Video {
  id: string;
  title: string;
  description: string;
}

interface VideoAnalyzerProps {
  onAnalyze: (channelId: string) => Promise<void>;
}

export default function VideoAnalyzer({ onAnalyze }: VideoAnalyzerProps) {
  const [channelId, setChannelId] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleAnalyze = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    try {
      await onAnalyze(channelId);
    } catch (error) {
      console.error('Error analyzing videos:', error);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="max-w-2xl mx-auto p-6 bg-white rounded-lg shadow-lg">
      <h2 className="text-2xl font-bold mb-4">YouTube Channel Analyzer</h2>
      <form onSubmit={handleAnalyze} className="space-y-4">
        <div>
          <label htmlFor="channelId" className="block text-sm font-medium text-gray-700">
            Channel ID
          </label>
          <input
            type="text"
            id="channelId"
            value={channelId}
            onChange={(e) => setChannelId(e.target.value)}
            className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500"
            placeholder="Enter YouTube Channel ID"
            required
          />
        </div>
        <button
          type="submit"
          disabled={isLoading}
          className="w-full flex justify-center py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 disabled:opacity-50"
        >
          {isLoading ? 'Analyzing...' : 'Analyze Channel'}
        </button>
      </form>
    </div>
  );
}