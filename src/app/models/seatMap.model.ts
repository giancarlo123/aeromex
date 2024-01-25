import {
 SeatMapsInt, SeatSummaryInt, SeatmapCollectionInt, SeatmapSectionInt, SegmentInt,
} from "@interfaces/*";

export class SeatMap {
//  public seatMap?: any
//   public  seatSelectionFee?: any;
//   public  seatSummary?: SeatSummaryInt;
//   public  sections?: {
//         _collection: Array<SeatmapSectionInt>
//     };
    public sectionInfo?: Array<SeatmapSectionInt> = []
//    public segment?: SegmentInt;
//   public  status?: string;

  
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
}