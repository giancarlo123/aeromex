import { Injectable } from '@angular/core';
import { CART_ITEM_ID }  from '../../app/enums/cart.enum';
import { SeatInfo } from '@interfaces/';
import { Observable, forkJoin } from 'rxjs';

@Injectable({
  providedIn: 'root'
})

export class CartService {

  FREE_BAGS: string = "freeBags";
  EXCESS_BAGS: string = "extraBags";
  EXCESS_BAGS20: string = "extraBags20";
  ADMIN_FEE: string = "adminFee";
  AM_PLUS_SEATS = 'amPlusSeats';
  AM_PREFERRED_SEATS: string = 'amPreferredSeats';
  FIRST_CLASS_SEATS: string = 'firstClassSeats';
  COACH_SEATS: string = 'coachSeats';
  SEATS: string = 'seat';
  SEAT_SELECTION_FEE: string = 'seatSelectionFee';
  CARRY_ON: string = 'CARRY_ON';
  PREMIERE_SEAT_UPGRADE = CART_ITEM_ID.PREMIERE_SEAT_UPGRADE;
  EXTRA_WEIGHT = CART_ITEM_ID.EXTRA_WEIGHT;
  total: number = 0;
  unpaidItemsAdded: boolean = false;
  cart: SeatInfo[] = [];

  constructor() { }

   addItem(id: string, typeId: string, cost: number, tax: number, count: number, revertData: any): void { //revisar si puedo crear una interface para revertData
    let item: any = {};
    item.cost = cost;
    item.tax = tax;
    item.id = id;
    item.typeId = typeId;
    item.count = count;
    if (revertData != null)
    item.revertData = revertData;
    this.cart.push(item);
    this.updateFooterCart();
}

 removeItem(id: string, typeId: string) {
    for (let index = 0; index < this.cart.length; index++) {
        let item = this.cart[index];
        if (item.id == id && item.typeId == typeId) {
            this.cart.splice(index, 1);
            break;
        }
    }
    this.updateFooterCart();
}

 clearItem(typeId: string, skipUpdates: boolean): Observable<any> {
    let promises = [];
    let newCart = [];
    for (let index = 0; index < this.cart.length; index++) {
        let item = this.cart[index];
        if (item.typeId == typeId) {
            if (!skipUpdates) {
                const promise = this.updatesForRemoval(item, newCart);
                promises.push(promise);
            }
        } else {
            newCart.push(item);
        }
    }
    this.cart = newCart;
    this.updateFooterCart();
    return forkJoin([promises]);
}

 clearCart() {
    this.cart = [];
    this.unpaidItemsAdded = false;
    this.total = 0;
    this.updateFooterCart();
}

getCartTotal(excludingTypes: any) {
    let total = this.total;
    if (excludingTypes != null) {
        for (let index = 0; index < this.cart.length; index++) {
            var item = this.cart[index];
            if (excludingTypes.indexOf(item.typeId) != -1) {
                total -= item.cost;
            }
        }
    }
    return total;
}

// Revisar si se utilizan
//  getBase() {
//     return this.base;
// }


//  getTax() {
//     return this.tax;
// }

 getItems(typeId: string) {
    if (typeId == null) {
        return null;
    }
    let items = [];
    for (let index = 0; index < this.cart.length; index++) {
        let item = this.cart[index];
        if (item.typeId == typeId) {
            items.push(item);
        }
    }
    return items;
}


 getGroupedItemTypes() {
    const itemTypes = this.initItemTypes();
    let nonEmptyItemType = [];
    for (let index = 0; index < this.cart.length; index++) {
        let item = this.cart[index];
        let itemType = this.getType(item.typeId, itemTypes);
        if (itemType != null) {
            if (itemType.typeId != 'coachSeats') {
                itemType.count += item.count;
                itemType.amount += item.cost;
            }
        } else {
            // if not a predefined item type add as is
            nonEmptyItemType.push({
                typeId: item.typeId,
                name: item.typeId,
                count: item.count,
                amount: item.cost
            });
        }
    }
    for (let index = 0; index < itemTypes.length; index++) {
        const itemType = itemTypes[index];
        if (itemType.amount > 0 || itemType.count > 0)
            nonEmptyItemType.push(itemType);
    }
    return nonEmptyItemType;
}

