import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'secondsToMinutesAndSeconds',
})
export class SecondsToMinutesAndSecondsPipe implements PipeTransform {
  transform(value: number | undefined): string | undefined {
    if(!value) return 'No duration available!';
    const totalMinutes = value / 60;
    const wholeMinutes = Math.floor(totalMinutes);
    const remainingSeconds = Math.floor((totalMinutes - wholeMinutes) * 60);
    return `${wholeMinutes}:${remainingSeconds.toString().padStart(2, '0')}`;
  }
}
