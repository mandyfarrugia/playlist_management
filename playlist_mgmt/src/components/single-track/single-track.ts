import { TrackDto } from './../../../dtos/track.dto';
import { Component, EventEmitter, Input, Output } from '@angular/core';
import { SecondsToMinutesAndSecondsPipe } from '../../pipes/seconds-to-minutes-and-seconds-pipe';
import { TrackService } from '../../services/track-service';

@Component({
  selector: 'single-track',
  imports: [SecondsToMinutesAndSecondsPipe],
  templateUrl: './single-track.html',
  styleUrl: './single-track.css',
})
export class SingleTrack {
  @Input({required:true})
  track?: TrackDto;

  constructor(private trackService: TrackService) {}

  onClick() {
    this.trackService.changeCurrentTrack(this.track?.title);
  }
}
