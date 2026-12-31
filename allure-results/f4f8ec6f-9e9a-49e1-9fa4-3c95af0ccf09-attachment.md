# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: student-registration-faker.spec.js >> submits the student registration form with Faker data
- Location: tests\student-registration-faker.spec.js:4:1

# Error details

```
Error: browserType.launch: Target page, context or browser has been closed
Browser logs:

<launching> C:\Users\DHANUSUYA\AppData\Local\ms-playwright\webkit-2405\Playwright.exe --inspector-pipe --disable-accelerated-compositing --headless --no-startup-window
<launched> pid=26300
Call log:
  - <launching> C:\Users\DHANUSUYA\AppData\Local\ms-playwright\webkit-2405\Playwright.exe --inspector-pipe --disable-accelerated-compositing --headless --no-startup-window
  - <launched> pid=26300
  - [pid=26300] <gracefully close start>
  - [pid=26300] <kill>
  - [pid=26300] <will force kill>
  - [pid=26300] <process did exit: exitCode=3236495362, signal=null>
  - [pid=26300] starting temporary directories cleanup
  - [pid=26300] finished temporary directories cleanup
  - [pid=26300] <gracefully close end>

```