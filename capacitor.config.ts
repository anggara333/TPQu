import type { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'com.pesantren.santri',
  appName: 'Pesantren Santri',
  webDir: 'www',
  server: {
    url: 'https://pesantren-kamu.com',
    cleartext: true
  },
  android: {
    allowMixedContent: true
  }
};

export default config;
