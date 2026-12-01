# async-ffmpeg

Node interaction with ffmpeg in Node.js promise style.

[![npm version](https://img.shields.io/npm/v/async-ffmpeg.svg)](https://www.npmjs.com/package/async-ffmpeg)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)

## Installation

```bash
npm install async-ffmpeg
```

```bash
pnpm add async-ffmpeg
```

## Prerequisites

Make sure you have `ffmpeg` and `ffprobe` installed on your system:

- **Ubuntu/Debian**: `sudo apt install ffmpeg`
- **macOS**: `brew install ffmpeg`
- **Windows**: Download from [ffmpeg.org](https://ffmpeg.org/download.html)

## Usage

### Basic FFmpeg Operations

```javascript
import { ffmpeg } from 'async-ffmpeg';

// Basic video conversion
await ffmpeg({
  input: 'input.mp4',
  output: 'output.avi',
  videoCodec: 'libx264',
});

// Convert with specific parameters
await ffmpeg({
  input: 'input.mov',
  output: 'output.mp4',
  videoCodec: 'libx264',
  audioCodec: 'aac',
  audioBitrate: '128k',
  videoFilter: 'scale=1920:1080',
});
```

### FFprobe - Media Information

```javascript
import { ffprobe } from 'async-ffmpeg/ffprobe';

// Get media information
const mediaInfo = await ffprobe('video.mp4');
console.log('Duration:', mediaInfo.format.duration);
console.log(
  'Video streams:',
  mediaInfo.streams.filter((s) => s.codec_type === 'video'),
);
console.log(
  'Audio streams:',
  mediaInfo.streams.filter((s) => s.codec_type === 'audio'),
);

// Works with streams too
import { createReadStream } from 'fs';
const stream = createReadStream('video.mp4');
const streamInfo = await ffprobe(stream);
```

## API Reference

### ffmpeg(params)

Main function for executing FFmpeg operations.

#### Parameters

| Parameter       | Type                              | Description                                        |
| --------------- | --------------------------------- | -------------------------------------------------- |
| `input`         | `string \| string[] \| Readable`  | Input file path, list of paths, or readable stream |
| `output`        | `string`                          | Output file path                                   |
| `audio`         | `string`                          | Additional audio input file                        |
| `audioCodec`    | `'copy' \| 'aac' \| 'libmp3lame'` | Audio codec                                        |
| `audioBitrate`  | `AudioBitrate`                    | Audio bitrate in kbps (e.g., '128k' or 128)        |
| `videoCodec`    | `'copy' \| 'libx264'`             | Video codec                                        |
| `codec`         | `'copy'`                          | General codec setting                              |
| `duration`      | `Time`                            | Duration to process                                |
| `framerate`     | `number`                          | Video framerate                                    |
| `inputSeeking`  | `Time`                            | Seek to position in input                          |
| `outputSeeking` | `Time`                            | Seek to position in output                         |
| `videoFilter`   | `string`                          | Video filter string                                |
| `pixelFormat`   | `string`                          | Pixel format (e.g., 'yuv420p')                     |
| `map`           | `string \| string[]`              | Stream mapping                                     |
| `videoFrames`   | `number`                          | Number of video frames to output                   |
| `loop`          | `number`                          | Loop input                                         |
| `noVideo`       | `boolean`                         | Disable video output                               |
| `outputFormat`  | `string`                          | Output format                                      |
| `logLevel`      | `string`                          | FFmpeg log level                                   |
| `extra`         | `string[]`                        | Additional FFmpeg parameters                       |

#### Time Format

The `Time` type accepts:

- Numbers (seconds): `30`, `120.5`
- Objects: `{ minutes: 1, seconds: 30 }`, `{ hours: 1, milliseconds: 500 }`

### ffprobe(input)

Get detailed information about media files.

#### Parameters

| Parameter | Type               | Description                  |
| --------- | ------------------ | ---------------------------- |
| `input`   | `string \| Stream` | File path or readable stream |

#### Returns

Returns a `FfprobeData` object containing:

- `streams`: Array of stream information
- `format`: Format information (duration, bitrate, etc.)
- `chapters`: Chapter information

## Examples

### Video Processing

```javascript
// Extract audio from video
await ffmpeg({
  input: 'video.mp4',
  output: 'audio.mp3',
  noVideo: true,
  audioCodec: 'libmp3lame',
});

// Create thumbnail
await ffmpeg({
  input: 'video.mp4',
  output: 'thumbnail.jpg',
  inputSeeking: { seconds: 10 },
  videoFrames: 1,
});

// Resize video
await ffmpeg({
  input: 'input.mp4',
  output: 'resized.mp4',
  videoFilter: 'scale=640:480',
  videoCodec: 'libx264',
});
```

### Working with Streams

```javascript
import { createReadStream, createWriteStream } from 'fs';

// Process stream input
const inputStream = createReadStream('input.mp4');
await ffmpeg({
  input: inputStream,
  output: 'output.mp4',
  videoCodec: 'libx264',
});
```

### Advanced Usage

```javascript
// Multiple inputs with mapping
await ffmpeg({
  input: 'video.mp4',
  audio: 'audio.mp3',
  output: 'combined.mp4',
  map: ['0:v:0', '1:a:0'], // Use video from first input, audio from second
  videoCodec: 'libx264',
  audioCodec: 'aac',
});

// Custom filters and parameters
await ffmpeg({
  input: 'input.mp4',
  output: 'filtered.mp4',
  videoFilter: 'scale=1920:1080,fps=30',
  extra: ['-preset', 'fast', '-crf', '23'],
});
```

## Error Handling

All functions return promises, so use try/catch for error handling:

```javascript
try {
  await ffmpeg({
    input: 'input.mp4',
    output: 'output.mp4',
  });
  console.log('Conversion completed successfully');
} catch (error) {
  console.error('FFmpeg error:', error.message);
}
```

## TypeScript Support

The package includes full TypeScript definitions:

```typescript
import { ffmpeg, type FFmpegParams } from 'async-ffmpeg';
import { ffprobe, type FfprobeData } from 'async-ffmpeg/ffprobe';

const params: FFmpegParams = {
  input: 'input.mp4',
  output: 'output.mp4',
  videoCodec: 'libx264',
};

const mediaInfo: FfprobeData = await ffprobe('video.mp4');
```

## Requirements

- Node.js 18+ (ES modules support)
- FFmpeg and FFprobe installed and accessible in PATH

## License

MIT © [Simone Gauli](mailto:simonegauli@gmail.com)

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## Repository

[https://github.com/Pnlvfx/async-ffmpeg](https://github.com/Pnlvfx/async-ffmpeg)
