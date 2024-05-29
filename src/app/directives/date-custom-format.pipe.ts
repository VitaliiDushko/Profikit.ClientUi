import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'dateCustomFormat',
  standalone: true
})
export class DateCustomFormatPipe implements PipeTransform {

  transform(value: Date | null | undefined, showTimeDifference: boolean = true): string {
    if (value === undefined) {
      return ``;
    }
    if (value === null || value.getTime() === new Date(0).getTime()) {
      return showTimeDifference ? "--.--.-- | --:--&nbsp;<span class=\"date-pipe-style\">(never)</span>" : "--.--.-- | --:--";
    }
    const formattedDate = this.formatDate(value);
    const timeDiff = this.calculateTimeDiff(value);

    const differencePart = showTimeDifference ? `&nbsp;<span class="date-pipe-style">(${timeDiff})</span>` : '';
    return `<span>${formattedDate}</span>${differencePart}`;
  }

  private formatDate(date: Date): string {
    const day = date.getDate().toString().padStart(2, '0');
    const month = (date.getMonth() + 1).toString().padStart(2, '0');
    const year = date.getFullYear().toString().substring(2);
    const hours = date.getHours().toString().padStart(2, '0');
    const minutes = date.getMinutes().toString().padStart(2, '0');

    return `${day}.${month}.${year}&nbsp;|&nbsp;${hours}:${minutes}`;
  }

  private calculateTimeDiff(date: Date): string {
    const now = new Date();
    const diff = Math.abs(now.getTime() - date.getTime());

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