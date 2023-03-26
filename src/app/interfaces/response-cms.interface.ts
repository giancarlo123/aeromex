export interface ResponseCMSInt {
    translations: Array<TranslationsInt>
}

export interface TranslationsInt {
    translation: TranslationInt;
}

export interface TranslationInt {
    code: string;
    copy: string;
}

