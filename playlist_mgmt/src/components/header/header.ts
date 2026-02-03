import { Component, Input } from '@angular/core';
import { required } from '@angular/forms/signals';
import { PlaylistDto } from '../../../dtos/playlist.dto';

@Component({
  selector: 'header-component',
  imports: [],
  templateUrl: './header.html',
  styleUrl: './header.css',
})
export class Header {
  @Input({required:true})
  playlists?: PlaylistDto[];

  get playlistCount(): number {
    return this.playlists?.length ?? 0;
  }

  get tracksCount(): number {
    return this.playlists?.reduce((total, playlist) => total + playlist.tracks.length, 0) ?? 0;
  }
}
