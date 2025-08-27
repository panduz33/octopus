export const config = {
    //
    // ====================
    // Runner Configuration
    // ====================
    runner: 'local',
    
    //
    // ==================
    // Specify Test Files
    // ==================
    specs: [
        './test/specs/mobile/**/*.js'
    ],
    exclude: [],

    //
    // ============
    // Capabilities
    // ============
    maxInstances: 1,
    capabilities: [{
        // capabilities for mobile testing
        platformName: 'Android',
        'appium:deviceName': 'emulator-5554',
        'appium:platformVersion': '11.0',
        'appium:automationName': 'UiAutomator2',
        'appium:appPackage': 'org.wikipedia',
        'appium:appActivity': '.main.MainActivity',
        'appium:autoGrantPermissions': true,
        'appium:newCommandTimeout': 240
    }],

    //
    // ===================
    // Test Configurations
    // ===================
    logLevel: 'info',
    bail: 0,
    waitforTimeout: 15000,
    connectionRetryTimeout: 180000,
    connectionRetryCount: 5,

    //
    // Test runner services
    services: [
        ['appium', {
            // Appium service will automatically start/stop Appium server
            logPath: './reports/',
            args: {
                address: 'localhost',
                port: 4723,
                relaxedSecurity: true,
                allowInsecure: ['adb_shell']
            }
        }]
    ],

    //
    // Framework you want to run your specs with.
    framework: 'mocha',
    
    //
    // Test reporter for stdout.
    reporters: [
        'spec',
        ['allure', {
            outputDir: 'reports/allure-results-mobile',
            disableWebdriverStepsReporting: true,
            disableWebdriverScreenshotsReporting: true,
        }],
        ['junit', {
            outputDir: 'reports/junit-mobile/',
            outputFileFormat: function(options) {
                return `mobile-results-${options.cid}.xml`
            }
        }]
    ],

    // Options to be passed to Mocha.
    mochaOpts: {
        ui: 'bdd',
        timeout: 60000
    },

    /**
     * Hook that gets executed before the suite starts
     */
    onPrepare: function (config, capabilities) {
        console.log('🚀 Starting mobile test execution...');
        console.log('📱 Appium server will start automatically');
        console.log('⏳ Please wait for Appium server to initialize (this may take 10-30 seconds)...');
        console.log('💡 Ensure Android emulator is running or device is connected');
        console.log('');
        console.log('If you encounter driver issues, run these commands:');
        console.log('  npx appium driver install uiautomator2');
        console.log('  npx appium driver list --installed');
        console.log('');
    },

    /**
     * Hook that gets executed after all workers got shut down and the process is about to exit
     */
    onComplete: function(exitCode, config, capabilities, results) {
        console.log('🏁 Mobile test execution completed');
        console.log('🛑 Appium server stopped automatically');
        if (exitCode === 0) {
            console.log('✅ All tests passed successfully!');
        } else {
            console.log('❌ Some tests failed. Check the reports for details.');
        }
    },

    /**
     * Hook that gets executed when a worker starts
     */
    onWorkerStart: function (cid, caps, specs, args, execArgv) {
        console.log(`📱 Starting test worker for ${caps.platformName} ${caps['appium:platformVersion']}`);
    },

    /**
     * Function to be executed after a test (in Mocha/Jasmine only)
     */
    afterTest: async function(test, context, { error, result, duration, passed, retries }) {
        if (!passed) {
            const timestamp = new Date().toISOString().replace(/:/g, '-');
            const testName = test.title.replace(/\s+/g, '_').replace(/[^a-zA-Z0-9_]/g, '');
            try {
                await browser.saveScreenshot(`./reports/screenshots/mobile_${testName}_${timestamp}.png`);
                console.log(`📸 Screenshot saved: mobile_${testName}_${timestamp}.png`);
            } catch (screenshotError) {
                console.log('⚠️  Could not capture screenshot:', screenshotError.message);
            }
        }
    }
}