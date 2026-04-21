import http from 'node:http';
import chalk from 'chalk';

http.createServer((req, res) => {
    // перевірка маршруту + HTTP-методу
    if (req.url === '/api/status' && req.method === 'GET') {
        // формуємо відповідь (системна інформація)
        const data = {
            version: process.version,   // версія Node.js
            uptime: process.uptime()    // час роботи процесу (секунди)
        };
        // JSON-відповідь → обов’язково правильний Content-Type
        res.writeHead(200, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify(data)); // серіалізація об'єкта

        return console.log(chalk.green('GET /api/status → 200'));
    }
    // fallback для всіх інших маршрутів
    res.writeHead(404);
    res.end('Not Found');
    console.log(chalk.red(`${req.method} ${req.url} → 404`));
})
.listen(3000, () =>
    console.log(chalk.blue('Server running'))
);