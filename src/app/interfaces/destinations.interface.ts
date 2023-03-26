export interface DestinationsInt {
    id: string;
    media: string;
    destinationAirports: string;
    secondaryImage: string;
    locationKey: string;
    color: string;
    cityCode: string;
    urlAlias: string;
    bannerImageDesk: BannerImageInt;
    bannerImageMobile: BannerImageInt;
}

export interface BannerImageInt {
    src: string;
    alt: string;
}