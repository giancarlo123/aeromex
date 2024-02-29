import { Meta } from "./api-response.interface";

export interface ExtraInfoInt {
        extra: string;
        debugging_stuff_here: string;
}

export interface IncidentInt {
    code: string;
    actionable: string;
    msg: string;
    extraInfo: ExtraInfoInt;
    uuid: string;
}

export interface ErrorInt {
  error: IncidentInt;
  statusText: string;
  message: string;
  msg: string;
  status: string;
  code: string;
  uuid: string;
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

export interface OptsErrorModal {
    backgroundColorModal?: string;
    showButton?: boolean;
    buttonCopy?: string;
    showIconImage?: boolean;
    urlIconImage?: string;
    colorFontButton?: string;
    backGroundButton?: string;
    sizeModal?: string;
    fontWeightTitleError? : string;
}

export interface SubjectError {
    titleError?: string;
    messageError?: string;
}
