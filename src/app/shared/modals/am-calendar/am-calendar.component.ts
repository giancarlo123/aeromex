import { Component, Input, OnInit } from '@angular/core';
import { CalendarInt } from '@app/interfaces/calendar.interface';
import { CalendarService } from '@app/services/calendar.service';
import { NgbActiveModal } from '@ng-bootstrap/ng-bootstrap';
import moment, { Moment } from 'moment';

@Component({
  selector: 'am-calendar',
  templateUrl: './am-calendar.component.html',
  styleUrls: ['./am-calendar.component.scss']
})
export class AmCalendarComponent implements OnInit {

  @Input() daySelected: any;
  currentDay: Moment;
  currentMonthName: string;
  calendarMap: CalendarInt;
  calendars: any;
  monthSelected: any;

  constructor(
    public modal: NgbActiveModal,
    private _calendarService: CalendarService
  ) {
  }

  ngOnInit() {
    this.currentDay = moment();

    this.calendarMap = this._calendarService.createCalendar(this.currentDay, this.daySelected);

    const firstDay = this._calendarService.getFirstDay(this.currentDay);
    this.calendars = this._calendarService.createCalendars(firstDay, this.daySelected);

    this.monthSelected = this._calendarService.navToMonth(this.daySelected ?? this.currentDay)();
    console.log("monthSelected", this.monthSelected)
  }

  catchDateSelected(day) {
    this.daySelected = day;

    this.modal.close(this.daySelected);
  }

  onClose() {
    this.modal.close();
  }
}
