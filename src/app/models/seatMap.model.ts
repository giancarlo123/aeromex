import {
  SeatMapsInt, SeatSummaryInt, SeatmapCollectionInt, SeatmapSectionInt, SegmentInt, SeatmapRowInt,
} from "@interfaces/*";
import {Segment} from "@models/cart/segment.model";

export class SeatMap {
    public sectionInfo?: Array<SeatmapSectionInt> = []
    public seatmapRowInt?: Array<SeatmapRowInt> = []
    public segment?: Segment;
    public seatMap?:any;

  constructor(seatMapInfo?: SeatMapsInt) {
  }


public getInfoSeat(code) {
  let codeSeatObj = {}
  this.sectionInfo.map(row => {
  row?.rows._collection.map(seats => {
    seats?.seats._collection.filter(info => {
      if(info.code == code) {
        codeSeatObj = {
          code: info.code,
          section: info.section
         }
      }
    })
  })
 });
  return codeSeatObj;
}

  public getInfoRow() {
    let seatObj = {}
    this.sectionInfo.map(row => {
     // row?.rows._collection.map(seats => {
        seatObj = row;
     // })
    });
    return seatObj;
  }

  public getseatInfo() {
    return this.sectionInfo
    }
}
