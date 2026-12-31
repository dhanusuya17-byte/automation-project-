# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: saucedemo.spec.js >> SauceDemo manual-plan scenarios >> End-to-end >> [SD-E2E-02] products can be sorted by price from low to high
- Location: tests\saucedemo.spec.js:30:5

# Error details

```
Error: browserType.launch: Failed to launch the browser process.
Browser logs:

<launching> C:\Users\DHANUSUYA\AppData\Local\ms-playwright\firefox-1586\firefox\firefox.exe -no-remote -headless -profile C:\Users\DHANUS~1\AppData\Local\Temp\playwright_firefoxdev_profile-Rs8rr3 -juggler-pipe -silent
<launched> pid=27072
[pid=27072] <process did exit: exitCode=255, signal=null>
[pid=27072] starting temporary directories cleanup
Call log:
  - <launching> C:\Users\DHANUSUYA\AppData\Local\ms-playwright\firefox-1586\firefox\firefox.exe -no-remote -headless -profile C:\Users\DHANUS~1\AppData\Local\Temp\playwright_firefoxdev_profile-Rs8rr3 -juggler-pipe -silent
  - <launched> pid=27072
  - [pid=27072] <process did exit: exitCode=255, signal=null>
  - [pid=27072] starting temporary directories cleanup
  - [pid=27072] <gracefully close start>
  - [pid=27072] <kill>
  - [pid=27072] <skipped force kill spawnedProcess.killed=false processClosed=true>
  - [pid=27072] finished temporary directories cleanup
  - [pid=27072] <gracefully close end>

```