import { Meta } from "./api-response.interface";
import {Optional} from "@angular/core";

export interface ExtraInfoInt {
        extra: string;
        debugging_stuff_here: string;
}

export interface IncidentInt {
    code?: string;
    actionable?: string;
    msg?: string;
    extraInfo?: ExtraInfoInt;
    uuid?: string;
}

export interface ErrorInt extends IncidentInt {
  error ?: IncidentInt;
  statusText?: string;
  message?: string;
  msg?: string;
  status?: string;
  code?: string;
  uuid?: string;
}


export interface KioskProfileInt {
    _collection: ItemKioskProfileInt[];
    _meta?: Meta;
    id?: string;
    maletas25KG?: boolean;
}

export interface ItemKioskProfileInt {
    name: string;
    value: boolean;
}

type BackgroundClassButton = "search-bg" | "danger-bg" | "warning-bg";
type FontColorClassButton = "white-font" | "dark-font" | "blue-font";
type SizeModal = "lg" | "sd" | "xl"| "sm" | "m" | "lg900";
export interface OptsErrorModal {
    backgroundColorModal?: string;
    showButton?: boolean;
    buttonCopy?: string;
    showIconImage?: boolean;
    urlIconImage?: string;
    colorFontButton?: FontColorClassButton;
    backGroundButton?: BackgroundClassButton;
    sizeModal?: SizeModal;
    fontWeightTitleError? : string;
    image?: string
    showCancelButton?: boolean,
    cancelButtonText?: string,
}
export interface ContentHeaderErrorProps {
    header1: string;
    header2: string;
    header3: string;
    header4: string;
    code: string;
    messageLong: string;
}
