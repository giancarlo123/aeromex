import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import moment from 'moment';

@Component({
  selector: 'am-calendar-month',
  templateUrl: './am-calendar-month.component.html',
  styleUrls: ['./am-calendar-month.component.scss']
})
export class AmCalendarMonthComponent implements OnInit {
  
  @Input() currentDate: any;
  @Output() monthSelected: EventEmitter<any> = new EventEmitter();
  // months: { [year: number]: string[] } = {};
  monthsArr: any[] = [];
  monthList = {};

  constructor() { }

  ngOnInit() {
    /*const currentDate = moment();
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
    } */

    let actual = null;
    const currentDate =  moment();

    for(let i = 0; i <= 11 ; i++) {
        
        let dateCreate = moment(currentDate).add(i, 'month');
        let year = dateCreate.year()

        if (actual != year) {
            this.monthList[year] = []
            actual = year;
        }

        this.monthList[year].push(
          {
            dateCreate,
            selected: true,
            year
          }
        );
    }

    this.monthsArr = this.objectToArray(this.monthList);
  }

  objectToArray(obj: any): any[] {
    if (obj) {
      return Object.keys(obj).map(key => ({ key, value: obj[key] }));
    }
    return [];
  }

  isCurrentMonth(year: number, month: string, monthIndex: number): boolean {
    const today = moment();
    
    return year === today.year() && month === today.month(monthIndex).format('MMM');
  }
}
