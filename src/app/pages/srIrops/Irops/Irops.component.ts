import { Component, OnInit } from '@angular/core';
import { Passenger, Reservation } from '@app/models';
import { GlobalsService } from '@app/services/globals.service';
import { IropsAfectedNoKioskComponent } from '@app/shared/modals/irops-afected-no-kiosk/irops-afected-no-kiosk.component';
import { NgbModal } from '@ng-bootstrap/ng-bootstrap';

@Component({
  selector: 'app-Irops',
  templateUrl: './Irops.component.html',
  styleUrls: ['./Irops.component.scss']
})
export class IropsComponent implements OnInit {

  comodin = false;
  isCancel = false;
  segCancel: any;
  escalas = [];
  segModify = [];
  nameImg = '';
  segNotModify = [];
  passegers: Passenger[] = [];
  reservation: Reservation;
  segments: any;
  title = {
    case: 1,
    data: null
  };

  constructor(
    private _globalService: GlobalsService,
    private modalService: NgbModal,
  ) { }

  ngOnInit() {
    this.reservation = this._globalService.getReservation();
    this.passegers = this._globalService.getPassengers();
    this.nameImg = this.reservation.flightSummary.arrivalAirport + '_large';

    this.segments = this.reservation.flightSummary.segments;

    this.segmentCanceled();
    if (!this.segCancel) {
      this.segmentsAfected();
    }
  }

  segmentCanceled() {
    console.log('Entre en segmentCanceled');

    this.segCancel = this.segments._collection.find((element, i) => {
      return element.segment && (element.segment.isCancelOds || element.segment.isCancelOag);
    });

    console.log('segCancel ', this.segCancel);
    
  }

  segmentsAfected() {
    console.log('Entre en segmentsAfected');

    this.segments._collection.forEach((segmento, index) => {
      const segment = segmento.segment;

      if (this.checkSegmentIsAffected(segment)) {
        this.segModify.push(segment);
      } else {
        const cityCode1 = segment.departureCityCode;
        const cityCode2 = segment.arrivalCityCode;

        this.segNotModify.push(`${cityCode1}-${cityCode2}`);
      }

      if (index > 0 && index <= (this.segments._collection.length - 1)) {
        this.escalas.push({
          iataDeparture: segment.departureCityCode,
          isAffected: this.checkSegmentIsAffected(segment) ? true : false,
        });
      }
    });

    console.log('segModify ', this.segModify);
  }

  checkSegmentIsAffected(segment) {
    return segment && segment.flightsNewInfo;
  }

  onCheckIn() {
    console.log('click');

    const modalRef = this.modalService.open(IropsAfectedNoKioskComponent,
      {
        centered: true,
        size: 'lg',
        backdrop : 'static',
        keyboard : false,
        windowClass: 'Irops-modal'
      }
    );
  }
}