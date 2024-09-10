import {Component, OnDestroy, OnInit} from '@angular/core';
import {Router} from '@angular/router';
import {BoardingPassResponseInt, ErrorInt, IncidentInt, InfoWeatherInt} from '@app/interfaces';
import { Airports, FlightSummary, Passenger, Reservation } from '@app/models';
import { ApiService } from '@app/services/api.service';
import { GlobalsService } from '@app/services/globals.service';
import { TranslateService } from '@ngx-translate/core';
import { PassengerService } from "@services/passenger.service";
import { SharedModule } from "@shared/shared.module";
import { CommonModule } from "@angular/common";
import { ATBPrinterDeviceService } from "@services/devices";
import { CodesError, TypesErrors } from '@app/enums/errors.enum';
import { Subscription} from 'rxjs';
import { MessagesService } from '@app/services/messages.service';
import {
  scheduleChange,
  unsubscribe,
  messageParamsGeneric,
  isNight,
  validateLimitBag,
  messageParamsTematic
} from '@app/utils';
import { FARES_FAMILY } from '@app/enums';
import {environment} from "@env/environment";
import {AdminService} from "@services/admin.service";
import {PnrLookUpMapper} from "@app/mappers";
import { Ga4Service } from '@app/services/ga4.service ';
import { PrintEventGA4Int } from '@app/interfaces/ga4.interface';
import { UrlService } from '@app/services/url.service';

@Component({
  standalone: true,
  selector: 'app-printing-boarding-passes',
  templateUrl: './printing-boarding-passes.component.html',
  styleUrls: ['./printing-boarding-passes.component.scss'],
  imports: [
    CommonModule,
    SharedModule,
  ]
})
export class PrintingBoardingPassesComponent implements OnInit,OnDestroy {


  //#region Vars
  showPrintingBoardingPasess = false;
  showFooter = false;
  language: string = '';
  reservation: Reservation;
  flightSummary: FlightSummary;
  dataBoardingPass: BoardingPassResponseInt;
  boarginPassesInfo = {
    total: 0,
    currentNum: 1
  };
  subs: Subscription[] = [];
  passengerSelected: Passenger[];
  fareFamily: FARES_FAMILY;
  valueDisabledBagTag: boolean = false;
  show24Format: boolean =  environment.show24Format;
  interval;
  weatherInformation:InfoWeatherInt = null;
  skyPriority: boolean = false;
  numBoardingPassPrint: number = 0;
  //#endregion Vars


  constructor(
    private _router: Router,
    private _globalService: GlobalsService,
    private _traslateService: TranslateService,
    private _apiService: ApiService,
    private _passengerService: PassengerService,
    private ATBDevice: ATBPrinterDeviceService,
    private message: MessagesService,
    private _admin: AdminService,
    private _ga4Service: Ga4Service,
    private urlService: UrlService,
  ) { }

  ngOnInit() {
    this.ATBDevice.enable();
    this.initPage();
  }

  ngOnDestroy(): void {
    this.dataBoardingPass = null;
    this.ATBDevice.disable();
    unsubscribe(this.subs);
  }

  //#region Functions internals

  initPage() {
    this.reservation = this._globalService.getReservation();
    this.passengerSelected = this._passengerService.getPassengerSelection();
    this.flightSummary = this.reservation.flightSummary;
    this.fareFamily = this.reservation.flightSummary.fareFamily;
    this.skyPriority = this._passengerService.findPaxSkyPriority;
    this.dataBoardingPass = this._globalService.getBoardingPassPrinter() as BoardingPassResponseInt;
    console.log('[dataBoardingPass]', this.dataBoardingPass);
    this.getValueAvailabilityBagTag();
    if (this.dataBoardingPass) {
      this.boarginPassesInfo.total = this.dataBoardingPass.value.length;
      this.showPrintingBoardingPasess = this.boarginPassesInfo.total > 0;
      this.ATBDevice.load(this.dataBoardingPass.pectab);
      this.ATBDevice.print(this.dataBoardingPass.value);
      this.printBoardinPasses();

      // setTimeout(() => {
      //   this.ATBDevice.listen$.complete()
      //   this.ATBDevice.isComplete = true;
      // }, 4000)
      console.log("[isOK]", this.ATBDevice.isOK())
      if(this.dataBoardingPass.weatherInfo) {
        this.weatherInformation = PnrLookUpMapper.mapWeatherInfo(this.dataBoardingPass, this._globalService.getSelectedTrip())
      }
      if(!this.ATBDevice.isOK()) {
        this.apiLookupPNR(this.reservation.pnr);
        /*this.interval = setInterval(() => {
          console.log(`${this.boarginPassesInfo.currentNum }/${this.boarginPassesInfo.total}`)
          if (this.boarginPassesInfo.currentNum < this.boarginPassesInfo.total){
            this.boarginPassesInfo.currentNum++;
          }
          else {
            setTimeout(()=> {
              this.apiLookupPNR(this.reservation.pnr);

            }, 5000)

          }
        }, 5000 );*/
      }
    }
    else {
      this.apiLookupPNR(this.reservation.pnr);
    }
  }

  /*get weatherInfo(): InfoWeatherInt {
    const data = this.dataBoardingPass;
    const arrivalTime = this._globalService?.selectedTrip?.arrivalTime
    let min;
    let max;
    let unit
    const weather = this.getIconWeather(data, "arrivalTime");
    console.log("[weather]", weather)
    unit = data.weatherInfo.unit
    min = `${data.weatherInfo.minTemp} °${unit}`;
    max = `${data.weatherInfo.maxTemp} °${unit}`;
    return {
      weather,
      text: `${min} - ${max}`
    }
  }*/

