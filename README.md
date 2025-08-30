# YouTube to TikTok Script Generator

This Next.js application uses YouTube MCP (Media Content Processing) integration to transform your long-form YouTube content into viral TikTok scripts.

## Features

- Fetch videos from your YouTube channel
- Extract video transcripts automatically
- Generate optimized 1-minute TikTok scripts
- Modern UI with Tailwind CSS
- Full TypeScript support

## MCP Integration Guide

### Available MCP Functions

The application uses the following YouTube MCP functions:

```typescript
// src/utils/mcp.ts
- mcp_youtube_getChannelTopVideos: Get top videos from a channel
- mcp_youtube_getTranscripts: Get video transcripts
- mcp_youtube_getVideoDetails: Get detailed video information
- mcp_youtube_searchVideos: Search for videos
- mcp_youtube_getRelatedVideos: Get related videos
- mcp_youtube_getChannelStatistics: Get channel stats
- mcp_youtube_getVideoEngagementRatio: Get video engagement metrics
```

### Using MCP Functions

1. **Fetching Channel Videos**
```typescript
const videos = await mcp_youtube_getChannelTopVideos({
  channelId: 'YOUR_CHANNEL_ID',
  maxResults: 10
});
```

2. **Getting Video Transcripts**
```typescript
const transcripts = await mcp_youtube_getTranscripts({
  videoIds: ['VIDEO_ID'],
  lang: 'en'
});
```

### API Routes

The application includes three main API routes:

1. `/api/youtube/channel-videos`
   - Fetches videos from a YouTube channel
   - Uses `mcp_youtube_getChannelTopVideos`

2. `/api/youtube/transcript`
   - Gets transcript for a specific video
   - Uses `mcp_youtube_getTranscripts`

3. `/api/tiktok/generate-script`
   - Generates TikTok script from video transcript
   - Implements custom script generation logic

### Example Usage

```typescript
// Fetch channel videos
const channelVideos = await getChannelVideos(channelId);

// Get transcript for each video
const videosWithTranscripts = await Promise.all(
  channelVideos.map(async (video) => {
    const transcriptData = await getVideoTranscript(video.id);
    return {
      ...video,
      transcript: transcriptData.transcript
    };
  })
);

// Generate TikTok script
const { tiktokScript } = await generateTikTokScript(videoId, transcript);
```

## Customizing Script Generation

The TikTok script generation logic can be customized in `src/app/api/tiktok/generate-script/route.ts`. The current implementation:

- Truncates content to fit 1-minute duration
- Adds engaging hooks and calls-to-action
- Optimizes for TikTok's format

You can modify the `generateTikTokScript` function to:
- Implement different content selection algorithms
- Add custom hooks and CTAs
- Adjust the script format
- Add hashtag strategies

## Error Handling

The application includes error handling for:
- Invalid channel IDs
- Missing transcripts
- Failed API requests
- Script generation errors

## Development

1. Start the development server:
```bash
npm run dev
```

2. Open [http://localhost:3000](http://localhost:3000)

3. Enter your YouTube channel ID and start generating TikTok scripts!