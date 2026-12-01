import type { FFmpegParams } from './types/ffmpeg.js';
import { Readable } from 'node:stream';
import { buildParams } from './lib/params.js';
import { runProcess } from './lib/process.js';

export const ffmpeg = async (params: FFmpegParams) => {
  await runProcess('ffmpeg', buildParams(params), params.input instanceof Readable ? params.input : undefined);
};

export { isValidAudioBitrate, type AudioBitrate } from './types/ffmpeg.js';
export type { FFmpegParams, Time } from './types/ffmpeg.js';