  get hasBagsCarryon(){
    const existsBags = this.passengerSelected.find(x=> x.bagStackCarryon.find(bag=> bag.selected));
    return existsBags && this.fareFamily === FARES_FAMILY.BASIC ? true: false;
  }

  successLookUpPnr(lookUp: Reservation[]) {
    this._passengerService.updateSelectionsPassenger(lookUp);
    this.reservation = this._globalService.getReservation();
    this._apiService.updateCartInfo(this.reservation, this.passengerSelected).subscribe({
      next: response => {
      },
      error: (error: ErrorInt) => {
        this.message.error({ error: (error) }, error.code, error.msg, messageParamsGeneric ).finally(() => {})
      }
    });
  }

  //#endregion Functions internals

  //#region Apis

  apiLookupPNR(pnr) {
    const suscribeMember = this._apiService.lookupPNR(pnr).subscribe({
      next: (response) => {
        this.successLookUpPnr(response);
      },
      error: (error: ErrorInt) => {
        if (error?.error?.code == CodesError.RESERVATION_PNR_NOT_FOUND) {
          this.message.error({ error: error },error?.error?.code,'',{})
        } else {
          this.message.error({ typesError: TypesErrors.RESERVATION_NOT_FOUND }, error.code, TypesErrors.RESERVATION_NOT_FOUND, messageParamsGeneric ).finally(() => {})
          // this._messages.errorMessage({ typesError: TypesErrors.RESERVATION_NOT_FOUND });
        }
      },
      complete: () => {
        const reservation = this._globalService.getReservation();
        const flightSmary = reservation?.flightSummary;

        this.showPrintingBoardingPasess = false;
        if((this.boarginPassesInfo?.total < this.passengerSelected?.length) && !flightSmary.isDomestic) {
          this.message.error({typesError: TypesErrors.GENERIC_ERROR}, '201013',
            'PASSENGERS WITH TIMATIC STATUS NOT OK TO BOARD',
            messageParamsTematic).finally(() => {
              console.log("Entro redireccion a home")
             setTimeout(() => {
               this._router.navigate(['/home'])
             }, 1);
          })
        }
          setTimeout(() => {
            this.showFooter = true
          }, 1500);

      },
    });
    this.subs.push(suscribeMember);
  }
  //#endregion Apis

  //#region Events
  goToHomeError() {
    setTimeout(() => {
      this.message.closeError();
      this._router.navigate(['/home']);
    }, 5000);
  }
  onBack() {
    this._router.navigate(['/menuPassengerSelection']);
  }

  onSeat() {
    this._router.navigate(['/seat']);
  }

  onBags() {
    if (validateLimitBag(this._passengerService.getPassengerSelection())) {
      this.message.error({
      },'',TypesErrors.LIMIT_BAGS, {
        showButton: true,
        buttonCopy: 'accept',
        showIconImage: false,
        colorFontButton: 'white-font',
        backGroundButton:'search-bg',
        sizeModal: 'lg',
        fontWeightTitleError : '600',
        image: '../../../../../assets/images/bags/limitBags.svg',
      })
        .finally(() =>{
          this._router.navigate(['/']);
        });

      return
    }
    const url = this._globalService.hasPremierBags() ? "/review-bags/bagsPremier" : "/review-bags/bagSelection";
    this._router.navigate([url]);
  }

  onFinalize() {
    this._router.navigate(['/home']);
  }
  //#endregion Events

  //#region Printer Events
  printBoardinPasses() {
    const sub = this.ATBDevice.listen().subscribe({
      next: (res) => {
        this.numBoardingPassPrint = res.value.total;
        if (res.message === "ticketPrinted") {
          const printEventGA4Int: PrintEventGA4Int = {
            num_boarding_pass_print: res.value.current,
            funnel_name: "KOS",
            sub_funnel_name: 'printing_boardingpass'
          }
          this._ga4Service.sendPrintingBPEvent(printEventGA4Int);
          this.boarginPassesInfo.currentNum = res.value.current;
        }
      },
      error: error => { },
      complete: () => {
        console.log("[end printing]")
        setTimeout(() => {
          if(this.interval) {
            clearInterval(this.interval);
            this.interval = null;
          }
          setTimeout(()=> {
            const printEventGA4Int: PrintEventGA4Int = {
              num_boarding_pass_print: this.numBoardingPassPrint,
              funnel_name: "KOS",
              sub_funnel_name: 'successful_printing_boardingpass'
            }
            this._ga4Service.sendPrintingBPEvent(printEventGA4Int);
            this.apiLookupPNR(this.reservation.pnr);
          });
        },0 );
      }
    })
    this.subs.push(sub)

  }
  onErrorImage(event, element: HTMLImageElement) {
    element.style.display = 'none'
  }

  get nameImage() {
    const arrival = Airports.findAriportByCode(this.flightSummary.arrivalAirport);
    if (arrival){
      return arrival.code; /* + '_large' */
    }
    return '';
  }

  getValueAvailabilityBagTag(){
    return this.valueDisabledBagTag = scheduleChange(this.flightSummary, this._admin.admin.Location);
  }
  //#endregion Printer Events

}

