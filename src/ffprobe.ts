import type { Stream } from 'node:stream';
import type { FfprobeBlock, FfprobeData, FfprobeStream } from './types/ffprobe.js';
import { runProcess } from './lib/process.js';

const lineBreakPattern = /\r\n|\r|\n/;
const numberPattern = /^\d+(?:\.\d+)?$/;
const tagPrefix = 'TAG:';
const dispositionPrefix = 'DISPOSITION:';

export const ffprobe = async (file: string | Stream) => {
  const input = typeof file === 'string' ? undefined : file;
  const source = typeof file === 'string' ? file : 'pipe:0';
  const output = await runProcess('ffprobe', ['-show_streams', '-show_format', '-show_chapters', source], input);
  return parseFfprobeOutput(output);
};

const parseFfprobeOutput = (output: string): FfprobeData => {
  const lines = output.split(lineBreakPattern).filter((line) => line.length > 0);
  const data: FfprobeData = { streams: [], format: {}, chapters: [] };
  let position = 0;

  const readBlock = (name: string) => {
    const closingLine = `[/${name}]`;
    const block: FfprobeBlock = {};
    let line = lines.at(position);
    while (line !== undefined) {
      position += 1;
      if (line.toLowerCase() === closingLine) return block;
      if (!line.startsWith('[')) assignField(block, line);
      line = lines.at(position);
    }
    return block;
  };

  const readSection = (header: string) => {
    switch (header.toLowerCase()) {
      case '[stream]': {
        data.streams.push(toStream(readBlock('stream')));
        return;
      }
      case '[chapter]': {
        data.chapters.push(readBlock('chapter'));
        return;
      }
      case '[format]': {
        data.format = readBlock('format');
        return;
      }
    }
  };

  let line = lines.at(position);
  while (line !== undefined) {
    position += 1;
    readSection(line);
    line = lines.at(position);
  }

  return data;
};

const assignField = (block: FfprobeBlock, line: string) => {
  const separator = line.indexOf('=');
  const value = line.slice(separator + 1);
  if (separator < 1 || value.length === 0) return;
  const key = line.slice(0, separator);

  if (key.startsWith(tagPrefix)) {
    block.tags ??= {};
    block.tags[key.slice(tagPrefix.length)] = value;
    return;
  }
  if (key.startsWith(dispositionPrefix)) {
    block.disposition ??= {};
    block.disposition[key.slice(dispositionPrefix.length)] = parseValue(value);
    return;
  }
  block[key] = parseValue(value);
};

const parseValue = (value: string) => (numberPattern.test(value) ? +value : value);

const toStream = (block: FfprobeBlock): FfprobeStream => {
  const { index } = block;
  if (typeof index !== 'number') throw new TypeError('ffprobe returned a stream without a valid index.');
  return { ...block, index };
};

export type { FfprobeData, FfprobeFormat, FfprobeStream } from './types/ffprobe.js';
