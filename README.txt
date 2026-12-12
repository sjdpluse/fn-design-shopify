Offline copy of shopify.design
==============================

HOW TO OPEN (recommended):
  - Windows:  double-click  start.bat
  - macOS/Linux:  run  ./start.sh   (chmod +x start.sh first if needed)
  These start a tiny local web server on an automatically-chosen free port
  and open it in your browser. Requires Python or Node.js installed.

  NOTE: each launch picks a NEW random port (e.g. http://localhost:51234/).
  That is intentional — it lets several exported sites run at once without
  clashing. Keep the console window open while viewing; close it to stop.

WHY NOT JUST DOUBLE-CLICK index.html?
  Opening via file:// makes browsers block JavaScript modules and network
  requests, so menus / carousels / WebGL won't work. Serving over
  http://localhost fixes that for purely front-end interactivity.

WHAT WORKS / WHAT DOESN'T:
  Works:    layout, styles, fonts, images, 3D/WebGL, and JS that only needs
            the page itself (menus, sliders, scroll effects, routing).
  Doesn't:  anything that needs the original server — login, search,
            "load more", live/personalized data. That backend isn't included
            and can't be, since this is a front-end snapshot.
