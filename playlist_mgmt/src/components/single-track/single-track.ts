import { TrackDto } from './../../../dtos/track.dto';
import { Component, Input } from '@angular/core';
import { SecondsToMinutesAndSecondsPipe } from '../../pipes/seconds-to-minutes-and-seconds-pipe';

@Component({
  selector: 'single-track',
  imports: [SecondsToMinutesAndSecondsPipe],
  templateUrl: './single-track.html',
  styleUrl: './single-track.css',
})
export class SingleTrack {
  @Input({required:true})
  track?: TrackDto;
}
