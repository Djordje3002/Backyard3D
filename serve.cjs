const {createServer} = require('node:http');
const {readFile} = require('node:fs/promises');
const {join, extname} = require('node:path');
const {execFile} = require('node:child_process');

const types = {'.html':'text/html; charset=utf-8', '.css':'text/css', '.js':'text/javascript', '.webp':'image/webp'};
async function serve(req, res) {
  const route = req.url.split('?')[0];
  const name = route === '/' ? 'index.html' : route.slice(1);
  if (!['GET','HEAD'].includes(req.method) || !/^(index\.html|design\.css|app\.js|parts\.js|images\/[a-zA-Z0-9-]+\.webp)$/.test(name)) {
    res.writeHead(404).end('Not found');
    return;
  }
  try {
    const data = await readFile(join(__dirname, name));
    res.writeHead(200, {'Content-Type':types[extname(name)], 'Content-Length':data.length, 'Cache-Control':'no-cache'});
    res.end(req.method === 'HEAD' ? undefined : data);
  } catch {
    res.writeHead(404).end('Not found');
  }
}
module.exports = serve;
if (require.main === module) {
  const server = createServer(serve);
  const host = '127.0.0.1';
  let port = 5173;
  server.on('error', err => {
    if (err.code === 'EADDRINUSE' && port === 5173) {
      port = 0;
      return server.listen(port,host);
    }
    console.error('Could not start Backyard3D.',err.message);
    process.exitCode=1;
  });
  server.once('listening',()=>{
    const url = 'http://' + host + ':' + server.address().port + '/';
    console.log('Backyard3D is running at ' + url + '\nKeep this window open while testing. Press Control+C to stop.');
    if (process.platform === 'darwin') execFile('/usr/bin/open',['-a','Google Chrome',url], err => {
      if (err) console.log('Open ' + url + ' in your browser.');
    });
  });
  server.listen(port,host);
}
