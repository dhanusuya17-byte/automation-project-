# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: practical-3-booking-ids.spec.js >> retrieves booking IDs using guest name query parameters
- Location: tests\practical-3-booking-ids.spec.js:3:1

# Error details

```
Error: browserType.launch: Failed to launch the browser process.
Browser logs:

<launching> C:\Users\DHANUSUYA\AppData\Local\ms-playwright\firefox-1586\firefox\firefox.exe -no-remote -headless -profile C:\Users\DHANUS~1\AppData\Local\Temp\playwright_firefoxdev_profile-GBg36E -juggler-pipe -silent
<launched> pid=23516
[pid=23516] <process did exit: exitCode=255, signal=null>
[pid=23516] starting temporary directories cleanup
Call log:
  - <launching> C:\Users\DHANUSUYA\AppData\Local\ms-playwright\firefox-1586\firefox\firefox.exe -no-remote -headless -profile C:\Users\DHANUS~1\AppData\Local\Temp\playwright_firefoxdev_profile-GBg36E -juggler-pipe -silent
  - <launched> pid=23516
  - [pid=23516] <process did exit: exitCode=255, signal=null>
  - [pid=23516] starting temporary directories cleanup
  - [pid=23516] <gracefully close start>
  - [pid=23516] <kill>
  - [pid=23516] <skipped force kill spawnedProcess.killed=false processClosed=true>
  - [pid=23516] finished temporary directories cleanup
  - [pid=23516] <gracefully close end>

```