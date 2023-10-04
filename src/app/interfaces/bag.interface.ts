import { BagsWeight, StatusBag } from "@app/enums";
import { AncillaryInt } from "./api-response.interface";

export interface BagStackInt {
  bagWeight?: BagsWeight;
  legCode: string;
  weight?: string;
}

export interface BagPassangerInt extends AncillaryInt {
  idBag: string;
  bagWeight: BagsWeight;
  paid: boolean;
  redeemedApplied?: boolean;
  statusBag: StatusBag;
}
