# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: saucedemo.spec.js >> SauceDemo manual-plan scenarios >> End-to-end >> [SD-E2E-02] products can be sorted by price from low to high
- Location: tests\saucedemo.spec.js:30:5

# Error details

```
Error: browserType.launch: Target page, context or browser has been closed
Browser logs:

<launching> C:\Users\DHANUSUYA\AppData\Local\ms-playwright\webkit-2405\Playwright.exe --inspector-pipe --disable-accelerated-compositing --headless --no-startup-window
<launched> pid=4672
Call log:
  - <launching> C:\Users\DHANUSUYA\AppData\Local\ms-playwright\webkit-2405\Playwright.exe --inspector-pipe --disable-accelerated-compositing --headless --no-startup-window
  - <launched> pid=4672
  - [pid=4672] <gracefully close start>
  - [pid=4672] <kill>
  - [pid=4672] <will force kill>
  - [pid=4672] <process did exit: exitCode=3236495362, signal=null>
  - [pid=4672] starting temporary directories cleanup
  - [pid=4672] finished temporary directories cleanup
  - [pid=4672] <gracefully close end>

```