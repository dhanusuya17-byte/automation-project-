# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: saucedemo.spec.js >> SauceDemo manual-plan scenarios >> End-to-end >> [SD-E2E-03] product details can be opened and added to the cart
- Location: tests\saucedemo.spec.js:39:5

# Error details

```
Error: browserType.launch: Target page, context or browser has been closed
Browser logs:

<launching> C:\Users\DHANUSUYA\AppData\Local\ms-playwright\webkit-2405\Playwright.exe --inspector-pipe --disable-accelerated-compositing --headless --no-startup-window
<launched> pid=21700
Call log:
  - <launching> C:\Users\DHANUSUYA\AppData\Local\ms-playwright\webkit-2405\Playwright.exe --inspector-pipe --disable-accelerated-compositing --headless --no-startup-window
  - <launched> pid=21700
  - [pid=21700] <gracefully close start>
  - [pid=21700] <kill>
  - [pid=21700] <will force kill>
  - [pid=21700] <process did exit: exitCode=3236495362, signal=null>
  - [pid=21700] starting temporary directories cleanup
  - [pid=21700] finished temporary directories cleanup
  - [pid=21700] <gracefully close end>

```