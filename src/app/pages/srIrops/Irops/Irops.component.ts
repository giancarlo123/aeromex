import { Component, OnInit } from '@angular/core';
import { Passenger, Reservation } from '@app/models';
import { GlobalsService } from '@app/services/globals.service';
import { TYPE_IROPS } from '@app/enums/irops.enum';
import { calculateTimeFlight, checkSegmentIsAffected, verifyChildAlone } from '@app/utils/functions/srIrops';
import { Router } from '@angular/router';
import { NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { IropsService } from '@app/services/irops.service';
import { SeatsService } from '@app/services/seats.service';
import { MessagesService } from '@app/services/messages.service';
import { ErrorInt } from '@interfaces/'
import { KioskPropertiesGA4Int } from '@app/interfaces/ga4.interface';
import { UrlService } from '@app/services/url.service';
import { Ga4Service } from '@app/services/ga4.service ';

@Component({
  selector: 'app-Irops',
  templateUrl: './Irops.component.html',
  styleUrls: ['./Irops.component.scss']
})
export class IropsComponent implements OnInit {
  typeIrops = TYPE_IROPS;
  segCancel: any;
  scales = [];
  segModify = [];
  nameImg = '';
  segNotModify = [];
  passegers: Passenger[] = [];
  reservation: Reservation;
  segments: any;
  /* title = {
    case: 1,
    data: null
  }; */
  firstSegment: any;
  lastSegment: any;
  firstAfected: any;
  lastAfected: any;

  schedules: any;
  firstAfectedTime: any;
  itinerary: Number;
  lineRoute: Number;

  isAfectedFirstSeg: any;
  isAfectedLastSeg: any;

  constructor(
    private modalService: NgbModal,
    private _globalService: GlobalsService,
    private _router: Router,
    private _iropsServ: IropsService,
    private seatsServ: SeatsService,
    private messages: MessagesService,
    private _urlService: UrlService,
    private _ga4Service: Ga4Service
  ) { }

  ngOnInit() {
    this.getSeapMap();
    this.reservation = this._globalService.getReservation();
    this.passegers = this._globalService.getPassengers();
    this.nameImg = this.reservation?.flightSummary?.arrivalAirport; /* + '_large' */

    this.segments = this.reservation?.flightSummary?.segments;

    this.segmentCanceled();
    if (!this.segCancel) {
      this.segmentsAfected();
      this._urlService.subFunnelName = 'reservation_status_delay';
    } else {
      this._urlService.subFunnelName = 'reservation_status_canceled';
    }

    const userPropertiesModal: KioskPropertiesGA4Int = {
      page_location: this._urlService.currentUrl,
      page_referrer: this._urlService.beforeUrl,
      screen_resolution: '1280x1024',
      sub_funnel_name: this._urlService.subFunnelName
    };

    this._ga4Service.sendKioskPropertiesEvent(userPropertiesModal);
  }

  segmentCanceled() {
    this.segCancel = this.segments?._collection.find((element, i) => {
      return element?.segment && (element?.segment?.isCancelOds || element?.segment?.isCancelOag);
    });
  }

  segmentsAfected() {
    this.segments?._collection.forEach((segmento, index) => {
      const segment = segmento?.segment;

      if (checkSegmentIsAffected(segment)) {
        this.segModify.push(segment);
      } else {
        const cityCode1 = segment?.departureAirport;
        const cityCode2 = segment?.arrivalAirport;

        this.segNotModify.push(`${cityCode1}-${cityCode2}`);
      }

      if (index > 0 && index <= (this.segments?._collection?.length - 1)) {
        this.scales.push({
          iataDeparture: segment?.departureAirport,
          isAffected: checkSegmentIsAffected(segment) ? true : false,
        });
      }
    });

    this.firstSegment = this.segments?._collection[0]?.segment;
    this.lastSegment = this.segments?._collection[this.segments?._collection?.length - 1]?.segment;

    this.firstAfected = this.segments?._collection.find((s) => checkSegmentIsAffected(s?.segment))?.segment;
    this.lastAfected = this.segModify?.length > 0 ? this.segModify[this.segModify?.length - 1] : null;
    this.schedules = this.getSchedule(this.segModify, this.segments);

    this.isAfectedFirstSeg = checkSegmentIsAffected(this.firstSegment);
    this.isAfectedLastSeg = checkSegmentIsAffected(this.lastSegment);

    if (this.firstAfected) {
      this.firstAfectedTime = calculateTimeFlight(this.firstAfected?.departureDateTime, this.firstAfected?.flightsNewInfo?.departureDateTime);
    }

    this.itinerary = this.getItinerary(this.segModify, this.segments?._collection, this.firstAfectedTime);
    this.lineRoute = this.getLinea(this.segments?._collection);
  }

  /**
   * Horario / Schedule.
   * 1. sin nombre.
   *  - 1 de 1.
   *  - 2 de 2.
   * 2. con nombre.
   *  - 1 de 2
   *  - 2 o mas de 3 o mas.
   *  - 1 de 3 o mas.
   */
  getSchedule(segModify, segments) {
    return (
      segModify.length == 1 && segments?._collection?.length == 1 ||
      segModify.length == 2 && segments?._collection?.length == 2
    ) ? 1 : 2;
  }

  /**
   * Itinerario.
   * 1. Cancelado
   * 2. Demorado/atrasado (+ 1h 5m).
   *  - 1 de 1.
   *  - 1 de 2.
   *  - 2 de 2.
   * 3. Cambio en [2] escalas.
   *  - 2 o mas de 3 o mas.
   * 4. Cambio en MTY-MEX.
   *  - 1 de 3 o mas.
   * 5. Adelantado 30m.
   *  - 1 de 1.
   *  - 1 de 2.
   *  - 2 de 2.
   *  - notice: mismas condiciones que en el 2. La diferencia la hace el tiempo
   *    si es negativo o positivo.
   */
  getItinerary(segModified, segments, timeDif) {
    if (
      (segModified.length == 1 && segments.length == 1) ||
      (segModified.length == 1 && segments.length == 2) ||
      (segModified.length == 2 && segments.length == 2)
    ) {
      return (timeDif.hours < 0 || timeDif.minutes <= 0 && timeDif.status == 'AHEAD') ? 5 : 2;
    } else if (segModified.length >= 2 && segments.length >= 3) {
      return 3;
    } else if (segModified.length == 1 && segments.length >= 3) {
      return 4;
    } else {
      return 0;
    }
  }

  /**
   * Linea.
   * 1. cancelado.
   * ----------------------------------------------------------------------
   * 2. 1 de 1
   *   - todo esta amarillo.
   *   - sin bolita en medio.
   * ----------------------------------------------------------------------
   * 3.1 - 2 de 2
   *   - todo amarillo. con bolita
   *   - muestra tiempo de escala: salida del segundo, menos llegada del primero.
   *   - muestra lugar de escala: llegada del primero.
   * 3.2 - 1 de 2 posicion 0.
   *   - amarillo la primera parte. con bolita
   *   - muestra tiempo de escala: salida del segundo, menos llegada del primero.
   *   - muestra lugar de escala: llegada del primero.
   * 3.3 - 1 de 2 posicion 1.
   *   - amarillo la primera parte. con bolita
   *   - muestra tiempo de escala: salida del segundo, menos llegada del primero.
   *   - muestra lugar de escala: llegada del primero.
   * ----------------------------------------------------------------------
   * 4.1 - 2 o mas de 3 o mas. con afectacion en la orilla.
   *   - muestra los lugares de salida de las escalas del medio.
   *   - pinta de amarillo las afectadas.
   * 4.2 - 2 o mas de 3 o mas. sin afectacion en la orilla.
   *   - muestra los lugares de salida de las escalas del medio.
   *   - pinta de amarillo las afectadas.
   */
  getLinea(segments) {
    if (segments.length == 1) {
      return 2;
    } else if (segments.length == 2) {
      return 3;
    } else if (segments.length > 2) {
      return 4;
    } else {
      return 0;
    }
  }

  getSeapMap() {
    const reservation = this._globalService.getReservation();
    this.seatsServ.getSeatMap(reservation.flightSummary.cartId).subscribe({
      next: (response) => {
        this._globalService.setSeatMapInfo(response);
        this._ga4Service.sendViewItemListEvent('select_seat_map',true,response)
      },
      error: (error: ErrorInt) => {
        this.messages.errorMessage({ title: error.error.code, text: error.error.msg })

      },
      complete() { }
    });

  }

  onCheckIn() {
    if (this.segCancel) {
      // this._iropsServ.urlOrigin = 'sr-inicio';
      // this._router.navigate(['/srIrops/wrapperIrops']);
      this._router.navigate(['/srIrops/newFlight']);
    } else {
      if (verifyChildAlone(this.reservation?.passengers)) {
        this._router.navigate(['/notice-child']);
      } else {
        this._router.navigate(['/choose-passagers']);
      }
    }
  }
}