 getType(typeId, itemTypes) { // investigar de que tipo puede ser itemTypes y
    for (let index = 0; index < itemTypes.length; index++) {
        const itemType = itemTypes[index];
        if (itemType.typeId == typeId)
            return itemType;// checar que regresa aqui
    }
    return null;
}

 initItemTypes() {
    let itemTypes = [];
    itemTypes.push({
        typeId: CART_ITEM_ID.FREE_BAGS,
        name: 'Free Baggage',
        count: 0,
        amount: 0
    });

    itemTypes.push({
        typeId: CART_ITEM_ID.EXTRA_BAGS,
        name: 'Baggage',
        count: 0,
        amount: 0
    });

    itemTypes.push({
        typeId: CART_ITEM_ID.EXTRA_BAGS20,
        name: 'Baggage20KG',
        count: 0,
        amount: 0
    });

    // itemTypes.push({
    //     typeId: CART_ITEM_ID.ADMIN_FEE,
    //     name: 'Admin Fee(s)',
    //     count: 0,
    //     amount: 0
    // });

    itemTypes.push({
        typeId: CART_ITEM_ID.AM_PLUS_SEATS,
        name: 'AM Plus Seats',
        count: 0,
        amount: 0
    });

    itemTypes.push({
        typeId: CART_ITEM_ID.AM_PREFERRED_SEATS,
        name: 'AM Preferred Seats',
        count: 0,
        amount: 0
    });

    itemTypes.push({
        typeId: CART_ITEM_ID.FIRST_CLASS_SEATS,
        name: 'First Class Seats',
        count: 0,
        amount: 0
    });

    itemTypes.push({
        typeId: CART_ITEM_ID.COACH_SEATS,
        name: 'Coach Seats',
        count: 0,
        amount: 0
    });

    itemTypes.push({
        typeId: CART_ITEM_ID.SEAT,
        name: 'Seats',
        count: 0,
        amount: 0
    });

    itemTypes.push({
        typeId: CART_ITEM_ID.PREMIERE_SEAT_UPGRADE,
        name: 'Seat Upgrades',
        count: 0,
        amount: 0
    });

    itemTypes.push({
        typeId: CART_ITEM_ID.EXTRA_WEIGHT,
        name: 'Extra Weight',
        count: 0,
        amount: 0
    });

    itemTypes.push({
        typeId: CART_ITEM_ID.SEAT_SELECTION_FEE,
        name: 'Seat Selection Fee',
        count: 0,
        amount: 0
    });

    itemTypes.push({
        typeId: CART_ITEM_ID.CARRY_ON,
        name: 'Carry on',
        count: 0,
        amount: 0
    });

    return itemTypes;
}

 convertSectionCodeToCartId(sectionCode, cost) {
    switch (sectionCode) {
        case 1:
            return 'firstClassSeats';
        case 2:
            return 'amPlusSeats';
        case 3:
            if (cost == 0) // preferred section without cost is middle seats, they should be colored as coach
                return 'coachSeats';
            return 'amPreferredSeats';
        case 4:
            if (cost > 0) // preferred section without cost is middle seats, they should be colored as coach
                return 'amPreferredSeats';
            return 'coachSeats';
        case 'seatSelectionFee':
            return 'seatSelectionFee';
        default:
            return 'seat';
    }
}

 updatesForRemoval(item, newCart) {
    switch (item.typeId) {
        default:
            revertFailure();
            throw "editCart.unableToRemove";
            return null;
    }

    function revertFailure() {
        // since the server call failed we need to leave the item on the cart
        newCart.push(item);
    }
}

 updateFooterCart() {
    // $rootScope.cartTotal = getCartTotal();
    // $rootScope.showCart = $rootScope.cartTotal > 0;
    // $rootScope.currency = dataStore.getCurrencyCode();  // Checar esa variable $rootScope
}

 makeSeatCartItemId(passengerId, segmentIndex) {
    return passengerId + '-' + segmentIndex;
}


