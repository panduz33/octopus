# WebdriverIO Automation Framework

A comprehensive test automation framework using WebdriverIO v9 with JavaScript ES6+ modules, supporting both web and mobile Android automation testing with the Page Object Model pattern.

## 🚀 Features

- **Modern WebdriverIO v9** with ES6+ modules
- **Web Testing** with Chrome browser support
- **Mobile Android Testing** with Appium integration
- **Page Object Model** pattern implementation
- **Comprehensive Test Examples** for both web and mobile
- **Advanced Test Reporting** with Allure, HTML, and JUnit reporters
- **Screenshot Capture** on test failures
- **Parallel Test Execution** support
- **Cross-platform** compatible (macOS, Linux, Windows)

## 📁 Project Structure

```
octopus/
├── test/
│   ├── pageobjects/
│   │   ├── page.js                          # Base page class for web
│   │   ├── login.page.js                    # Login page object
│   │   ├── secure.page.js                   # Secure area page object
│   │   ├── inventory.page.js                # Inventory/products page object
│   │   └── mobile/
│   │       ├── MobileBasePage.js            # Base page class for mobile
│   │       ├── MobileLoginPage.js           # Mobile login page object
│   │       ├── MobileHomePage.js            # Mobile home page object
│   │       ├── WikipediaHomePage.js         # Wikipedia app home page
│   │       ├── WikipediaSearchPage.js       # Wikipedia search functionality
│   │       └── WikipediaArticlePage.js      # Wikipedia article interactions
│   └── specs/
│       ├── test.e2e.js                      # Default login test
│       ├── web/
│       │   ├── navigation.web.spec.js       # Web navigation tests
│       │   └── interactions.web.spec.js     # Web interaction tests
│       └── mobile/
│           ├── login.mobile.spec.js         # Mobile login tests
│           ├── navigation.mobile.spec.js    # Mobile navigation tests
│           ├── wikipedia.search.spec.js     # Wikipedia search tests
│           └── wikipedia.article.spec.js    # Wikipedia article tests
├── apps/                                    # Mobile app files (.apk)
├── reports/                                 # Test reports and screenshots
│   ├── allure-results/                     # Allure test results
│   ├── html-reports/                       # HTML test reports
│   ├── junit/                              # JUnit XML reports
│   └── screenshots/                        # Failure screenshots
├── wdio.conf.js                            # Web testing configuration
├── wdio.android.conf.js                    # Mobile Android configuration
├── .gitignore                              # Git ignore file
├── package.json
└── README.md
```

## 🔧 Prerequisites

### System Requirements

1. **Node.js** (v16 or higher)
   ```bash
   node --version
   npm --version
   ```

2. **Chrome Browser** (latest version for web testing)

3. **Java JDK** (v8 or higher for mobile testing)
   ```bash
   java -version
   ```

### For Mobile Testing

4. **Android Studio** with:
   - Android SDK
   - Android SDK Build-tools
   - Android SDK Platform-tools
   - Android Emulator or physical device

5. **Environment Variables** (add to your `.bashrc` or `.zshrc`):
   ```bash
   export ANDROID_HOME="/path/to/android/sdk"
   export PATH=$PATH:$ANDROID_HOME/platform-tools
   export PATH=$PATH:$ANDROID_HOME/tools
   ```

6. **Appium UiAutomator2 Driver**:
   ```bash
   npm install -g appium
   appium driver install uiautomator2
   ```

## 📦 Installation

1. **Clone and setup**:
   ```bash
   git clone <repository-url>
   cd octopus
   npm install
   ```

