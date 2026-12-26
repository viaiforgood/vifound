export const SITE_CONFIG = {
  canonicalOrigin: (import.meta.env.VITE_SITE_URL || 'https://alumnifoundry.org').replace(/\/$/, ''),
  canonicalHost: (import.meta.env.VITE_SITE_URL || 'https://alumnifoundry.org')
    .replace(/^https?:\/\//, '')
    .replace(/\/$/, ''),
  brandZh: '校友创',
  brandEn: 'Alumni Foundry',
  brandFull: '校友创 · Alumni Foundry',
  sloganZh: '汇聚校友，共创未来',
  sloganEn: 'Where alumni forge the future.',
  contactEmail: 'michael@alumnifoundry.org',
  backupEmail: 'alumnifoundry@gmail.com',
  wechatOfficialAccount: 'agentalliance',
  trinity: {
    signal: {
      zh: '校友讯',
      en: 'Alumni Signal',
      url: 'https://alumnisignal.org/',
    },
    vouch: {
      zh: '校友荐',
      en: 'Alumni Vouch',
      url: 'https://alumnivouch.org/',
    },
    foundry: {
      zh: '校友创',
      en: 'Alumni Foundry',
      url: (import.meta.env.VITE_SITE_URL || 'https://alumnifoundry.org').replace(/\/$/, '') + '/',
    },
  },
} as const;
