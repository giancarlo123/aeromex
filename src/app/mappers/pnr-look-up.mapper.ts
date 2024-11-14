import { PAX_TYPE } from "@app/enums";
import {
  BoardingPassInt, BoardingPassResponseInt,
  BookedLegInt,
  BookedTravelerCollectionInt, DailyForecastsInt, InfoWeatherInt,
  PNRCollectionInt,
  PNRLookupInt, WeatherDataInt,
  ErrorInt
} from "@app/interfaces";
import { CartPNRUpdate } from "@app/models/cart/cart-pnr-update.model";
import { Segment } from "@app/models/cart/segment.model";
import { Infant } from "@app/models/infant.model";
import { Passenger } from "@app/models/passenger.model";
import { Reservation } from "@app/models/reservation.model";
import {environment} from "@env/environment";
import {isNight} from "@app/utils";

export class PnrLookUpMapper {

  private static reservations: Reservation[];

  constructor() { }

  static pnrBuild(pnrLookUp: PNRCollectionInt,location: string) {
    console.log("[pnrLookUp]", pnrLookUp);
    this.reservations = [];
    let reservation: Reservation;
    if (pnrLookUp) {
      let carts = pnrLookUp.carts;
      let legs = pnrLookUp.legs;
      let kioskLocation = location//dataStore.getLocation();

      if (carts._collection.length > 0) {
        carts._collection.forEach(cart => {
          const bookedLeg = legs._collection.find(x => x.segments.legCode == cart.legCode);
          if (bookedLeg) {
            reservation = new Reservation({pnrCode: pnrLookUp.pnr, cart, leg: bookedLeg, kioskLocation});
            reservation.autoCheckin = pnrLookUp.autoCheckin;
            reservation.flightItineraryType = pnrLookUp.flightItineraryType;
            reservation.tsaRequired = pnrLookUp.tsaRequired
            if (pnrLookUp.corporateRecognition) {
              reservation.corporateRecognition = pnrLookUp.corporateRecognition;
              if (pnrLookUp.corporateRecognition && pnrLookUp.corporateRecognition.logo) {
                pnrLookUp.corporateRecognition.companyLogo =  `${environment.cmsUrl}/sites/default/files/${pnrLookUp.corporateRecognition.spid}.png`
              }
            }

            reservation.segments = this.buildFlightSegments(cart, bookedLeg);
            reservation.passengers = this.buildPassengers(cart);
            //
            reservation.showGender =  reservation.passengers.filter(p => p.isSelectedToCheckin && (p.gender == null || p.gender == "")).length > 0;
            reservation.apiCart = new CartPNRUpdate({ reservation, apiCart: cart });
            reservation.isStandByBooking = this.isStandByBooking(reservation);
            this.reservations.push(reservation)
            /*
            passengerAnalysis(reservation);
            pnr.push(reservation);
            isSkyPriority(reservation);
            addDocsRequired(reservation);
            */
          }
        });
      } else {
        // if no cart available
        const leg = legs._collection[0];
        let cart: any = {
          legCode: leg.segments.legCode,
          _meta: {
            cartId: ''
          },
        };
        reservation = new Reservation({pnrCode: pnrLookUp.pnr, cart, leg, kioskLocation});
        reservation.passengers = [];//[{ ineligibleReasons: [] }];
        reservation.segments = this.buildFlightSegments(cart, leg);
        reservation.tsaRequired = pnrLookUp.tsaRequired
        reservation.flightItineraryType = pnrLookUp.flightItineraryType;
        if (pnrLookUp.corporateRecognition) {
          reservation.corporateRecognition = pnrLookUp.corporateRecognition;
          if (pnrLookUp.corporateRecognition && pnrLookUp.corporateRecognition.logo) {
            pnrLookUp.corporateRecognition.companyLogo =  `${environment.cmsUrl}/sites/default/files/${pnrLookUp.corporateRecognition.spid}.png`
          }
        }
        this.reservations.push(reservation);
      }

      /*
      if (collection[0].overBooking) {
        for (let pnrIndex = 0; pnrIndex < pnr.length; pnrIndex++) {
          let pnrItem = pnr[pnrIndex];
          pnrItem.overBooking = collection[0].overBooking;
        }
      }

      let analyticDataSuccess = {};
      analyticDataSuccess[analytics.LOOKUP_METHOD] = analytics.LOOKUP_BY_PNR;
      analyticDataSuccess[analytics.SEARCH_STATUS] = analytics.SEARCH_SUCCESS;
      analytics.pushEvent(analytics.FIND_RESERVATION, analyticDataSuccess);
      deferred.resolve(pnr);*/

    }
    if (this.reservations.length === 0) {
      throw pnrLookUp;
      throw {
        _meta: {
          class: "Incident"
        },
        code: "206003",
        actionable: "CONTINUE",
        msg: "code: 046 message: Record locator not found , RECORD_LOCATOR NOT FOUND",
        uuid: "80496975-82c8-43fb-9c18-bfa111d36cd8",
        extraInfo: {
          extra: "HTTP code: 400",
          debugging_stuff_here: "checkin-api-v1-7f88bcb755-lsgf2 com.am.checkin.web.v2.services.SearchReservationService.searchByAgencyRecordlocator(SearchReservationService.java:237)"
        }
      }
    }
    return this.reservations;
  }

