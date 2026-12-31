# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: saucedemo.spec.js >> SauceDemo manual-plan scenarios >> Integration >> [SD-INT-01] inventory selections stay in sync with cart badge and cart contents
- Location: tests\saucedemo.spec.js:89:5

# Error details

```
Error: browserType.launch: Target page, context or browser has been closed
Browser logs:

<launching> C:\Users\DHANUSUYA\AppData\Local\ms-playwright\webkit-2405\Playwright.exe --inspector-pipe --disable-accelerated-compositing --headless --no-startup-window
<launched> pid=24060
Call log:
  - <launching> C:\Users\DHANUSUYA\AppData\Local\ms-playwright\webkit-2405\Playwright.exe --inspector-pipe --disable-accelerated-compositing --headless --no-startup-window
  - <launched> pid=24060
  - [pid=24060] <gracefully close start>
  - [pid=24060] <kill>
  - [pid=24060] <will force kill>
  - [pid=24060] <process did exit: exitCode=3236495362, signal=null>
  - [pid=24060] starting temporary directories cleanup
  - [pid=24060] finished temporary directories cleanup
  - [pid=24060] <gracefully close end>

```