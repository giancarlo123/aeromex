import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { CalendarItemInt } from '@app/interfaces/calendar.interface';
import moment from 'moment';

@Component({
  selector: 'am-calendar-item',
  templateUrl: './am-calendar-item.component.html',
  styleUrls: ['./am-calendar-item.component.scss']
})
export class AmCalendarItemComponent implements OnInit {

  @Input('calendar') objCalendar: CalendarItemInt;
  @Input() currentDate: Date;

  @Output() selected: EventEmitter<any> = new EventEmitter();

  currentDay: any;

  constructor() { }

  ngOnInit() {
    this.currentDay = moment(this.currentDate);
  }

  onSelect(e) {
    this.objCalendar.selected = true;
    this.selected.emit(this.objCalendar);
  }

}
