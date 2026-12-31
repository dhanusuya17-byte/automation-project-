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
<launched> pid=22416
[pid=22416] <process did exit: exitCode=3236495362, signal=null>
[pid=22416] starting temporary directories cleanup
Call log:
  - <launching> C:\Users\DHANUSUYA\AppData\Local\ms-playwright\webkit-2405\Playwright.exe --inspector-pipe --disable-accelerated-compositing --headless --no-startup-window
  - <launched> pid=22416
  - [pid=22416] <process did exit: exitCode=3236495362, signal=null>
  - [pid=22416] starting temporary directories cleanup
  - [pid=22416] <gracefully close start>
  - [pid=22416] <kill>
  - [pid=22416] <skipped force kill spawnedProcess.killed=false processClosed=true>
  - [pid=22416] finished temporary directories cleanup
  - [pid=22416] <gracefully close end>

```