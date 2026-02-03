import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'durationInMinutesAndSeconds',
})
export class SecondsToMinutesAndSecondsPipe implements PipeTransform {
  transform(value: number | undefined): string {
    if(!value) return 'No duration available due to incorrect parameters...';
    const totalMinutes: number = value / 60;
    const wholeMinutes: number = Math.floor(totalMinutes);
    const remainingSeconds: number = Math.floor((totalMinutes - wholeMinutes) * 60);
    return `${wholeMinutes}:${remainingSeconds.toString().padStart(2, '0')}`;
  }
}