 setUnpaidItemsAdded(unpaidItemsAdded) {
    this.unpaidItemsAdded = unpaidItemsAdded;
}

 getUnpaidItemsAdded() {
    return this.unpaidItemsAdded;
}

//  doSeatBalanceAnalytics() {
//     var analyticsData = {};
//     var seatBalance = getSeatBalance();
//     if (seatBalance == 0) {
//         analyticsData[analytics.CURRENT_BALANCE_DESC] = analytics.SEAT_IS_PAID;
//     } else {
//         analyticsData[analytics.CURRENT_BALANCE_DESC] = analytics.SEAT_HAS_BALANCE;
//     }
//     analyticsData[analytics.BALANCE] = seatBalance;
//     analytics.pushEvent(analytics.OUTSTANDING_BALANCE, analyticsData);
// }

 getSeatBalance() {
    const items = this.getGroupedItemTypes();
    var amount = 0;
    for (var index = 0; index < items.length; index++) {
        var item = items[index];
        switch (item.typeId) {
            case 'amPlusSeats':
            case 'amPreferredSeats':
            case 'firstClassSeats':
            case 'coachSeats':
            case 'seat':
                amount = item.amount;
        }
    }
    return amount;
}

//  cartPnrUpdate(cartPnr) {
//     if (cartPnr.validate()) {
//         // make copy to not affect the obj in the reservation
//         var cartClone = angular.copy(cartPnr);
//         cartClone.clearEmpty();
//         var promise = dataService.cartPnrUpdate(cartClone);
//         promise.then(updateCart, updateCart);
//         return promise;
//     } else {
//         return $q.when();   // checar esta funcion como convertirla a observable
//     }
// }

 updateCart(response) {

  if (response == null || response.data == null) {
        return;
    }

  //Disabled the pushig of the entire shopping cart object to analygics
    //as it is not being used for anything.
    //analytics.pushEvent(analytics.CART_UPDATE, response.data);
    // const reservation = this.dataStore.getReservation();    // checar el datasote
    // const apiCart = CartPNRUpdate.build(reservation, response.data); // checar cartPNRupdate

    this.clearCart();
    this.extractTotal(response.data);
    // this.extractTravelerInfo(apiCart);
    this.updateFooterCart();
    // reservation.apiCart = apiCart;
    this.parseSeatsFromCart(response.data);
}

 extractTotal(apiCart) {
    try {
        this.total = apiCart._meta.total.currency.total;
        // vm.base = apiCart._meta.total.currency.base; //Checar esta variable
        // this.tax = apiCart._meta.total.currency.totalTax; checar esta variable
    } catch (ex) {
        // if the apiCart is missing something then the total is 0
        this.total = 0;
        // vm.base = 0; Checar esta variable
        // vm.tax = 0;Checar esta variable
    }
}

 extractTravelerInfo(apiCart) {
    if (apiCart.travelerInfo == null || apiCart.travelerInfo._collection == null) {
        return;
    }
    for (let index = 0; index < apiCart.travelerInfo._collection.length; index++) {
        const traveler = apiCart.travelerInfo._collection[index];

      // only want the cart to be updated with stuff from passengers checking in,
        // or when doing the cabin premiere upgrade flow
        // if (traveler.isSelectedToCheckin || dataStore.getPremiereUpgradeFlow() || dataStore.getOverWeightBagPaymentFlow()) {
        //     extractSegmentData(traveler);
        //     extractAncillaries(traveler);
        // } checar el servicio dataStore
    }
}

 extractSegmentData(traveler) {
    if (traveler.segmentChoices == null || traveler.segmentChoices._collection == null) {
        return;
    }
    for (let index = 0; index < traveler.segmentChoices._collection.length; index++) {
        const segmentChoice = traveler.segmentChoices._collection[index];
        this.extractSeatData(traveler, segmentChoice);
    }
}

