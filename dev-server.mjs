import { createServer } from 'node:http';
import { readFile, stat } from 'node:fs/promises';
import { extname, join, normalize } from 'node:path';
const root = process.argv[2] || '.';
const types = { '.html':'text/html', '.js':'text/javascript', '.css':'text/css', '.png':'image/png', '.webm':'video/webm' };
createServer(async (req,res) => { try { const pathname = decodeURIComponent(new URL(req.url,'http://x').pathname); let file = join(root, normalize(pathname).replace(/^(\.\.[/\\])+/,'')); if ((await stat(file)).isDirectory()) file=join(file,'index.html'); res.writeHead(200, {'Content-Type':types[extname(file)]||'application/octet-stream'}); res.end(await readFile(file)); } catch { res.writeHead(404); res.end('Not found'); } }).listen(4173, () => console.log(`Carom at http://localhost:4173 (${root})`));
