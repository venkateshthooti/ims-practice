import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'dateFormat'
})
export class DateFormatPipe implements PipeTransform {

  private monthNames = [
    'January', 'February', 'March', 'April', 'May', 'June',
    'July', 'August', 'September', 'October', 'November', 'December'
  ];
  // transform(value: unknown, ...args: unknown[]): unknown {
   
  
    transform(value: Date | string | number): string {
      const date = new Date(value); // Convert to Date object
      const year = date.getFullYear();
      const month = this.monthNames[date.getMonth()]; // Get dynamic month name
      const day = ('0' + date.getDate()).slice(-2); // Pad day to 2 digits
      return `${year}-${month}-${day}`;
    }
  // }

}
