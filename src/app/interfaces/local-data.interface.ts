export interface LoyaltyProgramsInt {
    id: string;
    name: string;
    pattern: string;
    patternError: string;
    max: number;
    allowAlpha: boolean
}

export interface CountriesInt {
  en_US: string,
  ja_JP: string,
  kr_KR: string,
  zh_CN: string,
  du_NL: string,
  pt_PT: string,
  fr_FR: string,
  es_MX: string,
  searchCriteria: Array<string>,
  countryCode: string,
  country3: string,
  country: string
}

export interface VisaTypeInt {
  id: string,
  es_MX: string,
  fr_FR: string,
  pt_PT: string,
  du_NL: string,
  zh_CN: string,
  ja_JP: string,
  en_US: string,
  kr_KR: string
}

export interface TimaticTypeInt {
  id: string,
  es_MX: string,
  fr_FR: string,
  pt_PT: string,
  du_NL: string,
  zh_CN: string,
  ja_JP: string,
  en_US: string,
  kr_KR: string
}

export interface SelectModalData {
  title: string;
  subtitle: string;
  notice: string;
  list: Array<CountriesInt | any>
}

export interface SelectModalDataRelation {
  title: string;
  subtitle: string;
  notice: string;
  list: Array<RelationShipTypeInt | any>
}


export interface RelationShipTypeInt {
  id: string,
  es_MX: string,
  fr_FR: string,
  pt_PT: string,
  du_NL: string,
  zh_CN: string,
  ja_JP: string,
  en_US: string,
  kr_KR: string,
  relation:string
}

export interface AnswerHavanaTypeInt {
  id: string,
  es_MX: string,
  fr_FR: string,
  pt_PT: string,
  du_NL: string,
  zh_CN: string,
  ja_JP: string,
  en_US: string,
  kr_KR: string
}
