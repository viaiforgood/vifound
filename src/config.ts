export const SITE_CONFIG = {
  canonicalOrigin: (import.meta.env.VITE_SITE_URL || 'https://alumnifoundry.org').replace(/\/$/, ''),
  canonicalHost: (import.meta.env.VITE_SITE_URL || 'https://alumnifoundry.org')
    .replace(/^https?:\/\//, '')
    .replace(/\/$/, ''),
  brandZh: '校友创',
  brandEn: 'Alumni Foundry',
  brandFull: '校友创 · Alumni Foundry',
  sloganZh: '汇聚校友，共创未来',
  sloganEn: 'Where alumni build companies together.',
  contactEmail: 'michael@alumnisignal.com',
  wechatOfficialAccount: 'agentalliance',
  trinity: {
    signal: {
      zh: '校友讯',
      en: 'Alumni Signal',
      url: 'https://alumnisignal.com/',
    },
    vouch: {
      zh: '校友荐',
      en: 'AlumniVouch',
      url: 'https://alumnivouch.org/',
    },
    foundry: {
      zh: '校友创',
      en: 'Alumni Foundry',
      url: (import.meta.env.VITE_SITE_URL || 'https://alumnifoundry.org').replace(/\/$/, '') + '/',
    },
  },
} as const;
