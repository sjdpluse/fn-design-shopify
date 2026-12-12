const http = require('http'), fs = require('fs'), path = require('path'), cp = require('child_process');
const root = __dirname;
const MIME = { '.html':'text/html', '.htm':'text/html', '.js':'text/javascript', '.mjs':'text/javascript',
  '.css':'text/css', '.json':'application/json', '.svg':'image/svg+xml', '.png':'image/png',
  '.jpg':'image/jpeg', '.jpeg':'image/jpeg', '.gif':'image/gif', '.webp':'image/webp', '.avif':'image/avif',
  '.ico':'image/x-icon', '.woff':'font/woff', '.woff2':'font/woff2', '.ttf':'font/ttf', '.otf':'font/otf',
  '.glb':'model/gltf-binary', '.gltf':'model/gltf+json', '.bin':'application/octet-stream',
  '.wasm':'application/wasm', '.mp4':'video/mp4', '.webm':'video/webm' };
const server = http.createServer((req, res) => {
  let p = decodeURIComponent(req.url.split('?')[0]);
  if (p.endsWith('/')) p += 'index.html';
  const file = path.join(root, p);
  if (!file.startsWith(root)) { res.statusCode = 403; return res.end('forbidden'); }
  // Extensionless routes (e.g. /about) fall back to /about/index.html or /about.html
  const candidates = [file];
  if (!path.extname(file)) candidates.push(path.join(file, 'index.html'), file + '.html');
  (function tryNext(i) {
    if (i >= candidates.length) { res.statusCode = 404; return res.end('404 Not Found'); }
    fs.readFile(candidates[i], (err, data) => {
      if (err) return tryNext(i + 1);
      res.setHeader('Content-Type', MIME[path.extname(candidates[i]).toLowerCase()] || 'application/octet-stream');
      res.end(data);
    });
  })(0);
});
server.listen(0, () => {
  const url = 'http://localhost:' + server.address().port + '/';
  console.log('Serving ' + url + '   (press Ctrl+C to stop)');
  const cmd = process.platform === 'win32' ? 'cmd /c start "" ' + url
            : process.platform === 'darwin' ? 'open ' + url : 'xdg-open ' + url;
  cp.exec(cmd);
});
