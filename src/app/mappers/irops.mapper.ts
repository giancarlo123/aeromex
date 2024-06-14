
export class IropsMapper {

  static flights(detailFlight) {
    if (!detailFlight || !detailFlight._collection || !detailFlight._collection[0] || !detailFlight._collection[0]._collection) {
      return [];
    }
  
    return detailFlight?._collection[0]?._collection.map((flight) => {
      return { ...flight, selected: false }
    });
  }


  static mapSelectedRequest(flightSelect){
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
}
