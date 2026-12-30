/**
 * Adsterra Monetization Configuration
 * Contains all 10 configured Adsterra ad units:
 * 1. Popunder (31355324)
 * 2. Native Banner (31355325)
 * 3. Social Bar (31355326)
 * 4. Smartlink (31355327)
 * 5. Banner 468x60 (31355328)
 * 6. Banner 300x250 (31355329)
 * 7. Banner 160x300 (31355330)
 * 8. Banner 160x600 (31355331)
 * 9. Banner 320x50 (31355332)
 * 10. Banner 728x90 (31355333)
 */

export const ADSTERRA_CONFIG = {
  // 1. Popunder (ID: 31355324)
  popunder: {
    id: '31355324',
    name: 'Popunder_1',
    scriptSrc: 'https://pl31455823.profitableratecpmnetwork.com/62/2a/9f/622a9f515d04764cbe445fb622ceba1d.js',
  },

  // 2. Native Banner 4:1 (ID: 31355325)
  nativeBanner: {
    id: '31355325',
    name: 'NativeBanner_1',
    scriptSrc: 'https://pl31455824.profitableratecpmnetwork.com/4bc13e555ad12b6804fae85edf8cfa7a/invoke.js',
    containerId: 'container-4bc13e555ad12b6804fae85edf8cfa7a',
  },

  // 3. Social Bar (ID: 31355326)
  socialBar: {
    id: '31355326',
    name: 'SocialBar_1',
    scriptSrc: 'https://pl31455825.profitableratecpmnetwork.com/f7/15/b2/f715b278bfa74299ffedc0ae51cc23fa.js',
  },

  // 4. Smartlink (ID: 31355327)
  smartlink: {
    id: '31355327',
    name: 'Smartlink_1',
    url: 'https://www.profitableratecpmnetwork.com/xxsjfdwq8?key=9fd3e861745d9a563f9d6aac6cf7715a',
  },

  // 5. Banner 468x60 (ID: 31355328)
  banner468x60: {
    id: '31355328',
    name: '468x60_1',
    key: 'e964eefad45c5bfd62d31c7c294584ba',
    width: 468,
    height: 60,
  },

  // 6. Banner 300x250 (ID: 31355329)
  banner300x250: {
    id: '31355329',
    name: '300x250_1',
    key: '370205cd03b9c12ce450c3b0f98cd80d',
    width: 300,
    height: 250,
  },

  // 7. Banner 160x300 (ID: 31355330)
  banner160x300: {
    id: '31355330',
    name: '160x300_1',
    key: '6614e66e7e52ffe8b40665f7dbb3fa40',
    width: 160,
    height: 300,
  },

  // 8. Banner 160x600 (ID: 31355331)
  banner160x600: {
    id: '31355331',
    name: '160x600_1',
    key: 'fbd3bafa89b19c7bb39c862d7d38caa8',
    width: 160,
    height: 600,
  },

  // 9. Banner 320x50 (ID: 31355332)
  banner320x50: {
    id: '31355332',
    name: '320x50_1',
    key: '77e8bfdc3f3e5c5d329c7608f4fe60da',
    width: 320,
    height: 50,
  },

  // 10. Banner 728x90 (ID: 31355333)
  banner728x90: {
    id: '31355333',
    name: '728x90_1',
    key: '439975edc3048ed09768848dd1652c50',
    width: 728,
    height: 90,
  },
} as const;
