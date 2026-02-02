import { Component, OnInit, signal, WritableSignal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { PlaylistDto } from '../../dtos/playlist.dto';
import { PlaylistService } from '../services/playlist-service';
import { HttpErrorResponse } from '@angular/common/http';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App implements OnInit {
  protected readonly title = signal('playlist_mgmt');
  playlists: WritableSignal<PlaylistDto[]> = signal<PlaylistDto[]>([]);

  constructor(private playlistService: PlaylistService) {}

  ngOnInit(): void {
    this.playlistService.getAll().subscribe({
      next: (data: PlaylistDto[]) => {
        console.log(data);
        this.playlists.set(data);
      },
      error: (error: HttpErrorResponse) => {
        console.log(error);
      }
    });
  }
}