 extractSeatData(traveler, segmentChoice) {
    if (segmentChoice.seat == null || segmentChoice.seat.currency == null || segmentChoice.seat.currency.total == null) {
        return;
    }
    var revertData = {
        segmentCode: segmentChoice.segmentCode,
        passengerId: traveler.id,
        seatId: segmentChoice.seat.code
    };

  this.addItem(
        this.makeSeatCartItemId(traveler.id, segmentChoice.segmentCode),
        this.convertSectionCodeToCartId(segmentChoice.seat.type, segmentChoice.seat.currency.total),
        segmentChoice.seat.currency.total, segmentChoice.seat.currency.totalTax, 1, revertData);
}

 extractAncillaries(traveler) {
    if (traveler.ancillaries == null || traveler.ancillaries._collection == null) {
        return;
    }
    for (let index = 0; index < traveler.ancillaries._collection.length; index++) {
        const ancillaryData = traveler.ancillaries._collection[index];
        this.extractAncillary(traveler, ancillaryData);
    }
}

extractAncillary(traveler, ancillaryData) {
    if (ancillaryData._meta == null || ancillaryData._meta.class == null) {
        return;
    }
    switch (ancillaryData._meta.class) {
        case "CabinUpgradeAncillary":
            this.extractCabinUpgradeAncillary(ancillaryData);
            return;
        case "ExtraWeightAncillary":
            this.extractExtraWeightAncillary(traveler, ancillaryData);
            return;

    }
    if (ancillaryData.ancillary == null) {
        return;
    }
    let total = 0;
    let tax = 0;
    if (ancillaryData.ancillary.currency != null && ancillaryData.ancillary.currency.total != null) {
        total = ancillaryData.ancillary.currency.total;
        tax = ancillaryData.ancillary.currency.totalTax;
    }
    // var bagsCodes20KG = dataStore.getCodeBags20KG();
    // if (bags.isBagAncillary(ancillaryData.ancillary.type)) {
    //     var cartType = vm.FREE_BAGS;
    //     if (total > 0) {
    //         cartType = bagsCodes20KG.indexOf(ancillaryData.ancillary.type) > -1 ? vm.EXCESS_BAGS20 : vm.EXCESS_BAGS;

    //     }
    //     if (ancillaryData.quantity > 0) {
    //         addItem(traveler.id, cartType, total, tax, 1);
    //     }

    // } else if (bags.isCarryOnBagAncillary(ancillaryData.ancillary.type)) {
    //     if (ancillaryData.quantity > 0) {
    //         addItem(traveler.id, vm.CARRY_ON, total, tax, 1);
    //     }
    // } else if (total > 0) {
    //     addItem(traveler.id, "Ancillary", total, tax, 1);
    // } checar el servicio dataStore
}

 extractExtraWeightAncillary(traveler, ancillaryData) {
    if (ancillaryData.ancillary == null || ancillaryData.ancillary.currency == null || ancillaryData.ancillary.currency.total == null) {
        return;
    }
    this.addItem(traveler.id, this.EXTRA_WEIGHT, ancillaryData.ancillary.currency.total, ancillaryData.ancillary.currency.totalTax, ancillaryData.quantity,'');
}

 extractCabinUpgradeAncillary(ancillaryData) {
    if (ancillaryData.currency == null || ancillaryData.currency.total == null) {
        return;
    }
    this.addItem("fakeId", this.PREMIERE_SEAT_UPGRADE, ancillaryData.currency.total, ancillaryData.currency.totalTax, 1,'');
}

