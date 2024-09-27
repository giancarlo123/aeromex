// This file can be replaced during build by using the `fileReplacements` array.
// `ng build --prod` replaces `environment.ts` with `environment.prod.ts`.
// The list of file replacements can be found in `angular.json`.

export const environment = {
  production: false,
  isCert: true,

  /* KIOSK */
  cmsUrl: 'https://live-content-stage.pantheonsite.io',
  urlApi: 'https://checkin-api-am-kioskos-v1.aero-phoenix.com/checkIn',
  //urlApi: 'https://cert-am-kiosk.amlab7.com/checkIn',
  //urlApi: 'https://cert-dev-kiosk.amlab7.com/checkIn',
  /* WEB */
  urlWeb: 'https://mad.amlab7.com/',
  //urlWeb: 'https://aeromexico.com/',
  /* API WEB */
  urlApiWeb: 'https://mad.amlab7.com/api/',
  //urlApiWeb: 'https://aeromexico.com/api/',
  //apiAWS: 'https://amx-c-chkibk-de.amlab7.com/',
  apiAWS: 'https://amx-c-chkibk-pd.aeromexico.com/',
  cmsV2:  'https://mad.amlab7.com/',
  languages: {
    'es-MX': 'Español',
    'en-US': 'English',
    'fr-FR': 'Français',
    'du-NL': 'Nederlands',
    'pt-PT': 'Português',
    'ja-JP': '日本語',
    'zh-CN': '中文',
    'kr-KR': '한국어'
  },

  show24Format: true,
  isAM: true,
};
/*
 * For easier debugging in development mode, you can import the following file
 * to ignore zone related error stack frames such as `zone.run`, `zoneDelegate.invokeTask`.
 *
 * This import should be commented out in production mode because it will have a negative impact
 * on performance if an error is thrown.
 */
// import 'zone.js/dist/zone-error';  // Included with Angular CLI.
