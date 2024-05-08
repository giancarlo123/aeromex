import { SeatMapsInt, SeatmapCollectionInt } from "@app/interfaces";

export class SeatMapsMapper {

  private static seatMaps: SeatMapsInt[];

  constructor() { }

  static getSeatMaps(res: SeatmapCollectionInt): SeatMapsInt[] {
    this.seatMaps = [];

    if (res) {
      this.seatMaps = this.parseJson(res);

      if (!this.seatMaps[0].seatMap || !this.seatMaps[0].seatSummary || !this.seatMaps[0].sectionInfo) {
        return [];
      }
    }
    return this.seatMaps;
  }

  private static parseJson(seatJson) {
    let seatMaps = [];
    let legs = seatJson._collection;
    let seatC:any
    for (let index = 0; index < legs.length; index++) {
      this.parseLeg(legs[index], index, seatMaps);
      seatC = seatMaps
    }
    return seatC;
  }

  private static parseLeg(leg, legIndex, seatMaps) {
    let seatMap = {};
    let sectionInfo = [];
    let sections = leg.sections._collection;
    seatMaps[legIndex] = {
      segment: leg.segment,
      seatMap: seatMap,
      sectionInfo: sectionInfo,
      seatSummary: leg.seatSummary,
      seatSelectionFee: leg.seatSelectionFee,
      status: leg.status,
      seatDistributionCollection:leg.seatDistributionCollection
    };
    for (let index = 0; index < sections.length; index++) {
      this.parseSection(sections[index], seatMap, sectionInfo,index, seatMaps[legIndex]);
    }
  }

  private static parseSection(section, seatMap, sectionInfo,index, seatMapInfo) {
    let sectionCode = this.convertSectionCode(section);
     sectionInfo[index] = section;
    let rows = section.rows._collection;

    for (let index = 0; index < rows.length; index++) {
      let isFirstRowOfSection = (index == 0);
      this.parseRow(rows[index], sectionCode, seatMap, isFirstRowOfSection, seatMapInfo);
    }
  }

  private static parseRow(row, sectionCode, seatMap, isFirstRowOfSection, seatMapInfo) {
    let seats = row.seats._collection;

    for (let index = 0; index < seats.length; index++) {
      this.parseSeat(seats[index], sectionCode, seatMap, isFirstRowOfSection,seatMapInfo);
    }
  }

  private static parseSeat(seat, sectionCode, seatMap, setSectionInfo , seatMapInfo) {
    let seatId = seat.code;
    seatMap[seatId] = seat;
    seat.seatId = seatId;
    seat.section = sectionCode;
    seat.assigned = false;
    seat.currentAssigned = false;
    if(seat.choice.currency){
      seat.cost = seat.choice.currency.base;
    }
    else if ( seat.choice.subjectToSeatSelectionFee) {
      seat.cost = seatMapInfo.seatSelectionFee.total;
    }
    else{
      seat.cost = 0;
    }

    if (setSectionInfo)
      seat.sectionInfo = sectionCode;
    else
      seat.sectionInfo = null;
  }

  private static convertSectionCode(section) {
    switch (section.code) {
      case "FIRST_CLASS":
        section.name = 'Premiere Class';
        section.class = 'firstClass';
        return 1;
      case "AM_PLUS":
        section.name = 'AM Plus';
        section.class = 'amPlus';
        return 2;
      case "PREFERRED":
      case "EXIT_ROW":
        section.name = 'Preferred Seating';
        section.class = 'amPreferred';
        return 3;
      case "COACH":
        section.name = 'Coach';
        section.class = 'coach';
        return 4;
      default:
        // errorService.showError('Seat Map', 'Section code not configured \'' + code + '\'');
        return -1;
    }
  }
}