 parseSeatsFromCart(apiCart) {
    if (apiCart == null || apiCart.travelerInfo == null || apiCart.travelerInfo._collection == null) {
        return null;
    }
    for (let index = 0; index < apiCart.travelerInfo._collection.length; index++) {
        const traveler = apiCart.travelerInfo._collection[index];
        if (traveler.segmentChoices == null || traveler.segmentChoices._collection == null) {
            return null;
        }
        this.parserSegmentsForSeats(traveler.id, traveler.segmentChoices._collection);
    }
}

parserSegmentsForSeats(passengerId, segmentChoices) {
    for (let index = 0; index < segmentChoices.length; index++) {
        const segmentChoice = segmentChoices[index];
        this.updateSeatInReservation(passengerId, segmentChoice);
    }
}

updateSeatInReservation(passengerId, segmentChoice) {
    if (passengerId == null || segmentChoice == null || segmentChoice.seat == null || segmentChoice.segmentCode == null) {
        return;
    }
    // const reservation = dataStore.getReservation(); checar datStore
    const passenger = this.findPassenger(passengerId);
    if (passenger == null) {
        return;
    }
    // for (var index = 0; index < reservation.segments.length; index++) {
    //     var segment = reservation.segments[index];
    //     if (segment.segmentCode == segmentChoice.segmentCode) {
    //         var seatId = util.parseSeatId(segmentChoice.seat.code);
    //         var seatMaps = dataStore.getSeatMaps();

    //         var seat = {
    //             seat: seatId,
    //             description: null,
    //             subDescription: ""
    //         };
    //         if (seatMaps != null && seatMaps.length > 0) {
    //             var map = seatMaps[index];
    //             if (map != null) {
    //                 seatSectionInfoService.setInfo(map.sectionInfo);
    //                 seatService.setInfo(map.seatMap);
    //                 seatService.setSegment(map.segment);

    //                 seat.description = seatService.getDescriptionForSeat(seatId);
    //                 seat.subDescription = seatService.getSubDescriptionForSeat(seatId);
    //             }
    //         }
    //         passenger.seats[index] = seat;
    //     } checar la inyecion de servicos
    // }
}

 findPassenger(id) {
    // var reservation = dataStore.getReservation();
    // for (var index = 0; index < reservation.passengers.length; index++) {
    //     var passenger = reservation.passengers[index];
    //     if (passenger.id == id) {
    //         return passenger;
    //     }
    // } checar el servicio dataStore
    return null;
}


addExtraWeightAncillary(totalWeight, amountOverWeight, successCallback, failureCallback) {
    // var reservation = dataStore.getReservation();
    // var currentPassenger = dataStore.getCurrentPassenger();
    // var extraWeightInfo = dataStore.getBagOverweightData();

    // var ancillary = {};
    // ancillary._meta = {
    //     class: "Ancillary"
    // };
    // ancillary.groupCode = extraWeightInfo.groupCode;
    // ancillary.type = extraWeightInfo.type;

    // var bookedTraveler = BookedTraveler.build(currentPassenger);
    // var extraWeightAncillary = ExtraWeightAncillary.build(reservation, amountOverWeight, totalWeight, currentPassenger.freeCheckedBagAllowanceWeightUnit, ancillary);
    // bookedTraveler.addAncillary(extraWeightAncillary);

    // var pnrUpdateData = CartPNRUpdate.build(reservation);
    // pnrUpdateData.addBookedTraveler(bookedTraveler);

    // cartPnrUpdate(pnrUpdateData).then(function(response) {
    //     if (successCallback) {
    //         successCallback(response);
    //     }
    // }, function(response) {
    //     if (failureCallback) {
    //         failureCallback(response);
    //     }
    // }); checar servicios
}

removeExtraWeightAncillary(successCallback, failureCallback) {
    // var reservation = dataStore.getReservation();
    // var currentPassenger = dataStore.getCurrentPassenger();
    // var extraWeightInfo = dataStore.getBagOverweightData();

    // var ancillary = {};
    // ancillary._meta = {
    //     class: "Ancillary"
    // };
    // ancillary.groupCode = extraWeightInfo.groupCode;
    // ancillary.type = extraWeightInfo.type;

    // var bookedTraveler = BookedTraveler.build(currentPassenger);
    // var extraWeightAncillary = ExtraWeightAncillary.build(reservation, 0, 0.0, currentPassenger.freeCheckedBagAllowanceWeightUnit, ancillary);
    // bookedTraveler.addAncillary(extraWeightAncillary);

    // var pnrUpdateData = CartPNRUpdate.build(reservation);
    // pnrUpdateData.addBookedTraveler(bookedTraveler);

    // cartPnrUpdate(pnrUpdateData).then(function(response) {
    //     if (successCallback) {
    //         successCallback(response);
    //     }
    // }, function(response) {
    //     if (failureCallback) {
    //         failureCallback(response);
    //     }
    // });  checar servicios

}

}


