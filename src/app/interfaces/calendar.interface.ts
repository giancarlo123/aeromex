import moment from "moment";

export interface Calendar {
    disabled: boolean;
    date: moment.Moment;
    selected: boolean;
}