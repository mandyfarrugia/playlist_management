import { TrackDto } from './../../../dtos/track.dto';
import { Component, Input } from '@angular/core';

@Component({
  selector: 'single-track',
  imports: [],
  templateUrl: './single-track.html',
  styleUrl: './single-track.css',
})
export class SingleTrack {
  @Input({required:true})
  track?: TrackDto;
}
