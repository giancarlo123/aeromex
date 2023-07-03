export class BookedTravelerCollection {
  _meta = {
    class: "BookedTravelerCollection"
  };
  _collection = []

  constructor(bookedTravelerCollection: any[]) {
    if (bookedTravelerCollection?.length > 0) {
      /*for (var index = 0; index < bookedTravelerCollection._collection.length; index++) {
        var bookedTraveler = BookedTraveler.build(bookedTravelerCollection._collection[index]);
        this.addBookedTraveler(bookedTraveler);
      }*/
      bookedTravelerCollection.forEach((passenger) => {
        var bookedTraveler = BookedTraveler.build(passenger);
        this.addBookedTraveler(bookedTraveler);
      });
    }
  }

  addBookedTraveler(bookedTraveler) {
    // check if the passenger is already added
    var matchingBookedTraveler = this.findBookedTraveler(bookedTraveler);
    if (matchingBookedTraveler == null) {
      this._collection.push(bookedTraveler);
    } else {
      matchingBookedTraveler.merge(bookedTraveler);
    }
  }
  findBookedTraveler(passenger) {
    return  this._collection.find(bookedTraveler => bookedTraveler.id === passenger.id)
  }
  clearPremiereUpgrade () {
    for (var index = 0; index < this._collection.length; index++) {
      var bookedTraveler = this._collection[index];
      bookedTraveler.clearPremiereUpgrade();
    }
  }

  clearSeats () {
    for (var index = 0; index < this._collection.length; index++) {
      var bookedTraveler = this._collection[index];
      bookedTraveler.clearSeats();
    }
    this._collection.forEach(bookedTraveler => bookedTraveler.clearSeats())
  }
  validate () {
    return this._collection.length > 0;
  }
  clearEmpty () {
    this._collection.forEach(bookedTraveler => bookedTraveler.clearEmpty())
  }
  getSeatBalance () {
    var total = 0;
    for (const bookedTraveler of this._collection) {
      total += bookedTraveler.getSeatBalance();
    }
    return total;
  }
}



class BookedTraveler {
  static build(passenger) {}
}
