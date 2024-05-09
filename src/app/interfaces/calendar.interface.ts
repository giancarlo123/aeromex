import moment from "moment";

export interface CalendarInt {
    disabled: boolean;
    date: moment.Moment;
    selected: boolean;
}

export interface MonthCalendarInt {
    date: moment.Moment;
    selected: boolean
    year: number;
}