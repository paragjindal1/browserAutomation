# Browser Automation Agent

A powerful browser automation tool built with Playwright and OpenAI Agents that can perform complex web interactions autonomously.

## 🚀 Features

- **Autonomous Browser Control**: AI-powered agent that can navigate, interact, and complete tasks on websites
- **Visual Analysis**: Takes screenshots to analyze page content and make intelligent decisions
- **Form Automation**: Automatically fills out forms with realistic data
- **Click & Type Operations**: Precise mouse clicking and keyboard input
- **Page Navigation**: Seamless URL navigation and page scrolling
- **Error Handling**: Robust error handling with graceful fallbacks

## 🛠️ Prerequisites

- Node.js (v16 or higher)
- npm or yarn
- OpenAI API key

## 📦 Installation

1. **Clone or download the project**

   ```bash
   cd "browser automation/practice"
   ```

2. **Install dependencies**

   ```bash
   npm install
   ```

3. **Install Playwright browsers**

   ```bash
   npx playwright install
   ```

4. **Set up environment variables**
   Create a `.env` file in the root directory:
   ```env
   OPENAI_API_KEY=your_openai_api_key_here
   ```

## 🏗️ Project Structure

```
practice/
├── BrowserAgent/
│   ├── agent.js          # Main automation agent
│   └── screenshot/       # Screenshots taken during automation
├── tests/                # Playwright test files
├── tests-examples/       # Example test files
├── package.json          # Dependencies and scripts
├── playwright.config.js  # Playwright configuration
└── README.md            # This file
```

## 🎯 Available Tools

The agent comes with the following automation tools:

### 1. **Browser Opener**

- Opens a new Chromium browser instance
- Creates a new browser context and page

### 2. **URL Navigator**

- Navigates to specified URLs
- Handles page loading and errors

### 3. **Screenshot Taker**

- Captures page screenshots for visual analysis
- Saves images with timestamped filenames
- Returns image paths for further processing

### 4. **Screen Clicker**

- Clicks at specific coordinates on the page
- Uses CSS pixel coordinates relative to viewport

### 5. **Page Scroller**

- Scrolls the page horizontally and vertically
- Uses mouse wheel simulation

### 6. **Keyboard Typer**

- Types text using keyboard simulation
- Useful for form filling and text input

## 🚀 Usage

### Basic Usage

Run the agent with a specific task:

```bash
npm run dev
```

The agent will automatically:

1. Open a browser
2. Navigate to the specified URL
3. Analyze the page using screenshots
4. Perform the requested actions
5. Complete the task autonomously

### Example Tasks

```javascript
// Sign up for a website
main("go to https://ui.chaicode.com/auth/signup and signup");

// Fill out a contact form
main("navigate to example.com/contact and fill out the contact form");

// Search for something
main("go to google.com and search for 'browser automation'");
```

## 🤖 How It Works

1. **Initialization**: The agent starts by opening a browser if not already open
2. **Navigation**: Navigates to the specified URL
3. **Visual Analysis**: Takes screenshots to understand the page layout
4. **Decision Making**: Uses AI to determine what actions to take
5. **Execution**: Performs clicks, typing, and scrolling as needed
6. **Verification**: Takes additional screenshots to verify completion
7. **Completion**: Returns a summary of the completed task

## 📋 Agent Instructions

The agent follows these rules:

- Always opens browser first if not already open
- Uses screenshots as "eyes" to analyze pages
- Clicks into input fields before typing
- Uses realistic random data for forms
- Verifies completion through visual analysis
- Works autonomously without human intervention
- Stops after completing the requested task

## 🔧 Configuration

### Playwright Configuration

The `playwright.config.js` file configures:

- Test directory: `./tests`
- Browser projects: Chromium, Firefox, WebKit
- Parallel test execution
- HTML reporting

### Agent Configuration

- Model: GPT-4o
- Max turns: 20
- Tools: 6 automation tools
- Headless mode: false (visible browser)

## 📸 Screenshots

Screenshots are automatically saved to `BrowserAgent/screenshot/` with timestamped filenames:

```
BrowserAgent/screenshot/
├── 1703123456789.png
├── 1703123456790.png
└── ...
```

## 🐛 Troubleshooting

### Common Issues

1. **Browser not opening**

   - Ensure Playwright browsers are installed: `npx playwright install`
   - Check if Chrome/Chromium is available on your system

2. **API key errors**

   - Verify your OpenAI API key is set in `.env`
   - Ensure the API key has sufficient credits

3. **Screenshot errors**

   - Check if the `BrowserAgent/screenshot/` directory exists
   - Ensure write permissions for the directory

4. **Navigation failures**
   - Check internet connectivity
   - Verify the URL is accessible
   - Some sites may block automated access
5. **Scrolling Issue**


### Debug Mode

To run with more verbose logging, you can modify the agent to include additional console logs or run in debug mode.

## 📚 Dependencies

### Core Dependencies

- `@openai/agents`: OpenAI Agents framework
- `playwright`: Browser automation library
- `zod`: Schema validation
- `dotenv`: Environment variable management

### Dev Dependencies

- `@playwright/test`: Playwright testing framework
- `@types/node`: TypeScript definitions

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## 📄 License

This project is licensed under the ISC License.

## ⚠️ Disclaimer

This tool is for educational and legitimate automation purposes only. Please ensure you comply with:

- Website terms of service
- Rate limiting policies
- Legal requirements in your jurisdiction
- Respect for website resources

## 🆘 Support

If you encounter issues:

1. Check the troubleshooting section
2. Review the console output for error messages
3. Ensure all dependencies are properly installed
4. Verify your OpenAI API key is valid and has credits

---

**Happy Automating! 🎉**
