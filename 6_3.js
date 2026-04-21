import http from 'node:http';
import chalk from 'chalk';
// універсальна функція відповіді → прибирає дублювання коду
const send = (res, code, type, data) => {
    res.writeHead(code, { 'Content-Type': type });
    // якщо передали об'єкт → перетворюємо в JSON
    const body = typeof data === 'object'
        ? JSON.stringify(data)
        : data;

    res.end(body);

    // кольоровий лог: зелений (200), червоний (помилка)
    console.log(code === 200 ? chalk.green(code) : chalk.red(code));
};
const server = http.createServer((req, res) => {
    const { url, method } = req; // деструктуризація для зручності
    // --- ROUTE: GET /
    if (url === '/' && method === 'GET')
        return send(res, 200, 'text/plain', 'Welcome');
    // --- ROUTE: GET /health
    if (url === '/health' && method === 'GET')
        return send(res, 200, 'application/json', {
            status: 'OK',
            time: new Date().toISOString()
        });
    // --- ROUTE: POST /echo
    if (url === '/echo' && method === 'POST') {
        // body приходить частинами (stream), тому слухаємо події
        req.on('data', () => {}); // тут можна обробляти chunk-и
        // коли всі дані отримано
        return req.on('end', () =>
            send(res, 200, 'text/plain', 'Data received')
        );
    }
    // --- DEFAULT: 404 (невідомий маршрут)
    send(res, 404, 'text/html', '<h1>404</h1>');
});
// запуск сервера
server.listen(3000, () =>
    console.log(chalk.blue('Server started'))
);