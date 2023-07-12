import {AncillaryInt} from "@interfaces/*";

export class Ancillaries {
  meta = {
    class: "BookedTravelerAncillaryCollection"
  };
  _collection = [];
  constructor(ancillaries: AncillaryInt[]) {
    /*if (ancillaries && ancillaries.length > 0) {
      for (var index = 0; index < ancillaries.length; index++) {
        var ancillary = ancillaries[index];
        // Determine Type & get it's builder
        var ancillaryBuilder = getAncillaryBuilder(ancillary);
        var builtAncillary = null;
        if (ancillaryBuilder != null) {
          builtAncillary = ancillaryBuilder.buildFromApi(ancillary);
        } else {
          // check if payment is due, if not then don't keep
          if (ancillary.ancillary == null || ancillary.ancillary.currency == null || ancillary.ancillary.currency.total == null || ancillary.ancillary.currency.total == 0) {
            continue;
          }
          builtAncillary = ancillary;
          builtAncillary.getId = function () {
            return this.type;
          }
        }
        this.addAncillary(builtAncillary);
      }
    }*/
  }
  private getAncillaryBuilder(ancillary) {
    /*for (var index = 0; index < ancillaryBuilders.length; index++) {
      var ancillaryBuilder = ancillaryBuilders[index];
      if (ancillaryBuilder.accepts(ancillary)) {
        return ancillaryBuilder;
      }
    }*/
    return null;
  }
}
