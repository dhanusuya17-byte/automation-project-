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
<launched> pid=11472
Call log:
  - <launching> C:\Users\DHANUSUYA\AppData\Local\ms-playwright\webkit-2405\Playwright.exe --inspector-pipe --disable-accelerated-compositing --headless --no-startup-window
  - <launched> pid=11472
  - [pid=11472] <gracefully close start>
  - [pid=11472] <kill>
  - [pid=11472] <will force kill>
  - [pid=11472] <process did exit: exitCode=3236495362, signal=null>
  - [pid=11472] starting temporary directories cleanup
  - [pid=11472] finished temporary directories cleanup
  - [pid=11472] <gracefully close end>

```