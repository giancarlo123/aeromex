// This file can be replaced during build by using the `fileReplacements` array.
// `ng build --prod` replaces `environment.ts` with `environment.prod.ts`.
// The list of file replacements can be found in `angular.json`.

export const environment = {
  production: false,
  cmsUrl: 'https://live-content-stage.pantheonsite.io',
  urlApi: 'https://cert-am-kiosk.amlab7.com/checkIn',
  languages: {
    'es_MX': 'Español',
    'en_US': 'English',
    'fr_FR': 'Français',
    'du_NL': 'Nederlands',
    'pt_PT': 'Português',
    'ja_JP': '日本語',
    'zh_CN': '中文',
    'kr_KR': '한국어'
  },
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
