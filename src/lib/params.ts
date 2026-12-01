import type { FFmpegParams, Time } from '../types/ffmpeg.js';

export const buildParams = ({
  input,
  audio,
  output,
  inputSeeking,
  loop,
  framerate,
  outputSeeking,
  duration,
  codec,
  audioCodec,
  videoCodec,
  audioBitrate,
  videoFilter,
  pixelFormat,
  map,
  videoFrames,
  noVideo,
  outputFormat,
  logLevel,
  extra,
}: FFmpegParams) => [
  '-y',
  ...flag('-loglevel', logLevel),
  ...timeFlag('-ss', inputSeeking),
  ...flag('-loop', loop),
  ...flag('-framerate', framerate),
  ...repeatedFlag('-i', [...inputPaths(input), ...(audio === undefined ? [] : [audio])]),
  ...timeFlag('-ss', outputSeeking),
  ...timeFlag('-t', duration),
  ...flag('-c', codec),
  ...flag('-c:a', audioCodec),
  ...flag('-c:v', videoCodec),
  ...flag('-b:a', audioBitrate === undefined ? undefined : bitrateValue(audioBitrate)),
  ...flag('-vf', videoFilter),
  ...flag('-pix_fmt', pixelFormat),
  ...repeatedFlag('-map', map),
  ...flag('-vframes', videoFrames),
  ...(noVideo ? ['-vn'] : []),
  ...flag('-f', outputFormat),
  ...(extra ?? []),
  output,
];

const flag = (name: string, value: string | number | undefined) =>
  value === undefined || value === '' ? [] : [name, value.toString()];

const timeFlag = (name: string, time: Time | number | undefined) => {
  return flag(name, time === undefined ? undefined : parseTime(time));
};

const repeatedFlag = (name: string, values: string | string[] | undefined) =>
  values === undefined ? [] : [values].flat().flatMap((value) => [name, value]);

const inputPaths = (input: FFmpegParams['input']) => {
  if (typeof input === 'string') return [input];
  if (Array.isArray(input)) return input;
  return ['pipe:0'];
};

const bitrateValue = (bitrate: NonNullable<FFmpegParams['audioBitrate']>) => {
  return typeof bitrate === 'number' ? `${bitrate.toString()}k` : bitrate;
};

const parseTime = (value: Time | number) => {
  if (typeof value === 'number') return value.toString();
  const { hours = 0, milliseconds = 0, minutes = 0, seconds = 0 } = value;
  const totalMilliseconds = Math.round((hours * 3600 + minutes * 60 + seconds) * 1000 + milliseconds);
  const finalHours = Math.floor(totalMilliseconds / 3_600_000);
  const finalMinutes = Math.floor((totalMilliseconds % 3_600_000) / 60_000);
  const finalSeconds = Math.floor((totalMilliseconds % 60_000) / 1000);
  const finalMilliseconds = totalMilliseconds % 1000;
  return `${pad(finalHours, 2)}:${pad(finalMinutes, 2)}:${pad(finalSeconds, 2)}.${pad(finalMilliseconds, 3)}`;
};

const pad = (unit: number, length: number) => unit.toString().padStart(length, '0');
