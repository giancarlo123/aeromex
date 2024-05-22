
export class IropsMapper {

  static flights(detailFlight) {
    return detailFlight._collection[0]._collection.map((flight) => {
      return { ...flight, selected: false }
    });
  }
}