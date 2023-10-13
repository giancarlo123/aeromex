import { ItemKioskProfileInt, KioskProfileInt } from "@interfaces/";

export class KioskProfileModel implements KioskProfileInt {
    id: string;
    _collection: ItemKioskProfileInt[];

    constructor (profile: KioskProfileInt | null = null) {
        if (profile) {
            this.id = profile.id;
            this._collection = profile._collection;
        }
        else {
            this.id = '';
            this._collection = [];
        }
    }
}



