import { Component, Input, OnInit } from '@angular/core';
import moment from 'moment';

@Component({
  selector: 'am-calendar-month',
  templateUrl: './am-calendar-month.component.html',
  styleUrls: ['./am-calendar-month.component.scss']
})
export class AmCalendarMonthComponent implements OnInit {
  
  @Input() currentDate: any;
  months: { [year: number]: string[] } = {};
  monthsKeys: any[] = [];

  constructor() { }

  ngOnInit() {
    const currentDate = moment();
    const currentMonth = currentDate.month();
    const currentYear = currentDate.year();
    
    let monthsToShow = 12;
    let yearToAdd = currentYear;
    let monthToAdd = currentMonth;

    for (let i = 0; i < 12; i++) {
      if (!this.months[yearToAdd]) {
        this.months[yearToAdd] = [];
      }
      this.months[yearToAdd].push(moment().month(monthToAdd).format('MMM'));

      monthsToShow--;

      if (monthToAdd === 11) {
        monthToAdd = 0;
        yearToAdd++;
      } else {
        monthToAdd++;
      }

      if (monthsToShow === 0) {
        break;
      }
    }

    for (let year of Object.keys(this.months)) {
      this.monthsKeys.push(year);
    }
  }

  isCurrentMonth(year: number, month: string, monthIndex: number): boolean {
    const today = moment();
    
    return year === today.year() && month === today.month(monthIndex).format('MMM');
  }
}
