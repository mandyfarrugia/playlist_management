import { PlaylistDto } from './../../dtos/playlist.dto';
import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs/internal/Observable';

@Injectable({
  providedIn: 'root',
})
export class PlaylistService {
  private endpoint: string = 'http://localhost:3000/playlists';

  constructor(private httpClient: HttpClient) {}

  public getAll() : Observable<PlaylistDto[]> {
    return this.httpClient.get<PlaylistDto[]>(this.endpoint);
  }

  public get(id: number): Observable<PlaylistDto> {
    return this.httpClient.get<PlaylistDto>(`${this.endpoint}/${id}`);
  }

  public add(playlistDto: PlaylistDto): Observable<PlaylistDto> {
    return this.httpClient.post<PlaylistDto>(this.endpoint, playlistDto);
  }

  public update(id: number, playlistDto: PlaylistDto): Observable<PlaylistDto> {
    return this.httpClient.put<PlaylistDto>(`${this.endpoint}/${id}`, playlistDto);
  }
}
