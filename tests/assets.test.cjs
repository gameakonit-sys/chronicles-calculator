const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const root = path.join(__dirname, '..');
const read = p => fs.readFileSync(path.join(root,p),'utf8');
const parse = p => JSON.parse(read(p));
const catalog = parse('web/catalog.json');
const stones = parse('web/socket-stones.json');
const news = parse('web/news.json');
const manifest = parse('update.json');
assert.ok(catalog.items.length >= 368);
assert.ok(catalog.recipes.length >= 253);
assert.ok(stones.stones.length >= 62);
assert.ok(Array.isArray(news.items));
for (const item of catalog.items) {
  if (item.iconUrl?.startsWith('./')) {
    assert.ok(fs.existsSync(path.join(root, 'web', item.iconUrl)), item.iconUrl);
  }
}
assert.equal(manifest.packageName, 'com.gameakonit.aaccalculator');
const gradle = read('android/app/build.gradle');
const builtVersionCode=Number(gradle.match(/versionCode\s+(\d+)/)[1]);
const builtVersionName=gradle.match(/versionName\s+'([^']+)'/)[1];
assert.ok(builtVersionCode>=manifest.versionCode,'Published version must not be newer than candidate');
if(builtVersionCode===manifest.versionCode)assert.equal(builtVersionName,manifest.versionName);
// A candidate may be newer than the last signed and published update. Never advertise it until verified.
if (manifest.enabled) {
  assert.match(manifest.sha256, /^[0-9a-f]{64}$/i);
  assert.ok(manifest.sizeBytes > 0);
  assert.ok(manifest.apkUrl.startsWith('https://github.com/gameakonit-sys/chronicles-calculator/releases/download/'));
}
for (const match of read('web/index.html').matchAll(/<script(?:\s[^>]*)?>([\s\S]*?)<\/script>/gi)) {
  new vm.Script(match[1]);
}
new vm.Script(read('web/profile.js'));
new vm.Script(read('web/sw.js'));
const androidManifest=read('android/app/src/main/AndroidManifest.xml');
assert.match(androidManifest,/android:label="Chronicles Companion"/);
assert.equal(parse('web/manifest.webmanifest').name,'Chronicles Companion');
assert.match(read('web/index.html'),/<title>Chronicles Companion<\/title>/);
assert.match(gradle,/applicationId 'com\.gameakonit\.aaccalculator'/);
const updater=read('android/app/src/main/java/com/gameakonit/aaccalculator/Updater.java');
const activity=read('android/app/src/main/java/com/gameakonit/aaccalculator/MainActivity.java');
assert.doesNotMatch(androidManifest,/REQUEST_INSTALL_PACKAGES|FileProvider/);
assert.doesNotMatch(updater,/canRequestPackageInstalls|ACTION_MANAGE_UNKNOWN_APP_SOURCES|application\/vnd\.android\.package-archive|FileProvider|FileOutputStream|PackageInstaller/);
assert.doesNotMatch(activity,/INSTALL_PERMISSION|onPermissionResult/);
// The native container owns the system safe area, not the WebView's inner drawing.
assert.match(activity,/final FrameLayout root = new FrameLayout\(this\)/);
assert.match(activity,/root\.addView\(web, new FrameLayout\.LayoutParams/);
assert.match(activity,/ViewCompat\.setOnApplyWindowInsetsListener\(root,/);
assert.match(activity,/Type\.systemBars\(\)[\s\S]*?Type\.displayCutout\(\)[\s\S]*?Type\.ime\(\)/);
assert.match(activity,/view\.setPadding\(safe\.left, safe\.top, safe\.right, safe\.bottom\)/);
assert.match(activity,/return WindowInsetsCompat\.CONSUMED/);
assert.match(activity,/setContentView\(root\)/);
assert.doesNotMatch(activity,/web\.setOnApplyWindowInsetsListener|setContentView\(web\)/);
assert.match(androidManifest,/android:windowSoftInputMode="adjustResize"/);
assert.match(updater,/RELEASE_ROOT\+"tag\/v"\+r\.name/);
assert.match(updater,/CATEGORY_BROWSABLE/);
assert.ok(manifest.enabled===false || manifest.apkUrl===`https://github.com/gameakonit-sys/chronicles-calculator/releases/download/v${manifest.versionName}/AAC-Calculator-v${manifest.versionName}.apk`);
console.log('PASS assets, JSON catalogs, local icons, JavaScript syntax, OTA metadata');
