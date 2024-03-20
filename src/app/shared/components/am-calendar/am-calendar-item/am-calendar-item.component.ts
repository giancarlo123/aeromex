import { Component, Input, OnInit } from '@angular/core';
import { Calendar } from '@app/interfaces/calendar.interface';
import moment from 'moment';

@Component({
  selector: 'am-calendar-item',
  templateUrl: './am-calendar-item.component.html',
  styleUrls: ['./am-calendar-item.component.scss']
})
export class AmCalendarItemComponent implements OnInit {

  @Input('calendar') objCalendar: Calendar;
  @Input() currentDate: Date;

  currentDay: any;
  selectDay = false;

  constructor() { }

  ngOnInit() {
    this.currentDay = moment(this.currentDate);
  }

}
