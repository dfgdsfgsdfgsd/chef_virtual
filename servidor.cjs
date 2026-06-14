const http = require('http');
const fs = require('fs');
const path = require('path');
const os = require('os');

const PORT = 3005;

const server = http.createServer((req, res) => {
    let filePath = req.url === '/' ? './index.html' : '.' + req.url;
    try {
        filePath = decodeURIComponent(filePath);
    } catch (e) {
        // Fallback
    }

    const extname = String(path.extname(filePath)).toLowerCase();
    const mimeTypes = {
        '.html': 'text/html',
        '.js': 'text/javascript',
        '.css': 'text/css',
        '.json': 'application/json',
        '.png': 'image/png',
        '.jpg': 'image/jpg',
        '.gif': 'image/gif',
        '.svg': 'image/svg+xml',
        '.ico': 'image/x-icon',
    };

    const contentType = mimeTypes[extname] || 'application/octet-stream';
    const resolvedPath = path.resolve(__dirname, filePath);
    
    // Evitar acceso fuera del directorio del proyecto
    if (!resolvedPath.startsWith(__dirname)) {
        res.writeHead(403);
        res.end('Acceso prohibido');
        return;
    }

    fs.access(resolvedPath, fs.constants.F_OK, (err) => {
        if (err) {
            res.writeHead(404);
            res.end('Archivo no encontrado');
            return;
        }

        fs.readFile(resolvedPath, (error, content) => {
            if (error) {
                res.writeHead(500);
                res.end('Error interno del servidor');
            } else {
                res.writeHead(200, { 'Content-Type': contentType });
                res.end(content, 'utf-8');
            }
        });
    });
});

server.listen(PORT, () => {
    console.log(`===================================================`);
    console.log(`  Iniciando Servidor ChefVoz (Asistente de Voz)`);
    console.log(`  Puerto: ${PORT}`);
    console.log(`===================================================`);
    console.log(`\nServidor corriendo en: http://localhost:${PORT}`);
    console.log(`Abre tu navegador en: http://localhost:${PORT} para probar.`);
    
    // Obtener y mostrar las direcciones IP de la red local (Wi-Fi)
    const interfaces = os.networkInterfaces();
    let hasWifi = false;
    for (const name of Object.keys(interfaces)) {
        for (const iface of interfaces[name]) {
            if (iface.family === 'IPv4' && !iface.internal) {
                console.log(`En tu red local/Wi-Fi: http://${iface.address}:${PORT}`);
                hasWifi = true;
            }
        }
    }
    if (!hasWifi) {
        console.log(`No se detecto conexion a red local activa.`);
    }
    console.log(`\nPresiona Ctrl + C para detener el servidor.`);
});
