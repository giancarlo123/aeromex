
export class IropsMapper {

  static flights(detailFlight, fareType) {
    if (!detailFlight || !detailFlight._collection || !detailFlight._collection[0] || !detailFlight._collection[0]._collection) {
      return [];
    }
  
    return detailFlight?._collection[0]?._collection
    .filter((flight) => {
      return this.flightsWithOutCost(flight, fareType);
    })
    .map((flight) => {
      return { ...flight, selected: false }
    });
  }

  static flightsWithOutCost(flight, fareType) {
      let isValid = false;

      const faresCollection = flight?.fares?._collection;

      if (faresCollection.length > 0) {
        const findFare = faresCollection.find((fare) => fare.fareType == fareType);

        if (findFare) {
          isValid = findFare.estimate.currency.total == 0 && (findFare.changeFeeWaived || findFare.priceDifferenceWaived);
        }
      }
      
      return isValid;
  }


  static mapSelectedRequest(flightSelect) {
    const body = {
      fareChoices: {
        "_meta": {
          "class": "FareChoiceCollection"
        },
        "_collection": [
          {
            "_meta": {
              "class": "FareChoice"
            },
            "segments": {
              "legType": flightSelect.legType,
              "totalFlightTimeInMinutes": flightSelect.totalFlightTimeInMinutes,
              "legCode": flightSelect.legCode,
              "transferSegments": flightSelect.transferSegments,
              "selected": flightSelect.selected,
              "travelersCode": flightSelect.travelersCode,
              "typeFlightMarket": flightSelect.typeFlightMarket,
              "_collection": flightSelect?._collection
            },
            "legFare": flightSelect.fares._collection[0]

          }
        ],
      },
      "legType": flightSelect.segments.legType,
      "totalFlightTimeInMinutes": flightSelect.segments.totalFlightTimeInMinutes,
      "legCode": flightSelect.segments.legCode,
      "transferSegments": flightSelect.segments.transferSegments,
      "selected": flightSelect.segments.selected,
      "travelersCode": flightSelect.travelersCode,
      "typeFlightMarket": flightSelect.typeFlightMarket
    }
    return body
  }


  static mapperResponsePurchase(body,pnr) {
    let response = {
      "_meta": {
        "class": "PurchaseOrder"
      },
      "cartId": pnr.cartId,
      paymentEnabled: 'true',
      "fingerprintSessionId": "aeromexicomivnkmggzw",
      "refund": true,
      "retryCount": 0,
      "3DSRedirectURL": `$https://int.aeromexico.io/es-mx/3ds-reroute?cart=${pnr.cartId}&itinerary=${pnr.cityPairDates}&travelers=${pnr.travelers}&3ds-success=true`,
      "operation": "EXCHANGE",
      "fareChoices":body
    }
    return response
  }

  static mapRespIropsMicro(res) {
    return res;
  }

  static requestIropsMicro(lookUp) {
    let elements = []
    for(let reservation of lookUp) {
      elements.push(reservation.flightSummary.segments._collection.map(segment => {
        console.log('segment MapperIrops ', segment);

        return {
          airlineCode: segment.segment.marketingCarrier,
          flight: segment.segment.marketingFlightCode,
          departureDate: segment.segment.departureDateTime.substr(0, 10),
          fareFamily: segment.segment.fareFamily,
          timeZoneId: segment.segment.timeZoneId,
          origin: segment.segment.departureAirport,
          destination: segment.segment.arrivalAirport,
        };
      }));
    }
    
    return elements.flat()
  }
}
