import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { CalendarService } from '@app/services/calendar.service';
import moment from 'moment';

@Component({
  selector: 'am-calendar-month',
  templateUrl: './am-calendar-month.component.html',
  styleUrls: ['./am-calendar-month.component.scss']
})
export class AmCalendarMonthComponent implements OnInit {
  
  @Input() currentDate: any;
  @Input() monthSelected: any;

  monthsArr: any[] = [];

  constructor(
    private _calendarService: CalendarService,
  ) { }

  ngOnInit() {
    const currentDate =  moment();

    console.log("[[monthSelected]]", this.monthSelected);

    this.monthsArr = this._calendarService.createMonthsCalendar(currentDate);
  }

  isCurrentMonth(year: number, month: string, monthIndex: number): boolean {
    const today = moment();
    
    return year === today.year() && month === today.month(monthIndex).format('MMM');
  }
}