  private static buildFlightSegments(cart: BookedTravelerCollectionInt, leg: BookedLegInt) {
    let segments: Segment[] = [];
    leg.segments?._collection?.forEach(segment => {
      const newSegmet = new Segment({cart, segment:segment.segment});

      newSegmet.iropEligibility ??= this.valideElegibility(leg?.iropEligibility);
      segments.push(newSegmet);
    })
    return segments;
  }
  private static valideElegibility(iropEligibility) {
    if (iropEligibility) {
      iropEligibility.isEligibility = environment.isCert && !environment.production ?
      true : iropEligibility.isEligibility;
    }
    return iropEligibility;
  }

  private static buildPassengers(cart:BookedTravelerCollectionInt) {
    let passengers: Passenger[] = [];
    let travelerInfo = cart.travelerInfo;
    if (travelerInfo && travelerInfo._collection && travelerInfo._collection.length > 0) {
      for (let passIndex = 0; passIndex < travelerInfo._collection.length; passIndex++) {
        let passengerInfo = travelerInfo._collection[passIndex];
        passengerInfo.legCode = cart.legCode;
        let passenger  = new Passenger(passengerInfo);
        passengers.push(passenger);
        if(passengerInfo.infant?.paxType == PAX_TYPE.INFANT){
          let infant  = new Infant(passengerInfo.infant,passenger);
          passengers.push(infant);
        }
      }
    }
    return passengers;
  }

  private static isStandByBooking(reservation) {
    let passengers = reservation.passengers;
    // find if any of the passenger is of type E
    for (let index = 0; index < passengers.length; index++) {
      let passenger = passengers[index];
      if (passenger.passengerType === 'E') {
        //Show Standby notice
        return true;
      }
    }
    return false;
  }

  static mapBoardinPass(data: BoardingPassInt): {pectab: string, value: Array<string>, weatherInfo: WeatherDataInt} {
    let weatherInfo = undefined;
    if(data.dailyForecasts){
      weatherInfo = {
        unit: data.dailyForecasts.Temperature?.Maximum?.Unit,
        minTemp: data.dailyForecasts.Temperature?.Minimum?.Value,
        maxTemp: data.dailyForecasts.Temperature?.Maximum?.Value,
        dayIcon: data.dailyForecasts.Day?.Icon,
        nightIcon: data.dailyForecasts.Night?.Icon
      }
    }
    const boardinPasesInfo: {pectab: string, value: Array<string>, weatherInfo} = {
      pectab: data.pectabBoardingPassList[0].value,
      value: [],
      weatherInfo
    };

    for (const boardinPases of data._collection) {
      boardinPasesInfo.value.push(boardinPases.pectabFormat);
    }

    return boardinPasesInfo;
  }

  static mapWeatherInfo(bpInfo: BoardingPassResponseInt, segment: Segment): InfoWeatherInt{
    const arrivalTime = segment.arrivalTime
    let min;
    let max;
    let unit
    const weather = this.getIconWeather(bpInfo, arrivalTime  );
    console.log("[weather]", weather)
    unit = bpInfo?.weatherInfo.unit
    min = `${bpInfo?.weatherInfo.minTemp} °${unit}`;
    max = `${bpInfo?.weatherInfo.maxTemp} °${unit}`;
    return {
      weather,
      text: `${min} - ${max}`
    }
  }
  private  static getIconWeather( boardingPass: BoardingPassResponseInt, arrivalDate: string) {
    let icon = null
    if(boardingPass.weatherInfo) {
      const { dayIcon, nightIcon} = boardingPass.weatherInfo
      const  isNigh = isNight(arrivalDate);
      icon = `assets/images/weather/${ isNigh ? nightIcon:dayIcon  }.svg`;
    }

    return icon

  }
}


