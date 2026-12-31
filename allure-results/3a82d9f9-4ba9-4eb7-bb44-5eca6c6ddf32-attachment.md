# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: api-booking-chaining.spec.js >> creates, retrieves, and deletes a booking through API request chaining
- Location: tests\api-booking-chaining.spec.js:5:1

# Error details

```
Error: browserType.launch: Failed to launch the browser process.
Browser logs:

<launching> C:\Users\DHANUSUYA\AppData\Local\ms-playwright\firefox-1586\firefox\firefox.exe -no-remote -headless -profile C:\Users\DHANUS~1\AppData\Local\Temp\playwright_firefoxdev_profile-JNolnO -juggler-pipe -silent
<launched> pid=7100
[pid=7100] <process did exit: exitCode=255, signal=null>
[pid=7100] starting temporary directories cleanup
Call log:
  - <launching> C:\Users\DHANUSUYA\AppData\Local\ms-playwright\firefox-1586\firefox\firefox.exe -no-remote -headless -profile C:\Users\DHANUS~1\AppData\Local\Temp\playwright_firefoxdev_profile-JNolnO -juggler-pipe -silent
  - <launched> pid=7100
  - [pid=7100] <process did exit: exitCode=255, signal=null>
  - [pid=7100] starting temporary directories cleanup
  - [pid=7100] <gracefully close start>
  - [pid=7100] <kill>
  - [pid=7100] <skipped force kill spawnedProcess.killed=false processClosed=true>
  - [pid=7100] finished temporary directories cleanup
  - [pid=7100] <gracefully close end>

```