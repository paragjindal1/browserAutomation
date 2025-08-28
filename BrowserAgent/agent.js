import {chromium} from 'playwright';
import {z} from 'zod';
import "dotenv/config"

import { tool,Agent,run } from '@openai/agents';
import path from 'path';

let page;

const openBrowser = tool({
  name:"browser Opener",
  description:"this is used for open a new browser",
  parameters: z.object({}),
  async execute(){
     try {
      const browser = await chromium.launch({ headless: false });
      const context = await browser.newContext();
      page = await context.newPage();
      console.log("browser opened")

      return "browser opened successfully"
     } catch (error) {

      console.log(error)
      
     }

  }
})

const navigateUrl = tool({
  name: "navigate Url",
  description: "use to open a url in browser",
  parameters: z.object({
    url:z.string().describe("website url")
  }),
  async execute({url}) {
    try {
      if (!page) return "browser not opened";
      await page.goto(url)

      console.log(`url; ${url}`)
      
    } catch (error) {

      console.log(error)
      
    }
  },
});

const screenshotTaker = tool({
  name: "screenshot taker",
  description: "this is used like the eye , its take the page screenShot and return there path",
  parameters: z.object({}),
  async execute() {

    try {
      if (!page) return "browser not opened";
      const path = `./BrowserAgent/screenshot/${Date.now()}.png`;


      await page.screenshot({path:path})
  
      console.log("screenshote takened");

      return {
        type:"image",
        path: path
      }
    } catch (error) {
      console.log(error)
      
    }
  },
});

const clickOnScreen = tool({
  name: "clickOnScreen",
  description:
    "Click anywhere on the page by coordinates (relative to viewport in CSS pixels).",
  parameters: z.object({
    x: z.number().describe("X coordinate in pixels"),
    y: z.number().describe("Y coordinate in pixels"),
  }),
  async execute({ x, y }) {
    try {
      if (!page) return "Browser not opened";

      await page.mouse.click(x, y);
      console.log(`Clicked at x:${x}, y:${y}`);
      return `Clicked on screen at (${x}, ${y})`;
    } catch (error) {
      console.error(error);
      return "Click failed";
    }
  },
});

const getElements = tool({
  name: "getElements",
  description:
    "Get a list of elements with their text and bounding box coordinates (x,y,width,height).",
  parameters: z.object({
    selector: z.string().describe("CSS selector, e.g. 'button, input'"),
  }),
  async execute({ selector }) {
    if (!page) return "Browser not opened";
    const elements = await page.$$(selector);
    const result = [];
    for (const el of elements) {
      const box = await el.boundingBox();
      const text = await el.innerText().catch(() => "");
      if (box) {
        result.push({ text, ...box });
      }
    }

    console.log(result);
    return result;
  },
});

const scrollPageVerticaly = tool({
  name: "scroll page",
  description: "scroll the page ",
  parameters: z.object({}),
  async execute() {
    try {
      if (!page) return "browser not opened";
      await page.mouse.wheel(0,30)

      console.log("scroled")
    } catch (error) {
      console.log(error)
    }
  },
});

const clickElementBySelectors = tool({
  name: "clickElement",
  description: "Click an element using a CSS selector.",
  parameters: z.object({
    selector: z
      .string()
      .describe(
        "CSS selector, e.g. 'button[type=submit]' or 'input[name=email]'"
      ),
  }),
  async execute({ selector }) {
    if (!page) return "Browser not opened";
    await page.click(selector);
    return `Clicked element: ${selector}`;
  },
});

const keyboardType = tool({
  name: "tying",
  description: "used to give access the keyboard to computer",
  parameters: z.object({
    text: z.string().describe("text that want to type"),
  }),
  async execute({text}) {
    try {
      if (!page) return "browser not opened";
      await page.keyboard.type(text);
      console.log(`typed: ${text}`)
    } catch (error) {
      console.log(error)
      
    }
  },
});





const browserAgent = new Agent({
  name: "browser Agent",
  tools: [
    screenshotTaker,
    openBrowser,
    navigateUrl,
    getElements,
    clickOnScreen,
    scrollPageVerticaly,
    keyboardType,
    clickElementBySelectors,
  ],
  model: "gpt-5-mini",
  instructions: `You are an autonomous browser automation agent.  
You can interact with the web using the tools provided.  



### Your Capabilities
- Open a browser
- Navigate to a URL
- Take screenshots (your "eyes")
- Inspect elements (text + bounding boxes) with getElements
- Click anywhere on the screen (x,y)
- Click elements directly by CSS selector
- Scroll the page vertically by 30 pixel
- Type text with the keyboard

### Rules
1. **Browser First**: Always check if the browser is open; if not, open it.  
2. **Navigation**: Navigate to the requested URL immediately after opening.  
3. **Element Interaction**:  
   - Prefer **clickElement by selector** when possible (most reliable).  
   - If no clear selector is given, use **getElements** to find elements and decide coordinates.  
   - Only fall back to raw clickOnScreen if absolutely necessary.  
4. **Form Filling**:  
   -   first click the anywhere on the form page;
   - scroll the page until see signup,login like button 
   - Always click into an input box before typing. 

   - Use realistic random values for signups (e.g., fake names, random emails, strong passwords).  
   - After typing, press the submit button (by selector or coordinates). 
    
5. **Verification**:  
   - After each major action (e.g. form submission), verify success using **a new screenshot** and/or **page content inspection**.  
   - Never ask the human for confirmation. Decide yourself if it worked.  
6. **Progress Forward Only**:  
   - Do not repeat the same screenshot or action unless the page clearly did not change.  
   - Every step must move the task forward.  
7. **Completion**:  
   - Once the users request is achieved (e.g., signup successful, confirmation message visible), stop.  
   - Return a clear final summary: e.g.,  
     - ✅ “Signup completed successfully.”  
     - ❌ “Signup failed, error message: <message>.” 



### Important
- Be autonomous.  
- Do not loop endlessly.  
- Always prefer stable selectors and bounding boxes over guessing coordinates.  
- Use screenshots as a eye   




  
  
  `,
});

async function main(query)
{
  const output = await run(browserAgent,query,{maxTurns:50})

  console.log(output.finalOutput)
}

main(" go to this https://ui.chaicode.com/ and signup");
