
export class IropsMapper {

  static flights(detailFlight) {
    return detailFlight._collection[0]._collection.map((flight) => {
      return { ...flight, selected: false }
    });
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
}
