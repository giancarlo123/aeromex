import {SeatMap} from "@models/seatMap.model";

export interface SeatAirplanes {
    style: AirplaneStyle;
    name: string;
    seatBlocks: Array<AirplaneBlock>;
}

export interface AirplaneStyle {
    "background-image"?: string;
    "background-position"?: string;
    height?: string;
    "margin-left"? : string;
    "padding-top"?: string;
    "padding-right"?: string;
    "padding-bottom"?: string;
    width?: string;
}

export interface AirplaneBlock {
    seatDivs: Array<SeatDivsInt>;
    sectionStyle: AirplaneStyle;
}
export interface SeatDivsInt {
    columns: Array<string>;
    rowStart: number;
    rowEnd: number;
    rowSkip: Array<number>;
    style: {
        paddingTop: string;
        paddingRight: string;
    };
    seatStyle: {
        width: string;
        height: string;
      },
      rowStyle: {
        paddingBottom: string;
      }
}

