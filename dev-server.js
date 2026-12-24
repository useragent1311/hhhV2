const http = require('http');
const fs = require('fs');
const path = require('path');

try {
    const envPath = path.join(__dirname, '.env');
    if (fs.existsSync(envPath)) {
        const envFile = fs.readFileSync(envPath, 'utf8');
        envFile.split(/\r?\n/).forEach(line => {
            const parts = line.split('=');
            if (parts.length >= 2) {
                const key = parts[0].trim();
                const value = parts.slice(1).join('=').trim();
                if (key && value && !key.startsWith('#')) {
                    process.env[key] = value;
                }
            }
        });
        console.log("✅ Variables d'environnement chargées depuis le fichier .env");
    }
} catch (e) {
    console.warn("⚠️ Impossible de lire le fichier .env :", e.message);
}

const PORT = 3000;
const { handler } = require('./netlify/functions/sendchap');

const MIME_TYPES = {
    '.html': 'text/html; charset=utf-8',
    '.css': 'text/css',
    '.js': 'application/javascript',
    '.png': 'image/png',
    '.txt': 'text/plain',
    '.json': 'application/json',
    '.svg': 'image/svg+xml'
};

const server = http.createServer((req, res) => {
    res.setHeader('Access-Control-Allow-Origin', '*');
    res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
    res.setHeader('Access-Control-Allow-Methods', 'POST, GET, OPTIONS');

    if (req.method === 'OPTIONS') {
        res.writeHead(204);
        res.end();
        return;
    }

    if (req.url.startsWith('/.netlify/functions/sendchap')) {
        let body = '';
        req.on('data', chunk => { body += chunk; });
        req.on('end', async () => {
            const event = {
                httpMethod: req.method,
                body: body,
                headers: {
                    'user-agent': req.headers['user-agent'] || '',
                    'client-ip': req.socket.remoteAddress || '',
                    'x-nf-client-connection-ip': req.socket.remoteAddress || '',
                }
            };
            try {
                const result = await handler(event, {});
                res.writeHead(result.statusCode, result.headers || { 'Content-Type': 'application/json' });
                res.end(result.body);
            } catch (err) {
                console.error("❌ Erreur d'exécution de la fonction :", err);
                res.writeHead(500, { 'Content-Type': 'application/json' });
                res.end(JSON.stringify({ error: err.message }));
            }
        });
        return;
    }

    let urlPath = req.url.split('?')[0];
    let filePath = path.join(__dirname, urlPath === '/' ? 'index.html' : urlPath);

    if (!filePath.startsWith(__dirname)) {
        res.writeHead(403, { 'Content-Type': 'text/plain' });
        res.end('Forbidden');
        return;
    }

    const ext = path.extname(filePath);
    const contentType = MIME_TYPES[ext] || 'application/octet-stream';

    fs.readFile(filePath, (err, content) => {
        if (err) {
            if (err.code === 'ENOENT') {
                res.writeHead(404, { 'Content-Type': 'text/plain' });
                res.end('404 Not Found');
            } else {
                res.writeHead(500, { 'Content-Type': 'text/plain' });
                res.end(`Erreur serveur : ${err.code}`);
            }
        } else {
            res.writeHead(200, { 'Content-Type': contentType });
            res.end(content);
        }
    });
});

server.listen(PORT, () => {
    console.log(`\n🚀 \x1b[36mServeur de test local démarré sur :\x1b[0m \x1b[1m\x1b[32mhttp://localhost:${PORT}\x1b[0m`);
    console.log(`Ouvrez ce lien dans votre navigateur, remplissez le formulaire, puis vérifiez Telegram.\n`);
});