2. **For mobile testing, add your APK**:
   - Place your `.apk` file in the `apps/` directory
   - Update the path in `wdio.android.conf.js`:
     ```javascript
     'appium:app': './apps/your-app.apk'
     ```
   - **Wikipedia APK**: Download from [APKMirror](https://www.apkmirror.com/apk/wikimedia-foundation/wikipedia/) or use included `org.wikipedia_50543.apk`

## 🧪 Running Tests

### Web Tests

```bash
# Run all web tests
npm run test:web

# Run original default test
npm test

# Run specific test file
npm run test:web:spec test/specs/web/navigation.web.spec.js

# Run with custom WebdriverIO options
npx wdio run wdio.conf.js --spec test/specs/test.e2e.js
```

**Available SauceDemo Test Users:**
- `standard_user` / `secret_sauce` - Standard user account
- `problem_user` / `secret_sauce` - User with UI issues
- `performance_glitch_user` / `secret_sauce` - Slow performance user
- `locked_out_user` / `secret_sauce` - Locked user (will show error)

### Mobile Tests

**✨ Automatic Appium Server Management**: The Appium server starts and stops automatically when running mobile tests - no manual server management required!

```bash
# Start Android emulator or connect device first
# Then run mobile tests - Appium server will start automatically
npm run test:mobile

# Run specific mobile test
npm run test:mobile:spec test/specs/mobile/login.mobile.spec.js

# Run Wikipedia app tests
npm run test:mobile:spec test/specs/mobile/wikipedia.search.spec.js
npm run test:mobile:spec test/specs/mobile/wikipedia.article.spec.js
```

**📱 Prerequisites for Mobile Testing:**
1. **Android emulator running** or **physical device connected**
2. **Wikipedia app installed**: The framework will use the installed app
3. **No manual Appium server setup required** - handled automatically!

### Wikipedia Mobile Testing

The framework includes comprehensive Wikipedia mobile app testing with dedicated page objects and test suites.

**Test Coverage:**
- **Search Functionality**: Basic search, multiple results, search history, special characters
- **Article Interactions**: Content verification, scrolling, navigation, bookmarking, sharing
- **App Features**: Table of contents, language selection, image detection, menu interactions

**Test Structure:**
```bash
test/specs/mobile/
├── wikipedia.search.spec.js     # 8 comprehensive search test cases
└── wikipedia.article.spec.js    # 10 article interaction test cases

test/pageobjects/mobile/
├── WikipediaHomePage.js         # Home page with onboarding handling
├── WikipediaSearchPage.js       # Search functionality and results
└── WikipediaArticlePage.js      # Article content and interactions
```

**Running Wikipedia Tests:**
```bash
# Run all Wikipedia tests
npm run test:mobile:spec "test/specs/mobile/wikipedia.*.js"

# Test specific Wikipedia functionality
npm run test:mobile:spec test/specs/mobile/wikipedia.search.spec.js
npm run test:mobile:spec test/specs/mobile/wikipedia.article.spec.js

# With reports
npm run test:mobile:report
```

## 📊 Test Reporting

This framework includes multiple advanced reporting options to provide comprehensive test results and insights.

### Available Reports

#### 1. **🥇 Allure Reports** (Recommended - Best Overall)
**Features:**
- Beautiful, interactive HTML reports with charts and graphs
- Detailed test execution timeline
- Historical trend analysis
- Test categorization and filtering
- Screenshots and logs integration
- Retry tracking and flaky test detection

**Generate and View:**
```bash
# After running tests, generate Allure report
npm run report:allure

# Open generated report
npm run report:allure:open

# Or serve directly from results (fastest)
npm run report:allure:serve

# For mobile tests
npm run report:allure:mobile
npm run report:allure:mobile:open
```

#### 2. **📋 JUnit XML Reports**
**Features:**
- Standard XML format for CI/CD integration
- Compatible with Jenkins, Azure DevOps, GitLab CI
- Suitable for automated result parsing
- Perfect for build pipelines and automated analysis

**Location:** `reports/junit/` and `reports/junit-mobile/`

#### 3. **🖥️ Console Spec Reporter**
**Features:**
- Real-time test execution feedback during test runs
- Colored output for pass/fail status
- Execution time display
- Immediate visibility into test progress

### Screenshots on Failure

The framework automatically captures screenshots when tests fail:
- **Web tests**: Saved to `reports/screenshots/`
- **Mobile tests**: Prefixed with `mobile_`
- **Format**: `testName_timestamp.png`
- **Auto-linked** in HTML and Allure reports

### Report Management

```bash
# Clean all reports and start fresh
npm run clean:reports

# Then run tests
npm run test:web
```

### Best Practices for Reporting

1. **Use Allure for Development**: Rich visual feedback and debugging info
2. **Use JUnit for CI/CD**: Automated parsing and trend analysis
3. **Screenshots are Golden**: Always check failure screenshots first
4. **Historical Trends**: Keep Allure history for trend analysis

### Sample Report Commands Workflow

```bash
# 🚀 QUICK START - One command does it all:
npm run test:web:report        # Run tests + open Allure report
npm run test:mobile:report     # Run mobile tests + open report

# 📋 Step-by-step workflow:
npm run clean:reports          # Clean previous reports
npm run test:web              # Run web tests
npm run report:allure:serve   # View interactive Allure report

# 📱 For mobile:
npm run test:mobile           # Run mobile tests  
npm run report:allure:mobile  # Generate mobile report
npm run report:allure:mobile:open # View mobile report

```

### Report Generation Requirements

**⚠️ Important**: Reports are only generated **after** running tests. 

If you get "report not found" errors:
1. Run tests first: `npm run test:web` or `npm run test:mobile`
2. Then view reports: `npm run report:allure:serve`
3. Or use the combined command: `npm run test:web:report`

### CI/CD Integration

For continuous integration, use:
```bash
# In CI pipeline
npm run test:web
npm run report:allure
# Publish reports/allure-report/ as artifacts
```

## 📱 Mobile Setup Guide

1. **Start Android Emulator**:
   ```bash
   # List available emulators
   emulator -list-avds
   
   # Start emulator
   emulator -avd <emulator-name>
   ```

2. **Connect Physical Device**:
   ```bash
   # Enable USB debugging on device
   # Connect via USB and verify
   adb devices
   ```

3. **Run Tests** (Appium server starts automatically):
   ```bash
   # Appium server will start and stop automatically
   npm run test:mobile
   ```

**✨ No Manual Appium Server Management Required!**
- The framework automatically starts the Appium server when tests begin
- Server is automatically stopped when tests complete
- Logs are saved to `./reports/` directory
- Full server lifecycle management handled seamlessly

**🔧 If you encounter "driver not found" errors:**
```bash
# Install UiAutomator2 driver locally
npx appium driver install uiautomator2

# Verify installation
npx appium driver list --installed

# Then run tests normally
npm run test:mobile
```

**🔄 Alternative: Manual Appium Server (if auto-start fails):**
```bash
# Terminal 1: Start Appium manually
appium --address 127.0.0.1 --port 4723 --relaxed-security

# Terminal 2: Run tests (comment out appium service in config)
npm run test:mobile
```

## 🏗️ Writing Tests

### Page Object Model Structure

#### Web Page Objects

```javascript
import { $ } from '@wdio/globals'
import Page from './page.js';

class LoginPage extends Page {
    get inputUsername() { return $('#user-name'); }
    get inputPassword() { return $('#password'); }
    get btnSubmit() { return $('#login-button'); }
    get errorMessage() { return $('[data-test="error"]'); }

    async login(username, password) {
        await this.inputUsername.setValue(username);
        await this.inputPassword.setValue(password);
        await this.btnSubmit.click();
    }

    open() {
        return super.open('');
    }
}

export default new LoginPage();
```

#### Mobile Page Objects

```javascript
import { $ } from '@wdio/globals'
import MobileBasePage from './MobileBasePage.js'

class MobileLoginPage extends MobileBasePage {
    get usernameInput() { return $('~username-input'); }
    get passwordInput() { return $('~password-input'); }
    get loginButton() { return $('~login-button'); }

    async login(username, password) {
        await this.setText(this.usernameInput, username);
        await this.setText(this.passwordInput, password);
        await this.hideKeyboard();
        await this.tap(this.loginButton);
    }
}

export default new MobileLoginPage();
```

#### Wikipedia Mobile Page Objects

```javascript
// WikipediaHomePage.js - Onboarding and search
class WikipediaHomePage extends MobileBasePage {
    get searchContainer() {
        return $('//*[@resource-id="org.wikipedia:id/search_container"]');
    }

    async search(searchTerm) {
        await this.tap(this.searchContainer);
        const searchInput = $('//*[@resource-id="org.wikipedia:id/search_src_text"]');
        await this.setText(searchInput, searchTerm);
        await driver.pressKeyCode(66); // Enter key
    }

    async skipOnboardingIfPresent() {
        // Handle Wikipedia app onboarding screens
        try {
            if (await this.isDisplayed(this.skipOnboardingButton)) {
                await this.tap(this.skipOnboardingButton);
            }
        } catch (error) {
            console.log('Onboarding handled or not present');
        }
    }
}

// WikipediaArticlePage.js - Article interactions
class WikipediaArticlePage extends MobileBasePage {
    get articleTitle() {
        return $('//*[@resource-id="org.wikipedia:id/view_page_title_text"]');
    }

    async shareArticle() {
        await this.tap(this.shareButton);
    }

    async scrollDown() {
        await this.swipe('up');
    }

    async hasImages() {
        const images = await this.images;
        return images.length > 0;
    }
}
```

### Test Structure

#### Web Test Example
```javascript
import { expect } from '@wdio/globals'
import LoginPage from '../pageobjects/login.page.js'

describe('SauceDemo Tests', () => {
    beforeEach(async () => {
        await LoginPage.open();
    });

    it('should login with valid credentials', async () => {
        await LoginPage.login('standard_user', 'secret_sauce');
        await expect($('.title')).toHaveText('Products');
    });
});
```

#### Wikipedia Mobile Test Example
```javascript
import { expect } from '@wdio/globals'
import WikipediaHomePage from '../../pageobjects/mobile/WikipediaHomePage.js'
import WikipediaSearchPage from '../../pageobjects/mobile/WikipediaSearchPage.js'
import WikipediaArticlePage from '../../pageobjects/mobile/WikipediaArticlePage.js'

describe('Wikipedia Search Tests', () => {
    beforeEach(async () => {
        await driver.reset();
        await driver.pause(3000);
        await WikipediaHomePage.skipOnboardingIfPresent();
    });

    it('should perform basic search functionality', async () => {
        await WikipediaHomePage.search('Android');
        await driver.pause(3000);
        
        const hasResults = await WikipediaSearchPage.hasSearchResults();
        await expect(hasResults).toBe(true);
        
        const firstResult = await WikipediaSearchPage.getFirstSearchResultTitle();
        await expect(firstResult).toContain('Android');
    });

    it('should navigate to article from search results', async () => {
        await WikipediaHomePage.search('Wikipedia');
        await WikipediaSearchPage.selectFirstSearchResult();
        
        const isLoaded = await WikipediaArticlePage.isArticleLoaded();
        await expect(isLoaded).toBe(true);
    });
});
```

### Element Selectors

#### Web Selectors
- **CSS Selectors**: `$('.class')`, `$('#id')`, `$('input[name="username"]')`
- **Data Test Attributes**: `$('[data-test="login-button"]')` (Recommended for SauceDemo)
- **XPath**: `$('//button[@type="submit"]')`
- **Text Content**: `$('button=Login')`

#### Mobile Selectors
- **Accessibility ID**: `$('~accessibility-id')` (Recommended)
- **XPath**: `$('//android.widget.Button[@text="Login"]')`
- **Android UiSelector**: `$('android=new UiSelector().text("Login")')`
- **Class Name**: `$('.android.widget.EditText')`
- **Resource ID**: `$('//*[@resource-id="org.wikipedia:id/search_container"]')` (Wikipedia)

#### Wikipedia App Selector Examples
```javascript
// Search elements
searchContainer: $('//*[@resource-id="org.wikipedia:id/search_container"]')
searchInput: $('//*[@resource-id="org.wikipedia:id/search_src_text"]')
searchResults: $$('//*[@resource-id="org.wikipedia:id/page_list_item_title"]')

// Article elements  
articleTitle: $('//*[@resource-id="org.wikipedia:id/view_page_title_text"]')
articleContent: $('//*[@resource-id="org.wikipedia:id/content"]')
shareButton: $('~Share')
bookmarkButton: $('~Save')

// Navigation
backButton: $('~Navigate up')
menuButton: $('~More options')
```

## ⚙️ Configuration

### Web Configuration (`wdio.conf.js`)
- **Runner**: Local
- **Browser**: Chrome (configurable)
- **Framework**: Mocha
- **Reporter**: Spec
- **Timeout**: 10 seconds

### Mobile Configuration (`wdio.android.conf.js`)
- **Platform**: Android
- **Automation**: UiAutomator2
- **Services**: Appium
- **Timeout**: 15 seconds
- **App**: `./apps/org.wikipedia_50543.apk` (Wikipedia)
- **Device**: `emulator-5554` (configurable)
- **Platform Version**: `11.0` (configurable)

## 🐛 Debugging

### Debug Mode
```bash
# Run in debug mode
npx wdio run wdio.conf.js --debug

# Add breakpoint in test
await browser.debug();
```

### Screenshots
```javascript
// Take screenshot
await browser.saveScreenshot('./screenshot.png');

// Take element screenshot
await element.saveScreenshot('./element.png');
```

### Logging
```javascript
// Console logging in tests
console.log('Current URL:', await browser.getUrl());
console.log('Element text:', await element.getText());
```

## 🔍 Troubleshooting

### Web Issues
1. **Browser not starting**: Update ChromeDriver
   ```bash
   npm install chromedriver@latest
   ```

2. **Element not found**: Use explicit waits
   ```javascript
   await element.waitForDisplayed({ timeout: 10000 });
   ```

3. **Timeout errors**: Increase timeout in config
   ```javascript
   waitforTimeout: 15000
   ```

### Mobile Issues
1. **Device not detected**:
   ```bash
   adb devices
   adb kill-server && adb start-server
   ```

2. **App installation failed**: Check APK path and permissions
   ```javascript
   'appium:app': path.resolve('./apps/app.apk')
   ```

3. **Appium connection failed**: Verify Appium server is running
   ```bash
   appium --version
   netstat -an | grep 4723
   ```

4. **Wikipedia app crashes**: Check Android version compatibility
   ```bash
   # Check device/emulator Android version
   adb shell getprop ro.build.version.release
   
   # Update device name in wdio.android.conf.js
   'appium:deviceName': 'your-device-name',
   'appium:platformVersion': 'your-android-version'
   ```

5. **Wikipedia elements not found**: App UI may vary by version
   ```javascript
   // Use fallback selectors in page objects
   const selectors = [
       '//*[@resource-id="org.wikipedia:id/search_container"]',
       '//*[contains(@resource-id, "search")]'
   ];
   ```

6. **UiAutomator2 driver not found**: Install driver locally
   ```bash
   npx appium driver install uiautomator2
   npx appium driver list --installed
   ```

7. **Auto-start Appium service fails**: Use manual Appium server
   ```bash
   # Comment out the appium service in wdio.android.conf.js
   # services: [], 
   
   # Then start Appium manually in separate terminal
   appium --address 127.0.0.1 --port 4723 --relaxed-security
   ```

### Environment Verification
```bash
# Check installations
node --version
npm --version
java -version
adb version
appium --version

# Android setup
echo $ANDROID_HOME
adb devices
emulator -list-avds
```

## 🚀 Advanced Usage

### Parallel Execution
```javascript
// In wdio.conf.js
maxInstances: 5,
capabilities: [
    { browserName: 'chrome' },
    { browserName: 'firefox' },
    { browserName: 'safari' }
]
```

### Custom Commands
```javascript
// In wdio.conf.js before hook
browser.addCommand('loginAs', async function(userType) {
    const users = {
        admin: { username: 'admin', password: 'admin123' },
        user: { username: 'user', password: 'user123' }
    };
    await LoginPage.login(users[userType].username, users[userType].password);
});

// Usage in tests
await browser.loginAs('admin');
```

### Data-Driven Tests
```javascript
const testData = [
    { username: 'user1', password: 'pass1', expected: 'success' },
    { username: 'user2', password: 'pass2', expected: 'failure' }
];

testData.forEach(({ username, password, expected }) => {
    it(`should handle login for ${username}`, async () => {
        await LoginPage.login(username, password);
        // assertions based on expected result
    });
});
```

## 🤝 Contributing

1. Follow the existing code structure and naming conventions
2. Add tests for new features
3. Update documentation for changes
4. Use ESLint for code formatting
5. Write descriptive commit messages

## 📚 Resources

- [WebdriverIO Documentation](https://webdriver.io/)
- [Appium Documentation](https://appium.io/docs/en/2.0/)
- [Mocha Testing Framework](https://mochajs.org/)
- [Android Testing Guide](https://developer.android.com/training/testing)
- [Selenium WebDriver](https://selenium-webdriver.readthedocs.io/)

## 🏷️ Available Scripts

### Test Execution
```bash
npm test                       # Run default web tests
npm run test:web              # Run all web tests
npm run test:mobile           # Run all mobile tests (requires Appium)
npm run test:web:spec         # Run specific web test file
npm run test:mobile:spec      # Run specific mobile test file
npm run wdio                  # Run WebdriverIO directly
```

### Combined Test + Report (Recommended)
```bash
npm run test:web:report       # Run web tests + open Allure report
npm run test:mobile:report    # Run mobile tests + open report
```

### Individual Report Generation
```bash
npm run report:allure:serve        # Serve Allure web report (fastest)
npm run report:allure:open         # Open generated Allure web report
npm run report:allure:mobile       # Generate Allure mobile report
npm run report:allure:mobile:open  # Open Allure mobile report
npm run clean:reports              # Clean all generated reports
```

## 📄 License

MIT License - see LICENSE file for details.

---

**Happy Testing! 🧪✨**