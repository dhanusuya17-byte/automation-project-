# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: test-3.spec.ts >> test
- Location: tests\test-3.spec.ts:3:1

# Error details

```
Error: browserType.launch: Target page, context or browser has been closed
Browser logs:

<launching> C:\Users\DHANUSUYA\AppData\Local\ms-playwright\webkit-2405\Playwright.exe --inspector-pipe --disable-accelerated-compositing --headless --no-startup-window
<launched> pid=22988
Call log:
  - <launching> C:\Users\DHANUSUYA\AppData\Local\ms-playwright\webkit-2405\Playwright.exe --inspector-pipe --disable-accelerated-compositing --headless --no-startup-window
  - <launched> pid=22988
  - [pid=22988] <gracefully close start>
  - [pid=22988] <kill>
  - [pid=22988] <will force kill>
  - [pid=22988] <process did exit: exitCode=3236495362, signal=null>
  - [pid=22988] starting temporary directories cleanup
  - [pid=22988] finished temporary directories cleanup
  - [pid=22988] <gracefully close end>

```