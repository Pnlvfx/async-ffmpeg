export interface FfprobeData {
  streams: FfprobeStream[];
  format: FfprobeFormat;
  chapters: FfprobeBlock[];
}

export type FfprobeValue = string | number;

export type FfprobeTags = Record<string, string>;

export interface FfprobeDisposition {
  [key: string]: FfprobeValue | undefined;
  default?: number;
  dub?: number;
  original?: number;
  comment?: number;
  lyrics?: number;
  karaoke?: number;
  forced?: number;
  hearing_impaired?: number;
  visual_impaired?: number;
  clean_effects?: number;
  attached_pic?: number;
  timed_thumbnails?: number;
}

export interface FfprobeBlock {
  [key: string]: FfprobeValue | FfprobeTags | FfprobeDisposition | undefined;
  tags?: FfprobeTags;
  disposition?: FfprobeDisposition;
}

export interface FfprobeStream extends FfprobeBlock {
  index: number;
  codec_name?: string;
  codec_long_name?: string;
  profile?: FfprobeValue;
  codec_type?: string;
  codec_time_base?: string;
  codec_tag_string?: string;
  codec_tag?: string;
  width?: number;
  height?: number;
  coded_width?: number;
  coded_height?: number;
  has_b_frames?: number;
  sample_aspect_ratio?: string;
  display_aspect_ratio?: string;
  pix_fmt?: string;
  level?: FfprobeValue;
  color_range?: string;
  color_space?: string;
  color_transfer?: string;
  color_primaries?: string;
  chroma_location?: string;
  field_order?: string;
  timecode?: string;
  refs?: number;
  id?: string;
  r_frame_rate?: string;
  avg_frame_rate?: string;
  time_base?: string;
  start_pts?: number;
  start_time?: FfprobeValue;
  duration_ts?: FfprobeValue;
  duration?: FfprobeValue;
  bit_rate?: FfprobeValue;
  max_bit_rate?: FfprobeValue;
  bits_per_raw_sample?: FfprobeValue;
  nb_frames?: FfprobeValue;
  nb_read_frames?: FfprobeValue;
  nb_read_packets?: FfprobeValue;
  sample_fmt?: string;
  sample_rate?: number;
  channels?: number;
  channel_layout?: string;
  bits_per_sample?: number;
  rotation?: FfprobeValue;
}

export interface FfprobeFormat extends FfprobeBlock {
  filename?: string;
  nb_streams?: number;
  nb_programs?: number;
  format_name?: string;
  format_long_name?: string;
  start_time?: FfprobeValue;
  duration?: FfprobeValue;
  size?: FfprobeValue;
  bit_rate?: FfprobeValue;
  probe_score?: number;
}
