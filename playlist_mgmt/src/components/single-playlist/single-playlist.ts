import { Component, Input } from '@angular/core';
import { PlaylistDto } from '../../../dtos/playlist.dto';
import { SingleTrack } from "../single-track/single-track";

@Component({
  selector: 'single-playlist',
  imports: [SingleTrack],
  templateUrl: './single-playlist.html',
  styleUrl: './single-playlist.css',
})
export class SinglePlaylist {
  @Input({required: true})
  playlist?: PlaylistDto;
}
