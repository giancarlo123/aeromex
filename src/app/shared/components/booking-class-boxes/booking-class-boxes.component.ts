import { Component, Input, OnInit } from '@angular/core';
import {
  SeatAirplanes
} from '@interfaces/*';
import { GlobalsService } from "@services/globals.service";
import { Segment } from '@app/models/cart/segment.model';
@Component({
  selector: 'app-booking-class-boxes',
  templateUrl: './booking-class-boxes.component.html',
  styleUrls: ['./booking-class-boxes.component.scss']
})
export class BookingClassBoxesComponent implements OnInit {
  @Input() amClass = 'premier';
  @Input() id: string;
  title = '';
  reference = '';
  content: any;
  image = '';
  images = [];
  check = false;
  selectedTrip: Segment;
  seatMap: any
  FIRST_CLASS: number = 0;
  AM_PLUS: number = 0;
  COACH: number = 0;
  EXIT_ROW: number = 0;
  PREFERRED: number = 0;
  segmentSelected: any;
  constructor(private global: GlobalsService,) {

  }


  ngOnInit(): void {
      this.selectedTrip = this.global.getSelectedTrip();
      this.seatMap = this.global.getSeatMapInfo();
      this.seatMap.forEach(segment => {
        if (segment.segment.segmentCode == this.selectedTrip.segmentCode) {
          this.segmentSelected = segment
        }
      });

      this.segmentSelected.sectionInfo.forEach(section => {
        if (section.bestSeatUpgrade != null) {
          switch (section.code) {
            case 'FIRST_CLASS':
              this.FIRST_CLASS = section.bestSeatUpgrade.currency.total
              break;
            case 'AM_PLUS':
              this.AM_PLUS = section.bestSeatUpgrade.currency.total
              break;
            case 'COACH':
              this.COACH = section.bestSeatUpgrade.currency.total
              break;
            case 'EXIT_ROW':
              this.EXIT_ROW = section.bestSeatUpgrade.currency.total
              break;
            case 'PREFERRED':
              this.PREFERRED = section.bestSeatUpgrade.currency.total
              break;
          }
        }
      });
      this.paintInfo();
  }

  // ngAfterViewInit(){
  //   this.paintInfo();
  // }

  paintInfo() {
    this.reference = `#${this.id}`;
    switch (this.id) {
      case 'premier':
        this.title = 'Premier';
        this.content = 0//'seatReview.unavailable';
        this.image = '../../../assets/images/premier/am-premier-Icon.svg';
        this.images = [{ url: '../../../assets/images/Group.svg' }, { url: '../../../assets/images/premier/seat.svg' }, { url: '../../../assets/images/premier/am-premier-Icon.svg' }, { url: '../../../assets/images/premier/am-subtract.svg' }]
        this.check = true;
        break;
      case 'amplus':
        this.title = 'AM Plus';
        this.content = this.AM_PLUS
        this.image = '../../../assets/images/Am_plus_icon.svg';
        this.images = [{ url: '../../../assets/images/Group.svg' }, { url: '../../../assets/images/premier/am-premier-Icon.svg' }]
        this.check = true;
        break;
      case 'preferred':
        this.title = 'Preferred';
        this.content = this.PREFERRED
        this.image = '../../../assets/images/am-seat-type-preferred.svg';
        this.check = true;
        break;
      case 'exitrow':
        this.title = 'Exit Row';
        this.content = this.EXIT_ROW
        this.image = '';
        this.check = true;
        break;
      default:
        this.title = 'Regular seating';
        this.content = this.COACH
        this.image = '';
        this.check = false;
        break;
    }
  }


}
