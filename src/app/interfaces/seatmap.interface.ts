import { SegmentInt } from "./api-response.interface";

export interface SeatmapCollectionInt {
    _links: LinktInt;
    _collection: any;
    _warnings: {
        _collection: Array<any>
    }
    _meta: any;
}

export interface SeatmapInt {
    _links: LinktInt;
    segment: SegmentInt;
    distribution?: any;
    seatSummary: SeatSummaryInt;
    sections: {
        _collection: Array<SeatmapSectionInt>
    };
    status: string;
    seatSelectionFee?: string;
    seatSelectionFeeEquivalent?: string;
    isGenericSeatMap: boolean;
    seatDistributionCollection: [];
    seatFacilitiesMap: object;
}

export interface SeatMapsInt {
    seatMap?: any
    seatSelectionFee?: any;
    seatSummary?: SeatSummaryInt;
    sections?: {
        _collection: Array<SeatmapSectionInt>
    };
    sectionInfo?: []
    segment?: SegmentInt;
    status?: string;
    seatDistributionCollection: any;
}

export interface SeatSummaryInt {
    amPlus: number;
    price: number;
    preferred: number;
    lowestPreferedPrice: number;
    exitRow: number;
    lowestExitRowPrice: number;
    coach: number;
    coachPrice: number;
}
export interface SeatmapSectionInt {
    bestSeatUpgrade?: string;
    code: string;
    rows: {
        _collection: Array<SeatmapRowInt>
    }
}
export interface SeatmapRowInt {
    zone: string;
    column: string;
    row: string
    code: string;
    status: string;
    choice: SeatChoiceInt;
    discountPrice?: number;
    travelerOffers: Array<any>
    section: string;
    isSelect?:boolean;
    statusNum?:number
    seats?: {
        _collection: Array<SeatmapRowInt>
    }
}

export interface SeatChoiceInt {
    subjectToSeatSelectionFee: boolean;
    code: string;
    seatCharacteristics: Array<string>;
    seatFacilities: Array<string>
}

export interface seatDistributionCollectionInt {
    segmentCode: string;
    cabinClass?: string;
    seatDistributions: Array<any>
}
export interface seatDistributionsInt {
    cabinClass: string;
    row: {
        firstRow: string;
        lastRow: string;
    };
    column: Array<ColumnSeatInt>;
}
export interface ColumnSeatInt{
    code: string;
    seatCharacteristics: Array<string>;
}

export interface LinktInt {
    self: {
        href: string
    }
}
