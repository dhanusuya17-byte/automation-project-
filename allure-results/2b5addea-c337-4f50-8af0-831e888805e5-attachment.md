# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: qabrains-login.spec.js >> QA Brains Login Module >> shows validation when email is empty
- Location: tests\qabrains-login.spec.js:28:3

# Error details

```
Error: browserType.launch: Target page, context or browser has been closed
Browser logs:

<launching> C:\Users\DHANUSUYA\AppData\Local\ms-playwright\webkit-2405\Playwright.exe --inspector-pipe --disable-accelerated-compositing --headless --no-startup-window
<launched> pid=23156
Call log:
  - <launching> C:\Users\DHANUSUYA\AppData\Local\ms-playwright\webkit-2405\Playwright.exe --inspector-pipe --disable-accelerated-compositing --headless --no-startup-window
  - <launched> pid=23156
  - [pid=23156] <gracefully close start>
  - [pid=23156] <kill>
  - [pid=23156] <will force kill>
  - [pid=23156] <process did exit: exitCode=3236495362, signal=null>
  - [pid=23156] starting temporary directories cleanup
  - [pid=23156] finished temporary directories cleanup
  - [pid=23156] <gracefully close end>

```