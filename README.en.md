# Mobile automation with Appium

[Português](README.md) | **English**

Starter project for Android UI automation of [Sauce Labs My Demo App](https://github.com/saucelabs/my-demo-app-android), using JavaScript, WebdriverIO, Mocha, and Appium with the UiAutomator2 driver.

The smoke test verifies that the catalog opens and displays the **Products** title. The configuration runs one device at a time and automatically starts and stops the Appium server.

## Prerequisites

- A Node.js version supported by the project: `>=22.23.4 <23`, `>=24.22.1 <25`, or `>=26.12.1`.
- A configured JDK and Android SDK; use JDK 11 to build the app.
- A running Android emulator or a connected Android device with USB debugging enabled.
- `adb` available on your `PATH`. Run `adb devices` to confirm that the device is listed as `device`.

## Prepare the application

By default, the project looks for the APK in the sibling `my-demo-app-android` repository. With both repositories in the same directory, build the APK in PowerShell:

```powershell
cd ..\my-demo-app-android
.\gradlew.bat :app:assembleDebug
```

The APK will be generated at `app\build\outputs\apk\debug\app-debug.apk`. To use an APK at another location, set `APP_PATH` before running the tests:

```powershell
$env:APP_PATH = 'C:\path\to\app.apk'
```

## Install and run

From the `appium-sauce` directory, with a supported Node version active:

```powershell
npm ci
npm exec -- appium driver list --installed
adb devices
npm run test:smoke
```

The UiAutomator2 driver is listed in the project's dependencies. If it does not appear in the installed drivers list, install it with `npm run appium:driver:install`. To run all tests, use `npm test`.

Optionally, configure the device name and version before running:

```powershell
$env:ANDROID_DEVICE_NAME = 'Android Emulator'
$env:ANDROID_PLATFORM_VERSION = '15'
npm test
```

## Commands

| Command | Description |
| --- | --- |
| `npm test` | Runs the suite. |
| `npm run test:smoke` | Runs the catalog launch test. |
| `npm run appium:driver:install` | Installs the UiAutomator2 driver using the Appium CLI. |

The APK path and Android capabilities are configured in [wdio.conf.js](wdio.conf.js). The initial test is in [app-launch.spec.js](tests/specs/app-launch.spec.js).
