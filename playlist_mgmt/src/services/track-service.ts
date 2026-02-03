import { Injectable, Signal, signal } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class TrackService {
  private _currentPlayingTrack = signal<string | null>(null);

  get currentPlayingTrack(): Signal<string | null> {
    return this._currentPlayingTrack.asReadonly();
  }

  changeCurrentTrack(track: string | undefined) {
    this._currentPlayingTrack.set(track!);
  }
}
