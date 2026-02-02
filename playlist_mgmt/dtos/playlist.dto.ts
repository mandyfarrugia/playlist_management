import { TrackDto } from './track.dto';

export interface PlaylistDto {
  id: number;
  name: string;
  description: string;
  tracks: TrackDto[];
}
