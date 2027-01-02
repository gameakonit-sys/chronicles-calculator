# Chronicles Companion — browser-installed PC version

The same approved adaptive UI, installed directly from the browser.
No EXE, installer, Python or signing key is needed. The first visit is online;
after caching completes, the core calculator, profile, trade and schedules are
usable offline. External articles and live news require connectivity. Personal
data is stored locally in the selected browser profile, not uploaded.

**Deployment:** In the public repository, open Settings → Pages → Build and
deployment → Source → GitHub Actions. Then run the workflow named
“Web PC — build and publish PWA” from the Actions tab on main. Subsequent
changes in the web/PWA source build, test and deploy automatically once
Pages is enabled. The expected site URL is
https://gameakonit-sys.github.io/chronicles-calculator/.

**Migration:** In the previous localhost version, open Stock → Backup →
Export. In the new browser-installed version, use Stock → Backup → Import.
Language and server are selected again. Do not remove the old backup until
you verify the new copy. No cross-origin access to other saved data is attempted.

**Installation:** Visit the site in Edge or Chrome. Use Install if shown,
or the browser's Apps / Install menu. Pin the app to the desktop or taskbar.
The browser manages its app window; Windows EXE SmartScreen prompts do not apply.

**Updates:** The service worker prepares each static build as a complete cache.
Updates normally activate after all windows of the old version close; users
may also use the Update section to apply a ready version. Android APK
distribution, signing and update manifest are independent.

Build locally: `python3 pwa/build.py _site`.
Test: serve `_site` at /chronicles-calculator/ on localhost and run
`node tests/pwa.test.cjs` with Playwright Chromium installed.
