import { Component, Input, OnInit } from '@angular/core';
import { CalendarInt } from '@app/interfaces/calendar.interface';
import { NgbActiveModal } from '@ng-bootstrap/ng-bootstrap';
import moment, { Moment } from 'moment';

@Component({
  selector: 'am-calendar',
  templateUrl: './am-calendar.component.html',
  styleUrls: ['./am-calendar.component.scss']
})
export class AmCalendarComponent implements OnInit {

  calendarMatrix: CalendarInt[][];
  currentDate: Date;
  currentDay: Moment;
  currentMonthName: string;
  /* currentYear: number; */
  // months: string[];
  @Input() daySelected: any;

  dayOfMonth: Array<CalendarInt>;

  constructor(public modal: NgbActiveModal) {
  }

  ngOnInit() {
    const today = new Date;
    this.currentDate = today;
    this.currentDay = moment(); // para 
    const currentMonth = today.getMonth();
    this.currentMonthName = moment().month(currentMonth).format('MMMM');
    /* this.currentYear = currentDate.year(); */

    const firstDay = this.onSelectDay();
    this.dayOfMonth = this.onSelectMonth(firstDay);
    this.calendarMatrix = this.transformMatrix(this.dayOfMonth, 7);
  }

  onSelectDay() {
    const date = moment();
    const newDate = moment({day: 1, month: moment().month(), year: date.year()});
    const array = [moment(newDate)];
    
    /* for (let i = 0; i <= 10; i++) {
      newDate.add(1, "month");
      array.push(moment(newDate));
    } */

    return newDate;
  }

  onSelectMonth(firstDay): Array<CalendarInt> {
    const date = moment(firstDay);
    const calendar = date.daysInMonth();
    const initDay = date.weekday();
    const complete = initDay - 1;

    const initDate = moment(firstDay).subtract(complete, 'd');
    const array = [moment(initDate)];
    const lastDay = moment(firstDay).add((calendar - 1), 'd');

    while (initDate.toDate() <= lastDay.toDate()) {
      initDate.add(1, 'd');
      array.push(moment(initDate));
    }

    const x = 35 - array.length;

    for (let i = 0; i < x; i++) {
      array.push(null);
    }

    return array.map((m) => {
      if (m) {
        return {
          selected: m.isSame(this.daySelected ?? this.currentDay, 'day'),
          disabled: m.diff(this.currentDate, 'days', false) < 0,
          date: m,
        }
      }

      return null;
    });
  }

  transformMatrix(array, columns) {
    let matrix = [];

    while (array.length) {
      matrix.push(array.splice(0, columns));
    }

    return matrix;
  }

  catchDateSelected(day) {
    this.daySelected = day;

    this.modal.close(this.daySelected);
  }

  onClose() {
    this.modal.close();
  }
}
