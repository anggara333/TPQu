/** @type {import('@capacitor/cli').CapacitorConfig} */
const config = {
  appId: 'com.tpqu.app',
  appName: 'TPQu',
  webDir: 'www',
  backgroundColor: '#0D9488',
  server: {
    // ⚠️ GANTI INI PAKE URL LARAVEL TPQu KAMU YANG ASLI
    // Contoh: https://tpqu.kamu.com ATAU https://tpqu.up.railway.app
    url: 'https://tpqu-kamu.com',
    cleartext: true,
    androidScheme: 'https'
  },
  android: {
    allowMixedContent: true
  },
  plugins: {
    SplashScreen: {
      launchShowDuration: 1500,
      backgroundColor: '#0D9488',
      showSpinner: false
    },
    StatusBar: {
      backgroundColor: '#0D9488',
      style: 'LIGHT'
    }
  }
};

module.exports = config;
