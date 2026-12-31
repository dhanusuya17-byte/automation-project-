# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: practical-3-booking-ids.spec.js >> retrieves booking IDs using guest name query parameters
- Location: tests\practical-3-booking-ids.spec.js:3:1

# Error details

```
Error: browserType.launch: Target page, context or browser has been closed
Browser logs:

<launching> C:\Users\DHANUSUYA\AppData\Local\ms-playwright\webkit-2405\Playwright.exe --inspector-pipe --disable-accelerated-compositing --headless --no-startup-window
<launched> pid=14080
[pid=14080] <process did exit: exitCode=3236495362, signal=null>
[pid=14080] starting temporary directories cleanup
Call log:
  - <launching> C:\Users\DHANUSUYA\AppData\Local\ms-playwright\webkit-2405\Playwright.exe --inspector-pipe --disable-accelerated-compositing --headless --no-startup-window
  - <launched> pid=14080
  - [pid=14080] <process did exit: exitCode=3236495362, signal=null>
  - [pid=14080] starting temporary directories cleanup
  - [pid=14080] <gracefully close start>
  - [pid=14080] <kill>
  - [pid=14080] <skipped force kill spawnedProcess.killed=false processClosed=true>
  - [pid=14080] finished temporary directories cleanup
  - [pid=14080] <gracefully close end>

```