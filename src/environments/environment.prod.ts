export const environment = {
  production: true,
  isCert: false,

  /* KIOSK */
  cmsUrl: 'https://live-content-stage.pantheonsite.io',
  // urlApi: 'https://am-kiosk.amlab7.com/checkIn',
  urlApi: 'https://cert-am-kiosk.amlab7.com/checkIn',
  //urlApi: 'https://cert-dev-kiosk.amlab7.com/checkIn',
  /* WEB */
  // urlWeb: 'https://www.aeromexico.com/',
  urlWeb: 'https://mad.amlab7.com/',
  /* API WEB */
  // urlApiWeb: 'https://www.aeromexico.com/api/',
  urlApiWeb: 'https://mad.amlab7.com/api/',
  //cmsV2:  'https://www.aeromexico.com/',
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
