const path = require('node:path');
const fs = require('node:fs');

const appPath = process.env.APP_PATH
  ? path.resolve(process.env.APP_PATH)
  : path.resolve(
      __dirname,
      '..',
      'my-demo-app-android',
      'app',
      'build',
      'outputs',
      'apk',
      'debug',
      'app-debug.apk'
    );

if (!fs.existsSync(appPath)) {
  throw new Error(
    `APK não encontrado em "${appPath}". Compile o app ou defina APP_PATH com o caminho do APK.`
  );
}

const androidCapabilities = {
  platformName: 'Android',
  'appium:automationName': 'UiAutomator2',
  'appium:deviceName': process.env.ANDROID_DEVICE_NAME || 'Android Emulator',
  'appium:app': appPath,
  'appium:appPackage': 'com.saucelabs.mydemoapp.android',
  'appium:appActivity': 'com.saucelabs.mydemoapp.android.view.activities.SplashActivity',
  'appium:autoGrantPermissions': true
};

if (process.env.ANDROID_PLATFORM_VERSION) {
  androidCapabilities['appium:platformVersion'] = process.env.ANDROID_PLATFORM_VERSION;
}

exports.config = {
  runner: 'local',
  specs: ['./tests/specs/**/*.spec.js'],
  maxInstances: 1,
  capabilities: [androidCapabilities],
  logLevel: 'info',
  framework: 'mocha',
  reporters: ['spec'],
  services: [
    [
      'appium',
      {
        args: {
          address: '127.0.0.1',
          port: 4723
        }
      }
    ]
  ],
  mochaOpts: {
    ui: 'bdd',
    timeout: 60000
  },
  connectionRetryTimeout: 120000
};
