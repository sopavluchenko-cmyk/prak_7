import http from 'node:http';          // нативний HTTP-модуль Node.js
import chalk from 'chalk';             // бібліотека для кольорових логів

// створюємо сервер і одразу обробник запитів
http.createServer((req, res) => {
    const now = new Date().toISOString(); // поточний час у ISO форматі

    // встановлюємо статус 200 і тип відповіді (HTML + кодування)
    res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' });

    // відправляємо HTML і завершуємо відповідь
    res.end(`<h1>${now}</h1>`);

    // лог кожного запиту (зелений = успіх)
    console.log(chalk.green(`[${req.method}] ${req.url} → 200`));
})
.listen(3000, () =>
    console.log(chalk.blue('Server: http://localhost:3000')) // повідомлення про запуск
);
//Дуже важлива зміна у коді
