const config = {
  appId: 'com.tpqu.app',
  appName: 'TPQu',
  webDir: 'www',
  backgroundColor: '#0D9488',
  server: {
    androidScheme: 'https',
    cleartext: true
  },
  plugins: {
    SplashScreen: {
      launchShowDuration: 0,
      backgroundColor: '#0D9488'
    }
  }
};

module.exports = config;
