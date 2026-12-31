# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: example.spec.js >> has title
- Location: tests\example.spec.js:4:1

# Error details

```
Error: browserType.launch: Target page, context or browser has been closed
Browser logs:

<launching> C:\Users\DHANUSUYA\AppData\Local\ms-playwright\webkit-2405\Playwright.exe --inspector-pipe --disable-accelerated-compositing --headless --no-startup-window
<launched> pid=22576
Call log:
  - <launching> C:\Users\DHANUSUYA\AppData\Local\ms-playwright\webkit-2405\Playwright.exe --inspector-pipe --disable-accelerated-compositing --headless --no-startup-window
  - <launched> pid=22576
  - [pid=22576] <gracefully close start>
  - [pid=22576] <kill>
  - [pid=22576] <will force kill>
  - [pid=22576] <process did exit: exitCode=3236495362, signal=null>
  - [pid=22576] starting temporary directories cleanup
  - [pid=22576] finished temporary directories cleanup
  - [pid=22576] <gracefully close end>

```