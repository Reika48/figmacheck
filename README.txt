
NFC Top-up Prototype
====================

Included files:
- index.html, style.css, app.js  -> a runnable web prototype (open index.html in browser)
- figma-screen1.svg, figma-screen2.svg, figma-screen3.svg -> mobile screens you can import into Figma
- README.txt (this file)

How to use:
1. Download and unzip the package.
2. Open index.html in a browser. It's a static demo — NFC action is simulated via "Simulasi Tap".
3. To use real NFC on Android Chrome, you'd need to implement Web NFC on server and secure origins (HTTPS).

Figma import tip:
- In Figma, create a new file, then drag-and-drop the provided SVG files into the canvas. Each SVG becomes a frame; you can align and link them with prototype connections.
- Suggested frames in Figma: "Home" (figma-screen1), "NFC Instruction" (figma-screen2), "Confirmation" (figma-screen3).
- Use the exported styles: background #0e0b0c, card #1b1517, accent #c72b2b, typography Inter or similar.

Developer notes:
- The demo simulates server debit and NFC write. For production: implement server API /transactions (debit), call Issuer/PSP integration, and use secure NFC write to the card chip via certified SDK.
- Non-functional requirements mentioned in slides (≤5s update, success rate >98%) require performance testing and resilient retry/rollback logic.
