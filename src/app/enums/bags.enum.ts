export enum WeightUnit {
  LB = 'LB',
  KG = 'KG',
}

export enum BagsWeight {
  _20KG = 1,
  _25KG = 2,
  _32KG = 3,
}

export enum BagsWeightCode {
  "20KG" = "0LX,0JH,0LL,02T,XB5,XB6,XB7",
  "25KG" = "0IA,0CD,0CE,0CF,0CG,0CH,0CI"
}

export enum BagsWeightForWeight {
  "20KG" = "20",
  "25KG" = "25",
  "32KG" = "32"
}

export enum StatusBag{
  NONE = "NONE",
  INCLUDE = "include",
  REDEEMED = "redeemed",
  REDEEMED_APPLIED = "redeemedApplied",
  PAID = "paid",
  TO_PAY = "toPay"
}
