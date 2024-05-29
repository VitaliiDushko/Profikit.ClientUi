import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'dateDifference',
  standalone: true
})
export class DateDifferencePipe implements PipeTransform {

  transform(value: Date | null | undefined, compareTo: Date | undefined): string {
    if (value === undefined || compareTo === undefined) {
      return ``;
    }
    if (value === null || value.getTime() === new Date(0).getTime()) {
      return "never";
    }
    const timeDiff = this.calculateTimeDiff(value, compareTo);

    return `${timeDiff}`;
  }

  private calculateTimeDiff(startDate: Date, endDate: Date): string {
    const diff = Math.abs(endDate.getTime() - startDate.getTime());

    const minutes = Math.floor(diff / 60000);
    const hours = Math.floor(minutes / 60);
    const days = Math.floor(hours / 24);

    if (minutes < 60) {
      return minutes + ' minute' + (minutes === 1 ? '' : 's') + ' ago';
    } else if (hours < 24) {
      return hours + ' hour' + (hours === 1 ? '' : 's') + ' ago';
    } else {
      return days + ' day' + (days === 1 ? '' : 's') + ' ago';
    }
  }
}
