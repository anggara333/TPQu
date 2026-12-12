/** @type {import('@capacitor/cli').CapacitorConfig} */
const config = {
  appId: 'com.tpqu.app',
  appName: 'TPQu',
  webDir: 'www',
  server: {
    url: 'https://tpqu-kamu.com',
    cleartext: true
  },
  android: {
    allowMixedContent: true
  }
};

module.exports = config;
