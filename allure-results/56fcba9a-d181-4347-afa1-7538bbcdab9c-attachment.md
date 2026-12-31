# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: api-booking-chaining.spec.js >> creates, retrieves, and deletes a booking through API request chaining
- Location: tests\api-booking-chaining.spec.js:5:1

# Error details

```
Error: browserType.launch: Target page, context or browser has been closed
Browser logs:

<launching> C:\Users\DHANUSUYA\AppData\Local\ms-playwright\webkit-2405\Playwright.exe --inspector-pipe --disable-accelerated-compositing --headless --no-startup-window
<launched> pid=26200
Call log:
  - <launching> C:\Users\DHANUSUYA\AppData\Local\ms-playwright\webkit-2405\Playwright.exe --inspector-pipe --disable-accelerated-compositing --headless --no-startup-window
  - <launched> pid=26200
  - [pid=26200] <gracefully close start>
  - [pid=26200] <kill>
  - [pid=26200] <will force kill>
  - [pid=26200] <process did exit: exitCode=3236495362, signal=null>
  - [pid=26200] starting temporary directories cleanup
  - [pid=26200] finished temporary directories cleanup
  - [pid=26200] <gracefully close end>

```