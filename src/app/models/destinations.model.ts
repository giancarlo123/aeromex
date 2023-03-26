import { BannerImageInt, DestinationsInt } from "../interfaces";

export class Destinations {
    static destinations: DestinationModel[] = [];
    static findDestination(d: string): DestinationModel {
        if(this.getDestinations().length === 0){
            return new DestinationModel();
        }
        const found: DestinationModel =  this.getDestinations().find(
            (res: DestinationModel) =>  {
                return res.destinationAirports === d
            })!;
        return found;


    }

    static setDestinations(destinations: DestinationModel[]) {
        this.destinations = destinations;
    }

    static getDestinations(): DestinationModel[]{
        return this.destinations;
    }
}

export class DestinationModel implements DestinationsInt {
    id: string = "";
    media: string = "";
    destinationAirports: string = "";
    secondaryImage: string = "";
    locationKey: string = "";
    color: string = "";
    cityCode: string = "";
    urlAlias: string = "";
    bannerImageDesk: BannerImageInt;
    bannerImageMobile: BannerImageInt;
    constructor (
        destination?: DestinationsInt
    ) {
        if ( destination ) {
            this.id = destination.id;
            this.media = destination.media;
            this.destinationAirports = destination.destinationAirports;
            this.secondaryImage = destination.secondaryImage;
            this.locationKey = destination.locationKey;
            this.color = destination.color;
            this.cityCode = destination.cityCode;
            this.urlAlias = destination.urlAlias;
            this.bannerImageDesk = destination.bannerImageDesk;
            this.bannerImageMobile = destination.bannerImageMobile;
        }
    }

}
