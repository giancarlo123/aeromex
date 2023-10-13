import { KioskProfileInt } from "@app/interfaces";

export class ProfileMapper {
  constructor() { }

  static getProfile(res: KioskProfileInt ): KioskProfileInt {
    if (!res || (!res.id || res.maletas25KG === null || res._collection.length <= 0)) {
      return {} as KioskProfileInt;
    }

    return res;
  }
}