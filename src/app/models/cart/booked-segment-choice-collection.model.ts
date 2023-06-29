export class BookedSegmentChoiceCollection {
  _meta = {
    class: "BookedSegmentChoiceCollection"
  }
  _collection = [];
  private _instance: BookedSegmentChoiceCollection;
  constructor(segmentChoices: any) {
    if (segmentChoices?._collection.length) {
      for (var index = 0; index < segmentChoices._collection.length; index++) {
        var segmentChoice = segmentChoices._collection[index];
        var builtSegmentChoice = new SegmentChoice().buildFromApi(segmentChoice);
        if (builtSegmentChoice != null) {
          this.addSegmentChoice(builtSegmentChoice);
        }
      }
    }
  }

  addSegmentChoice (segmentChoice) {
    this.removeSegmentChoice(segmentChoice);
    this._collection.push(segmentChoice);
  }

  clearSeats () {

    this._collection.forEach(segmentChoice => segmentChoice.clearSeats())

  }

  clearSeat (segmentCode) {
    const segmentChoice = this.findSegmentChoiceById(segmentCode);
    if (segmentChoice != null) {
      segmentChoice.clearSeats();
    }
  }
   merge (bookedSegmentChoiceCollection) {
    for (const segmentChoice of bookedSegmentChoiceCollection._collection) {
      this.addSegmentChoice(segmentChoice);
    }
  }
  findSegmentChoiceById (segmentCode) {
    return this._collection.find(segmentChoice => segmentChoice.segmentCode === segmentChoice);
  }

  removeSegmentChoice (segmentChoiceToRemove) {
    for (let index = 0; index < this._collection.length; index++) {
      var segmentChoice = this._collection[index];
      if (segmentChoice.segmentCode == segmentChoiceToRemove.segmentCode) {
        this._collection.splice(index, 1);
      }
    }
  }
  getSeatBalance  () {
    let total = 0;
    for (const segmentChoice of this._collection) {
      total += segmentChoice.getSeatBalance();
    }
    return total;
  }

  isEmpty () {
    return this._collection == null || this._collection?.length === 0;
  }
}

class SegmentChoice {
  constructor() {
    return this
  }
  build(segmentChoice) {}
  buildFromApi(segmentChoice) {}
}
