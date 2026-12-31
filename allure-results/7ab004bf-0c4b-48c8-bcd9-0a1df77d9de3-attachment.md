# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: saucedemo.spec.js >> SauceDemo manual-plan scenarios >> End-to-end >> [SD-E2E-05] standard user can complete a purchase
- Location: tests\saucedemo.spec.js:68:5

# Error details

```
Error: browserType.launch: Target page, context or browser has been closed
Browser logs:

<launching> C:\Users\DHANUSUYA\AppData\Local\ms-playwright\webkit-2405\Playwright.exe --inspector-pipe --disable-accelerated-compositing --headless --no-startup-window
<launched> pid=23392
Call log:
  - <launching> C:\Users\DHANUSUYA\AppData\Local\ms-playwright\webkit-2405\Playwright.exe --inspector-pipe --disable-accelerated-compositing --headless --no-startup-window
  - <launched> pid=23392
  - [pid=23392] <gracefully close start>
  - [pid=23392] <kill>
  - [pid=23392] <will force kill>
  - [pid=23392] <process did exit: exitCode=3236495362, signal=null>
  - [pid=23392] starting temporary directories cleanup
  - [pid=23392] finished temporary directories cleanup
  - [pid=23392] <gracefully close end>

```