import moment from "moment";

export interface CalendarInt {
    calendarMap: CalendarItemInt[][];
    id: string;
    titleMonth: string;
}

export interface CalendarItemInt {
    disabled: boolean;
    date: moment.Moment;
    selected: boolean;
}

export interface CalendarMonthInt {
    date: moment.Moment;
    selected: boolean
    year: number;
}