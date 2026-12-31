# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: student-registration-faker.spec.js >> submits the student registration form with Faker data
- Location: tests\student-registration-faker.spec.js:4:1

# Error details

```
Error: browserType.launch: Failed to launch the browser process.
Browser logs:

<launching> C:\Users\DHANUSUYA\AppData\Local\ms-playwright\firefox-1586\firefox\firefox.exe -no-remote -headless -profile C:\Users\DHANUS~1\AppData\Local\Temp\playwright_firefoxdev_profile-PKymvQ -juggler-pipe -silent
<launched> pid=20716
[pid=20716] <process did exit: exitCode=255, signal=null>
[pid=20716] starting temporary directories cleanup
Call log:
  - <launching> C:\Users\DHANUSUYA\AppData\Local\ms-playwright\firefox-1586\firefox\firefox.exe -no-remote -headless -profile C:\Users\DHANUS~1\AppData\Local\Temp\playwright_firefoxdev_profile-PKymvQ -juggler-pipe -silent
  - <launched> pid=20716
  - [pid=20716] <process did exit: exitCode=255, signal=null>
  - [pid=20716] starting temporary directories cleanup
  - [pid=20716] <gracefully close start>
  - [pid=20716] <kill>
  - [pid=20716] <skipped force kill spawnedProcess.killed=false processClosed=true>
  - [pid=20716] finished temporary directories cleanup
  - [pid=20716] <gracefully close end>

```