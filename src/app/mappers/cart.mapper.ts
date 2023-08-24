import { CartRequestPNRInt } from "@app/interfaces/cart.interface";

export class CartMapper {
  
  constructor() { }

  static cartPnrUpdate(cartId: string, request: CartRequestPNRInt): CartRequestPNRInt {
    if (request?._warnings._collection != null) {
      if (request._warnings._collection.length > 0) {
        // TODO: Validar los warnings para mapearlos correctamente
        if (request._warnings._collection[0].actionable != "CONTINUE") {
          return request;
        } else {
          console.log('Error ', request._warnings._collection[0].msg);
        }
      }
    }

    return request as CartRequestPNRInt;
  }
}